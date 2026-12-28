import {PROJECTS,CONTACT,routeFromHash,createBrief,telegramURL} from './data.js?v=brief2';
import {mountSilk} from './silk.js';
import {installEffects} from './effects.js';
const asset=name=>new URL('./'+name,import.meta.url).href;
const app=document.querySelector('#app');
const tg=telegramURL(CONTACT);
let cleanupSilk,cleanupGallery,cleanupEffects,currentPage='',lastTrigger,restoreMenuFocus=true;
let backgroundPaused=false;try{backgroundPaused=localStorage.getItem('tolk-background-paused')==='true';}catch{}
const motionMedia=matchMedia('(prefers-reduced-motion: reduce)');
function backgroundControl(){return `<button class="background-toggle" type="button" aria-pressed="${backgroundPaused}" aria-label="${backgroundPaused?'Включить живой фон':'Приостановить живой фон'}" title="${backgroundPaused?'Включить живой фон':'Приостановить живой фон'}"><span aria-hidden="true">${backgroundPaused?'▷':'Ⅱ'}</span><span class="background-label">Живой фон</span></button>`;}
function mountBackground(){const host=document.querySelector('.silk-background');cleanupSilk?.();cleanupSilk=undefined;if(!host)return;host.replaceChildren();try{cleanupSilk=mountSilk(host,{speed:2.5,dpr:Math.min(devicePixelRatio||1,1.25),paused:backgroundPaused,intro:!backgroundPaused,mouseInteraction:!backgroundPaused,clickRipple:!backgroundPaused});}catch{host.replaceChildren();}}
function prepareGallery(el){let disposed=false,disposeEngine;const wrap=el.closest('.gallery-wrap');const observer=new IntersectionObserver(async entries=>{if(!entries.some(e=>e.isIntersecting))return;observer.disconnect();try{const {mountFlexCarousel}=await import('./flex-carousel.js');if(disposed||!el.isConnected)return;disposeEngine=mountFlexCarousel(el,PROJECTS.map(p=>({src:asset(p.image),alt:'Главная страница '+p.title,title:p.title,subtitle:p.category})),{cardHeight:0.57,onActive:i=>{if(!el.isConnected)return;const p=PROJECTS[i];const a=document.querySelector('#project-case');if(a){a.href='#/project/'+p.id;a.innerHTML='О проекте '+p.title+' '+arrow;}}});if(el.querySelector('canvas'))wrap.classList.add('graphics-ready');}catch{el.hidden=true;wrap.classList.remove('graphics-ready');}},{rootMargin:'350px'});observer.observe(wrap);return ()=>{disposed=true;observer.disconnect();disposeEngine?.();};}
const arrow='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" stroke="currentColor" stroke-width="1.5"/></svg>';
const brand=()=>'<a class="brand" href="#/" aria-label="Толк — на главную">толк<span aria-hidden="true">✳</span></a>';
function header(){return `<header class="header">${brand()}<nav class="desktop-nav" aria-label="Основная навигация"><a href="#work">Работы</a><a href="#services">Услуги</a><a href="#approach">Подход</a></nav><div class="header-actions"><a href="#contact" class="button small">Обсудить сайт ${arrow}</a><button class="menu-toggle" type="button" aria-label="Открыть меню" aria-controls="mobile-menu"><span></span><span></span></button></div></header>`;}
function footer(){return `<footer class="footer"><a class="footer-word" href="#/" aria-label="Толк — на главную">толк</a><div class="footer-bottom"><span>© Толк, 2026</span><span>Дизайн и разработка сайтов</span><a href="#work">Наши работы</a><a href="#contact">Связаться</a></div></footer>`;}
function menu(){return `<dialog id="mobile-menu" class="mobile-menu" aria-labelledby="menu-title"><div class="menu-top"><strong id="menu-title">толк</strong><button type="button" data-close-menu aria-label="Закрыть меню">×</button></div><nav aria-label="Мобильная навигация"><a href="#work">Работы</a><a href="#services">Услуги</a><a href="#approach">Подход</a><a href="#contact">Обсудить проект ${arrow}</a></nav><p>Дизайн и разработка сайтов</p></dialog>`;}
function projectFallback(){return `<div class="project-fallback">${PROJECTS.map(p=>`<a href="#/project/${p.id}"><img src="${asset(p.image)}" alt="Главная страница ${p.title}" width="${p.width}" height="${p.height}" loading="lazy"><span>${p.title}</span></a>`).join('')}</div>`;}
function gallery(){return `<section class="work-section section" id="work"><h2 class="work-label">Проекты студии</h2><div class="gallery-wrap"><div class="flex-carousel" tabindex="0" role="region" aria-roledescription="карусель" aria-label="Проекты студии Толк"><div class="flex-carousel__caption" hidden><strong class="flex-carousel__title"></strong><span class="flex-carousel__subtitle"></span><span class="flex-carousel__count"></span></div><div class="flex-carousel__live" aria-live="polite" aria-atomic="true"></div></div>${projectFallback()}</div><div class="gallery-controls"><button type="button" data-step="ArrowLeft" aria-label="Предыдущий проект">←</button><a class="button outline" id="project-case" href="#/project/mono">О проекте MONO ${arrow}</a><button type="button" data-step="ArrowRight" aria-label="Следующий проект">→</button></div><div class="project-index">${PROJECTS.map(p=>`<a href="#/project/${p.id}"><strong>${p.title}</strong><span>${p.category}</span>${arrow}</a>`).join('')}</div><p class="project-note">Концепты студии. Все сайты можно открыть.</p></section>`;}
function services(){return `<section class="services section" id="services"><div class="section-heading"><h2>Что соберём?</h2><p>Сроки и стоимость согласуем до старта.</p></div><div class="service-list">${[['Лендинг','Показать один продукт и собрать заявки.'],['Сайт компании','Объяснить услуги и показать проекты.'],['Каталог и магазин','Сравнить товары, выбрать комплектацию и оформить заказ.']].map(([title,desc])=>`<article><div><h3>${title}</h3><p>${desc}</p></div><button class="text-link" data-service="${title}" aria-label="Обсудить — ${title}">Обсудить ${arrow}</button></article>`).join('')}</div></section>`;}
function approach(){return `<section class="approach section" id="approach"><div id="about" class="section-heading"><h2>Как работаем</h2></div><ol class="process"><li><span class="step">01</span><div><h3>Задача</h3><p>Выбираем главное действие посетителя.</p></div></li><li><span class="step">02</span><div><h3>Прототип</h3><p>Показываем, как клиент пройдёт от первого экрана до заявки.</p></div></li><li><span class="step">03</span><div><h3>Запуск</h3><p>Собираем сайт, проверяем на телефоне и компьютере, публикуем.</p></div></li></ol></section>`;}
function contact(){return `<section class="contact section" id="contact"><div class="contact-intro"><h2>Какой сайт вам нужен?</h2><p>Напишите нам или заполните бриф.</p><div class="contact-links">${tg?`<a class="button" href="${tg}" target="_blank" rel="noopener noreferrer">Написать в Telegram ${arrow}</a>`:'<span class="contact-status">Контакт студии добавим перед публикацией.</span>'}<a class="button" href="https://ig.me/m/tolk.webstudio" target="_blank" rel="noopener noreferrer" aria-describedby="instagram-note">Написать в Instagram* ${arrow}</a></div><small id="instagram-note">* Instagram принадлежит Meta Platforms Inc., признанной в России экстремистской организацией. Деятельность компании по реализации Instagram в России запрещена.</small></div><div class="brief-panel"><h3>Бриф</h3><form id="brief-form"><div class="form-row"><label>Как к вам обращаться<input name="name" autocomplete="given-name" maxlength="80" placeholder="Ваше имя"></label><label>Ваше дело<input name="business" maxlength="160" placeholder="Например, кофейня"></label></div><label>Какой сайт нужен<select name="service"><option>Пока не знаю</option><option>Лендинг</option><option>Сайт компании</option><option>Каталог и магазин</option><option>Доработка сайта</option></select></label><label>Задача <span class="required">обязательно</span><textarea name="task" required minlength="12" maxlength="3000" rows="4" placeholder="Что хотите рассказать или сделать на сайте?"></textarea></label><label>Когда нужен результат<input name="timing" maxlength="120" placeholder="Если уже есть ориентир"></label><p class="form-note">Сначала вы увидите текст сообщения. При открытии чата бриф передаётся Telegram в ссылке.</p><button class="button" type="submit">Подготовить сообщение ${arrow}</button><p id="brief-error" role="alert"></p></form><section id="brief-result" class="brief-result" hidden aria-labelledby="brief-result-title"><h3 id="brief-result-title" tabindex="-1">Куда отправить бриф?</h3><pre id="brief-text"></pre>
<div class="brief-channels">
${tg?`<a data-brief-chat target="_blank" rel="noopener noreferrer" class="button">Открыть Telegram ${arrow}</a><p>Бриф появится в чате как черновик.</p>`:''}
<a data-direct href="https://ig.me/m/tolk.webstudio" target="_blank" rel="noopener noreferrer" aria-describedby="direct-help instagram-note" class="button">Скопировать и открыть Instagram* ${arrow}</a>
<p id="direct-help">В чате нажмите «Вставить», затем «Отправить».</p>
</div>
<div class="brief-actions"><button class="text-link" data-copy type="button">Скопировать текст</button><button class="text-link" data-download type="button">Скачать бриф</button></div>
<p id="copy-status" role="status" aria-live="polite"></p></section></div></section>`;}
function home(){return `<main id="main"><div class="hero-shell"><div class="silk-background" aria-hidden="true"></div><div class="hero-shade" aria-hidden="true"></div><div class="hero"><div class="hero-lead"><h1 aria-label="Чтобы от сайта был толк">Чтобы от сайта был</h1><a href="#work" class="round-link" aria-label="Посмотреть работы">↙</a></div><div class="bigmark" aria-hidden="true">толк</div><div class="hero-bottom"><p>Собрать дом. Услышать клавиатуру.<br>Примерить цвет спорткара.</p><a href="#work" class="button">Смотреть проекты ${arrow}</a><span class="hero-meta">Дизайн и разработка сайтов</span></div></div></div>${gallery()}${services()}${approach()}${contact()}</main>`;}
function casePage(p){const next=PROJECTS[(PROJECTS.indexOf(p)+1)%PROJECTS.length];return `<main id="main" class="case-page"><section class="case-hero section" style="--case-bg:${p.color};--case-ink:${p.ink}"><a class="text-link" href="#work">← К работам</a><div class="case-title"><h1>${p.title}</h1><div><p>${p.category}</p><span>Концептуальный проект / 2026</span></div></div><h2>${p.lead}</h2><a class="button case-live" href="${p.url}" target="_blank" rel="noopener noreferrer">Открыть сайт ${arrow}</a><figure><img src="${asset(p.image)}" alt="Главная страница проекта ${p.title}" width="${p.width}" height="${p.height}" fetchpriority="high"></figure></section><section class="case-story section"><article><h2>Задача</h2><p>${p.task}</p></article><article><h2>Решение</h2><p>${p.solution}</p></article></section><section class="case-features section"><h2>Что можно попробовать</h2><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><p class="project-note">${p.note}</p></section><section class="case-next section"><span>Следующий проект</span><a href="#/project/${next.id}">${next.title} ${arrow}</a><p>${next.category}</p></section><section class="case-cta section"><h2>Обсудим ваш сайт?</h2><a class="button" href="#contact">Обсудить свой сайт ${arrow}</a></section></main>`;}
function notFound(){return `<main id="main" class="not-found section"><p>404</p><h1>Здесь пока<br>нет страницы.</h1><a class="button" href="#/">На главную ${arrow}</a></main>`;}
function closeMenu(restore=true){const d=document.querySelector('#mobile-menu');if(d?.open){restoreMenuFocus=restore;d.close();}document.body.classList.remove('menu-open');}
function scrollSection(id,focus=false){const el=document.getElementById(id||'main');if(el){el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});if(focus){el.setAttribute('tabindex','-1');el.focus({preventScroll:true});}}}
function render(){
 const route=routeFromHash(location.hash);const pageKey=route.page+(route.id||'');
 if(pageKey===currentPage&&route.page==='home'){scrollSection(route.section,true);return;}
 closeMenu(false);cleanupSilk?.();cleanupGallery?.();cleanupEffects?.();cleanupSilk=cleanupGallery=cleanupEffects=undefined;
 currentPage=pageKey;const project=PROJECTS.find(p=>p.id===route.id);
 app.innerHTML=header()+(route.page==='home'?home():route.page==='project'?casePage(project):notFound())+footer()+menu()+(route.page==='home'?backgroundControl():'');
 document.title=project?`${project.title} — работа студии Толк`:'Толк — студия сайтов для бизнеса';
 document.querySelector('#mobile-menu').addEventListener('close',()=>{document.body.classList.remove('menu-open');if(restoreMenuFocus&&lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true});restoreMenuFocus=true;});
 if(route.page==='home'){
  document.querySelector('.header-actions').prepend(document.querySelector('.background-toggle'));
  mountBackground();
  const el=document.querySelector('.flex-carousel');
  cleanupGallery=prepareGallery(el);
  const briefForm=document.querySelector('#brief-form');
  briefForm.addEventListener('submit',prepareBrief);
  briefForm.addEventListener('input',()=>{
    document.querySelector('#brief-result').hidden=true;
    document.querySelector('[data-brief-chat]')?.removeAttribute('href');
    document.querySelector('#brief-error').textContent='';
    document.querySelector('#copy-status').textContent='';
  });
 }
 cleanupEffects=installEffects(app,{entrance:route.page!=='home'||!route.section});
 requestAnimationFrame(()=>{if(route.page==='home'&&route.section)scrollSection(route.section,true);else{window.scrollTo({top:0,behavior:'instant'});const h=document.querySelector('h1');h?.setAttribute('tabindex','-1');h?.focus({preventScroll:true});}});
}
function prepareBrief(e){e.preventDefault();const form=e.currentTarget;try{const text=createBrief(Object.fromEntries(new FormData(form)));document.querySelector('#brief-text').textContent=text;
 document.querySelector('#copy-status').replaceChildren();
 const chat=document.querySelector('[data-brief-chat]');
 if(chat && tg) chat.href=tg+'?text='+encodeURIComponent(text);
 document.querySelector('#brief-error').textContent='';document.querySelector('#brief-result').hidden=false;document.querySelector('#brief-result-title').focus();}catch(error){document.querySelector('#brief-error').textContent=error.message;}}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.matches('.background-toggle')){backgroundPaused=!backgroundPaused;try{localStorage.setItem('tolk-background-paused',String(backgroundPaused));}catch{}b.setAttribute('aria-pressed',String(backgroundPaused));b.setAttribute('aria-label',backgroundPaused?'Включить живой фон':'Приостановить живой фон');b.title=b.getAttribute('aria-label');b.querySelector('[aria-hidden]').textContent=backgroundPaused?'▷':'Ⅱ';mountBackground();return;}
 if(b.matches('.skip')){e.preventDefault();scrollSection('main',true);return;}
 if(b.matches('.menu-toggle')){lastTrigger=b;document.querySelector('#mobile-menu').showModal();document.body.classList.add('menu-open');return;}
 if(b.matches('[data-close-menu]')){closeMenu();return;}
 if(b.closest('#mobile-menu')&&b.matches('a'))closeMenu(false);
 if(b.dataset.step){document.querySelector('.flex-carousel')?.dispatchEvent(new KeyboardEvent('keydown',{key:b.dataset.step}));return;}
 if(b.dataset.service){if(routeFromHash(location.hash).page!=='home')return;const service=b.dataset.service;location.hash='contact';const select=document.querySelector('[name="service"]');select.value=service;select.dispatchEvent(new Event('input',{bubbles:true}));return;}
 if(b.hasAttribute('data-direct')){
   const status=document.querySelector('#copy-status');
   const message=document.querySelector('#brief-text');
   const selection=window.getSelection();
   const range=document.createRange();
   range.selectNodeContents(message);
   selection.removeAllRanges();
   selection.addRange(range);
   // Finish copying within the click before the app takes focus.
   let copied=false;
   try{copied=document.execCommand('copy');}catch{}
   if(copied){
     selection.removeAllRanges();
     status.textContent='Бриф скопирован. Вставьте его в чат.';
   }else{
     e.preventDefault();
     const open=b.cloneNode(true);
     open.removeAttribute('data-direct');
     open.className='text-link';
     open.textContent='Открыть Instagram*';
     status.replaceChildren('Скопируйте выделенный бриф вручную. ',open);
     status.scrollIntoView({block:'nearest'});
   }
   return;
 }
 if(b.hasAttribute('data-copy')){const status=document.querySelector('#copy-status');const msg=document.querySelector('#brief-text');try{await navigator.clipboard.writeText(msg.textContent);status.textContent='Текст скопирован.';}catch{status.textContent='Выделите текст брифа и скопируйте вручную.';}return;}
 if(b.hasAttribute('data-download')){const a=document.createElement('a');const url=URL.createObjectURL(new Blob(['\uFEFF'+document.querySelector('#brief-text').textContent],{type:'text/plain;charset=utf-8'}));a.href=url;a.download='Толк-бриф.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;}
 if(b.matches('a[href^="#"]')&&b.hash===location.hash){e.preventDefault();const r=routeFromHash(b.hash);if(r.page==='home')scrollSection(r.section,true);}
});
window.addEventListener('hashchange',render);
motionMedia.addEventListener('change',mountBackground);
window.addEventListener('pagehide',event=>{if(!event.persisted){cleanupSilk?.();cleanupGallery?.();cleanupEffects?.();}});
render();
