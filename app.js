'use strict';

const icons = {
  coffee: 'M3 9h14v4a7 7 0 0 1-14 0z M17 10h1a3 3 0 0 1 0 6h-2 M3 22h15 M7 6c-3-3 3-2 1-5 M13 6c-3-3 3-2 1-5',
  threads: 'M3 3h5v5H3z M16 3h5v5h-5z M9.5 16h5v5h-5z M5.5 8v2q0 2 2 2h9q2 0 2-2V8 M12 12v4',
  chip: 'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3m6 4h-2m2 6h-2M5 9H2m3 6H2m7 4v3m6-3v3',
  database: 'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0 M3 6v12c0 5.3 18 5.3 18 0V6M3 12c0 5.3 18 5.3 18 0',
  layers: 'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  leaf: 'M21 2c-6 5-17 0-17 11a8 8 0 0 0 8 8C23 21 22 8 21 2ZM2 22c2-6 11-6 15-13',
  globe: 'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0 M2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
  terminal: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Z M6 9l3 3-3 3m6 0h5',
  panel: 'M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM9 3v18',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  book: 'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
  bookmark: 'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5Z',
  history: 'M3 4v6h6 M3 10a9 9 0 1 1 1 7 M12 7v5l3 2',
  edit: 'M15 5l4 4 M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1z',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 3q-1 .4-1 2m0 3h.01',
  moon: 'M21 14a9.5 9.5 0 0 1-11-11 9.5 9.5 0 1 0 11 11Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list: 'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',
  right: 'M9 5l7 7-7 7', plus: 'M12 4v16M4 12h16', close: 'M6 6l12 12M6 18 18 6',
  check: 'M4 12l5 5L20 6',
  github: 'M12 .7a11.5 11.5 0 0 0-3.64 22.4c.57.1.78-.25.78-.56v-2.2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.56-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.22c0 .31.2.67.79.56A11.5 11.5 0 0 0 12 .7Z'
};
function icon(name, size=18, filled=false) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="${filled || name==='github'?'currentColor':'none'}" stroke="currentColor" stroke-width="${name==='github'?0:1.7}" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[name]}"/></svg>`;
}
const $ = s => document.querySelector(s);
const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const repo = 'https://github.com/Omenkk7/learn-bagu';
const modal = $('dialog');
const main = $('main');
const mobile = matchMedia('(max-width: 800px)');
const pages = { home:['book','学习总览'], saved:['bookmark','我的收藏'], recent:['history','最近阅读'], notes:['edit','我的笔记'] };
const key = 'learn-bagu:v1';
let state = {notes:[], recent:[], saved:[], done:[], theme:'light', view:'grid'};
try { Object.assign(state, JSON.parse(localStorage.getItem(key))); } catch {}
let timer;
function notify(text) {
  $('#toast').textContent=text;
  clearTimeout(timer);
  timer=setTimeout(()=>$('#toast').textContent='',2800);
}
function persist(next) {
  try { localStorage.setItem(key, JSON.stringify({...state,...next})); }
  catch { notify('浏览器存储不可用，请导出笔记备份'); return false; }
  Object.assign(state,next);
  return true;
}
const all = () => [...chapters,...state.notes];
const topicOf = id => topics.find(t=>t.id===id);
const byId = id => all().find(c=>c.id===id);
const url = c => '#' + c.topic + '/' + c.id;
const linkButton = (action,label,symbol,active=false) => `<button class="icon ${active?'active':''}" data-action="${action}" title="${label}" aria-label="${label}">${icon(symbol,18,active && symbol==='bookmark')}</button>`;
const topicMark = t => `<span class="mark" style="--tone:${t.color}">${icon(t.icon,25)}</span>`;
const displayRows = items => items.map(c=>`<a class="row" href="${url(c)}">${icon(state.done.includes(c.id)?'check':'book')}<span>${esc(c.title)}</span><small>${topicOf(c.topic).title}${c.local?' · 本地':''}</small>${icon('right',15)}</a>`).join('');
let current, topic, page;

function navigation() {
  const dark = state.theme==='dark';
  document.documentElement.dataset.theme = state.theme;
  $('#sidebar').innerHTML=`
    <a class="brand" href="#home"><img src="assets/sun.svg" width="31" alt="">learn-bagu</a>
    <button class="search" data-action="search">${icon('search',17)}搜索笔记<kbd>⌘ K</kbd></button>
    <nav>${Object.entries(pages).map(([id,[symbol,label]])=>`<a href="#${id}" class="${page===id?'selected':''}">${icon(symbol)}${label}</a>`).join('')}
    <h3>专题目录</h3>
    ${topics.map(t=>`<a class="${topic===t?'selected':''}" href="#${t.id}">${icon(t.icon)}${t.title}${icon('right',14)}</a>`+
      (topic===t?'<div class="sub">'+all().filter(c=>c.topic===t.id).map(c=>`<a href="${url(c)}" class="${c===current?'chosen':''}">${esc(c.title)}</a>`+(current===c?sections(c).map((s,i)=>`<a href="${url(c)}/${i}" class="section">${i+1}. ${esc(s)}</a>`).join(''):'')).join('')+'</div>':'')).join('')}
    </nav>
    <button class="guide" data-action="guide">${icon('help')}使用指南</button>`;
  $('header').innerHTML=`
    ${linkButton('menu','切换侧边栏','panel')}<i></i><div class="crumb"><a href="#home">八股手册</a>${icon('right',13)}
    ${topic?`<a href="#${topic.id}">${topic.title}</a>`:pages[page][1]}${current?icon('right',13)+esc(current.title):''}</div>
    ${linkButton('theme',dark?'浅色模式':'深色模式',dark?'sun':'moon')}
    <a href="${repo}" target="_blank" rel="noopener" class="icon" title="GitHub 仓库" aria-label="GitHub 仓库">${icon('github',19)}</a>
    <i></i><button class="primary" data-action="new">${icon('plus',17)}新建笔记</button>`;
}

function home() {
  return `<section class="hero">
    <div><div class="eyebrow">LEARN BAGU</div>
    <h1>八股学习手册</h1>
    <p>按专题整理后端面试知识，随时阅读、记录与复习。</p></div>
    <img src="assets/books.svg" alt=""></section>
    <div class="heading"><h2>全部专题</h2><span class="count">${topics.length}</span>
    <div class="switch">${linkButton('grid','网格视图','grid',state.view==='grid')}${linkButton('list','列表视图','list',state.view==='list')}</div></div>
    <div class="topics ${state.view}">${topics.map(t=>`
      <a href="#${t.id}" class="card">${topicMark(t)}<div><strong>${t.title}</strong><small>${t.summary}</small></div>${icon('right',16)}</a>`).join('')}</div>`;
}
function chapterRows(items) {
  return items.map((c,i)=>c.local?displayRows([c]):`<a class="row" href="${url(c)}"><em>${String(i+1).padStart(2,'0')}</em><span>${esc(c.title)}</span><small>${state.done.includes(c.id)?'已学习':sections(c).length+' 节'}</small>${icon('right',15)}</a>`).join('');
}
function collection() {
  const items = topic ? all().filter(c=>c.topic===topic.id) :
    page==='notes'?state.notes:state[page].map(byId).filter(Boolean);
  const empty = {notes:'新建笔记后，可以在这里继续编辑或导出。',recent:'打开章节或笔记后，就能在这里找到它。',saved:'阅读时点击书签图标，即可收藏本页。'};
  return `<section class="intro">${topic?topicMark(topic):icon(pages[page][0],30)}
    <h1>${topic?topic.title:pages[page][1]}</h1><p>${topic?topic.summary:'记录仅保存在当前浏览器中。'}</p></section>
    <div class="heading"><h2>${topic?'章节目录':'笔记与章节'}</h2><span class="count">${items.length}</span>
    ${items.length?`<small>已学习 ${items.filter(c=>state.done.includes(c.id)).length} / ${items.length}</small>`:''}</div>
    ${items.length?(topic?chapterRows(items):displayRows(items)):`<div class="empty">${icon('book',35)}<p>${topic?'这里还没有章节，先记下第一篇笔记吧。':empty[page]}</p>
    ${topic||page==='notes'?'<button class="primary" data-action="new">新建笔记</button>':'<a href="#home">浏览全部专题 →</a>'}</div>`}`;
}

// Keep note contents as plain text except for this small Markdown subset.
const inline = text => esc(text).replace(/`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,
  (_,code,bold,label,href) => {
    if(code) return `<code>${code}</code>`;
    if(bold) return `<b>${bold}</b>`;
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  });
function markdown(text, headings=[], chapter=null) {
  let html='', list=false, code=false, quiz=false;
  for(const line of text.split(/\r?\n/)) {
    const image=chapter?.images && line.match(/^!\[([^\]]+)\]\((images\/[\w-]+\.png)\)$/);
    if(list && !line.startsWith('- ')) { html+='</ul>'; list=false; }
    if(line.startsWith('```')) {
      html+=code?'</code></pre>':'<pre><code>';
      code=!code;
    } else if(code) html+=esc(line)+'\n';
    else if(image) {
      const [,alt,path]=image;
      const src='learn-'+encodeURIComponent(chapter.topic)+'/'+path;
      const [width,height]=chapter.images[path];
      html+=`<figure><a href="${src}" target="_blank" rel="noopener"><img src="${src}" width="${width}" height="${height}" alt="${esc(alt)}"></a><figcaption>${esc(alt)} · 点击查看原图</figcaption></figure>`;
    } else if(line.startsWith('## ')) {
      if(quiz) { html+='</details>'; quiz=false; }
      const n=headings.push(line.slice(3));
      html+=`<h2 id="part-${n-1}"><em>${n}.</em> ${inline(line.slice(3))}</h2>`;
    } else if(line.startsWith('??? ')) {
      if(quiz) html+='</details>';
      html+='<details><summary>'+inline(line.slice(4))+'</summary>';
      quiz=true;
    } else if(line==='???' && quiz) { html+='</details>'; quiz=false; }
    else if(line.startsWith('- ')) {
      if(!list) html+='<ul>';
      list=true;
      html+='<li>'+inline(line.slice(2))+'</li>';
    } else if(line.startsWith('> ')) html+='<blockquote>'+inline(line.slice(2))+'</blockquote>';
    else if(line.trim()) html+='<p>'+inline(line)+'</p>';
  }
  return html+(code?'</code></pre>':'')+(list?'</ul>':'')+(quiz?'</details>':'');
}
function sections(c) {
  const result=[];
  markdown(c.body,result);
  return result;
}
function reader(c) {
  const saved=state.saved.includes(c.id), done=state.done.includes(c.id);
  const siblings=all().filter(other=>other.topic===c.topic);
  const index=siblings.indexOf(c);
  return `<div class="actions"><em>${c.local?'本地笔记':String(index+1).padStart(2,'0')}</em>
    ${linkButton('saved',saved?'取消收藏':'收藏','bookmark',saved)}
    ${c.local?'<button data-action="edit">编辑</button>':''}
    <button data-action="export">导出 Markdown</button></div>
    <article><h1>${esc(c.title)}</h1>${markdown(c.body,[],c)}</article>
    <div class="actions"><button data-action="done" class="primary">${icon('check')}${done?'已学习 · 撤销':'标记为已学习'}</button>
    ${index>0?`<a href="${url(siblings[index-1])}">上一章</a>`:''}
    ${index+1<siblings.length?`<a href="${url(siblings[index+1])}">下一章 →</a>`:`<a href="#${topic.id}">返回目录</a>`}</div>`;
}
function render(reset=true) {
  if(modal.open) modal.close();
  document.body.classList.remove('open');
  const [id,chapter,section]=location.hash.slice(1).split('/');
  topic=topicOf(id);
  page=topic?id:Object.hasOwn(pages,id)?id:'home';
  current=topic && all().find(c=>c.topic===id && c.id===chapter);
  if(current && state.recent[0]!==current.id) persist({recent:[current.id,...state.recent.filter(i=>i!==current.id)].slice(0,40)});
  document.title=(current?.title || topic?.title || (page==='home'?'八股学习手册':pages[page][1]))+' · learn-bagu';
  const navScroll=$('nav')?.scrollTop||0;
  navigation();
  $('nav').scrollTop=navScroll;
  main.innerHTML=current?reader(current):page==='home'?home():collection();
  if(current) {
    for(const title of main.querySelectorAll('article h2')) {
      if(!title.nextElementSibling || title.nextElementSibling.matches('h2')) {
        title.insertAdjacentHTML('beforeend','<small class="pending">待补充</small>');
      }
    }
    const selected=document.querySelectorAll('.sub a.section')[Number(section)] || $('.sub .chosen');
    if(selected) {
      selected.setAttribute('aria-current','location');
      if(reset) selected.scrollIntoView({block:'center'});
    }
  }
  if(reset) {
    window.scrollTo(0,0);
    document.getElementById('part-'+section)?.scrollIntoView();
    main.focus({preventScroll:true});
  }
}
function popup(title,content,mode='') {
  modal.className=mode;
  modal.innerHTML=`<div class="heading"><h2>${title}</h2>${linkButton('close','关闭','close')}</div>`+content;
  modal.showModal();
}
function search() {
  popup('搜索',`<input type="search" autofocus placeholder="搜索专题、标题和正文…" aria-label="搜索关键词"><div id="results"></div>`);
  const input=$('dialog input');
  input.oninput=()=>{
    const normalize=text=>text.toLowerCase().replace(/\s/g,'');
    const term=normalize(input.value);
    const has=text=>normalize(text).includes(term);
    const matches=topics.filter(t=>has(t.title+' '+t.summary));
    $('#results').innerHTML=matches.map(t=>`<a class="row" href="#${t.id}">${icon(t.icon)}${t.title}<small>专题</small></a>`).join('')+
      all().map(c=>{
        if(!term) return displayRows([c]);
        if(!has(c.body)) return has(c.title)?displayRows([c]):'';
        const matches=sections(c).map((title,i)=>has(title)?`<a class="row" href="${url(c)}/${i}">${icon('book')}<span>${esc(title)}<small>${esc(c.title)}</small></span></a>`:'').join('');
        return matches || displayRows([c]);
      }).join('')||'<p>没有找到匹配的内容。</p>';
  };
  input.onkeydown=e=>{if(e.key==='Enter') $('#results a')?.click();};
  input.oninput();
}
function editor(note) {
  popup(note?'编辑笔记':'新建笔记',`<form>
    <select aria-label="所属专题">${topics.map(t=>`<option value="${t.id}" ${topic===t?'selected':''}>${t.title}</option>`).join('')}</select>
    <input required autofocus placeholder="笔记标题" aria-label="笔记标题" maxlength="100" value="${esc(note?.title||'')}">
    <textarea required placeholder="用 Markdown 记录…&#10;&#10;## 小节标题&#10;- 要点&#10;&#10;??? 自测问题&#10;答案&#10;???" aria-label="正文">${esc(note?.body||'')}</textarea>
    <div class="actions"><small>仅保存在当前浏览器</small>${note?'<button type="button" data-action="delete">删除</button>':''}<button class="primary">保存笔记</button></div>
    <div role="alert"></div></form>`,'editing');
  $('form').oninput=()=>modal.classList.add('dirty');
  $('form').onsubmit=e=>{
    e.preventDefault();
    const title=$('form input').value.trim(), body=$('textarea').value.trimEnd();
    if(!title || !body.trim()) { $('[role="alert"]').textContent='请输入标题和正文。'; return; }
    const c={id:note?.id||'local-'+crypto.randomUUID(), title,body,topic:$('select').value,local:true};
    if(!persist({notes:[c,...state.notes.filter(n=>n.id!==c.id)]})) {
      $('[role="alert"]').textContent='存储失败，请先复制备份正文。'; return;
    }
    modal.close();
    if(location.hash===url(c)) render(); else location.hash=url(c);
  };
}
function download() {
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['# '+current.title+'\n\n'+current.body+'\n'],{type:'text/markdown;charset=utf-8'}));
  a.download=current.title.replace(/[\\/:*?"<>|]/g,'-')+'.md';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}

function closeDialog() {
  if(!modal.classList.contains('dirty') || confirm('放弃尚未保存的修改？')) modal.close();
}
modal.oncancel=e=>{ e.preventDefault(); closeDialog(); };
const actions = {
  menu:()=>document.body.classList.toggle(mobile.matches?'open':'collapsed'),
  theme:()=>{ if(persist({theme:state.theme==='dark'?'light':'dark'})) navigation(); },
  search, new:()=>editor(), edit:()=>editor(current), export:download,
  delete:()=>{
    if(!confirm('要删除这篇本地笔记吗？删除后无法恢复。')) return;
    const keep=id=>id!==current.id;
    if(persist({notes:state.notes.filter(n=>keep(n.id)),saved:state.saved.filter(keep),recent:state.recent.filter(keep),done:state.done.filter(keep)})) {
      modal.close(); location.hash='notes';
    }
  },
  close:closeDialog,
  guide:()=>popup('使用指南',`
    <h3>整理笔记</h3><p>选择专题后点「新建笔记」。用 <code>## 标题</code> 生成小节目录，支持加粗、列表、引用和代码块。</p>
    <h3>阅读与自测</h3><p>用「⌘ K」或「Ctrl K」搜索。单独一行写 <code>??? 问题</code>，换行填写答案，再用一行 <code>???</code> 结束，阅读时可展开答案。</p>
    <h3>备份与发布</h3><p>笔记、收藏和学习记录仅保存在本浏览器。清理数据前请导出 Markdown。要公开章节，请参照 <a href="${repo}#readme" target="_blank" rel="noopener">仓库说明 ↗</a>。</p>`)
};
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a) {
    if(modal.open && a.hash) modal.close();
    document.body.classList.remove('open');
    if(a.hash===location.hash) {
      const part=document.getElementById('part-'+a.hash.split('/')[2]);
      if(part) part.scrollIntoView(); else window.scrollTo(0,0);
    }
  }
  const action=e.target.closest('[data-action]')?.dataset.action;
  if(!action) return;
  if(['grid','list'].includes(action)) { if(persist({view:action})) render(false); }
  else if(['saved','done'].includes(action)) {
    const prev=state[action], id=current.id;
    if(persist({[action]:prev.includes(id)?prev.filter(i=>i!==id):[id,...prev]})) render(false);
  } else actions[action]();
});
document.addEventListener('keydown',e=>{
  if(!modal.open && (e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k') { e.preventDefault(); search(); }
  if(e.key==='Escape') document.body.classList.remove('open');
});
addEventListener('hashchange',()=>render());
render();
