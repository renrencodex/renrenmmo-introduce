'use client';

import { useRef, useState } from 'react';

type Entry = { id: string; name: string; context: string; text: string };

function normalize(text: string) {
  return text.toLowerCase().replace(/\s+/g, '');
}

// 搜索直接读已显示的正文，静态页面只需保存一份物品和数值。
function indexEntries(): Entry[] {
  const entries: Entry[] = [];
  let chapter = '';
  let topic = '';
  for (const element of document.querySelectorAll<HTMLElement>('[data-guide] :is(h2[id], h3[id], p[id], tbody tr[id])')) {
    const text = element.textContent?.trim() ?? '';
    if (element.tagName === 'H2' || element.tagName === 'H3') {
      if (element.tagName === 'H2') { chapter = text; topic = ''; }
      else { topic = text; }
      entries.push({ id: element.id, name: text, context: element.tagName === 'H2' ? '章节' : chapter, text });
      continue;
    }
    const context = [chapter, topic].filter(Boolean).join(' / ');
    if (element.tagName === 'P') {
      entries.push({ id: element.id, name: text.length > 28 ? text.slice(0, 28) + '…' : text, context, text });
      continue;
    }
    const [first, second] = (element as HTMLTableRowElement).cells;
    let name = first?.firstChild?.textContent?.trim() ?? '';
    if (/^\d+$/.test(name)) {
      const label = element.closest('table')?.querySelector('th')?.textContent ?? '';
      const detail = second?.textContent?.trim() ?? '';
      name = `${label} ${name}${detail && !/^\d/.test(detail) ? ' · ' + detail : ''}`;
    }
    entries.push({ id: element.id, name, context, text });
  }
  return entries;
}

export default function CatalogTools({ chapters }: { chapters: string[] }) {
  const index = useRef<Entry[] | null>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [matches, setMatches] = useState<Entry[]>([]);

  function search(value: string) {
    setQuery(value);
    const term = normalize(value);
    setOpen(Boolean(term));
    if (!term) { setMatches([]); return; }
    const entries = index.current ??= indexEntries();
    // 物品名和章节名优先，避免简介里的同名词抢走回车跳转。
    const names = entries.filter(entry => normalize(entry.name).includes(term))
      .sort((a, b) => Number(normalize(b.name) === term) - Number(normalize(a.name) === term)
        || Number(a.id.startsWith('说明-')) - Number(b.id.startsWith('说明-')));
    const details = entries.filter(entry => !normalize(entry.name).includes(term) && normalize(entry.text).includes(term));
    setMatches([...names, ...details]);
  }
  const links = chapters.map(title => <a key={title} href={'#' + title}>{title}</a>);
  return <aside className="catalog-tools" aria-label="图鉴检索和目录">
    <div className="catalog-search"
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) { event.preventDefault(); input.current?.focus(); setOpen(false); }
      }}>
      <label htmlFor="guide-search">搜索图鉴</label>
      <div className="search-field">
        <span className="search-icon" aria-hidden="true"/>
        <input id="guide-search" type="search" ref={input} autoComplete="off" placeholder="搜索物品、地点或规则"
          value={query} onChange={event => search(event.target.value)} onFocus={() => { if (query.trim()) setOpen(true); }}
          onKeyDown={event => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing && open && matches[0]) {
              event.preventDefault();
              window.location.hash = matches[0].id;
              document.getElementById(matches[0].id)?.focus({ preventScroll: true });
              setOpen(false);
            }
          }}/>
        {query && <button type="button" aria-label="清除搜索" onClick={() => { input.current?.focus(); search(''); }}>×</button>}
      </div>
      {open && <div className="search-results">
        <p role="status">{matches.length ? `找到 ${matches.length} 个条目` : '没有匹配的条目，试试「手铳」或「护甲」。'}</p>
        {matches.length > 0 && <ul>{matches.map(entry => <li key={entry.id}>
          <a href={'#' + entry.id} onClick={() => setOpen(false)}><strong>{entry.name}</strong><small>{entry.context}</small></a>
        </li>)}</ul>}
      </div>}
    </div>
    <nav className="chapter-list" aria-label="图鉴目录"><h2>图鉴目录</h2>{links}</nav>
    <details className="chapter-menu" ref={menu} onClick={event => {
      if ((event.target as HTMLElement).closest('a') && menu.current) menu.current.open = false;
    }}>
      <summary>图鉴目录</summary><nav aria-label="图鉴目录">{links}</nav>
    </details>
  </aside>;
}
