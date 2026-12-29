/* HrForProfit · shared interactions for Studio and Classic */
;(() => {
 'use strict'
 const $=(selector,root=document)=>root.querySelector(selector)
 const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector))
 const pages={"index":"Подбор руководителей в HoReCa","hr-audit":"Диагностика команды","shift":"Симулятор смены","economics":"Экономика команды","offer":"Коммерческое предложение","atlas":"География и сравнение кейсов","pathways":"Карта карьеры","cases":"Кейсы и результаты","about":"Об агентстве","materials":"Рабочие материалы","russian-yard":"Русский Дворик","services":"Услуги для бизнеса","academy":"Обучение команд HoReCa","hotels":"Обучение команды отеля","tools":"Инструменты","private":"Специалистам","bar-manager":"Сетевой бар-менеджер","brand-chef":"Бренд-шеф","brief":"Заявка на подбор","calculator":"Цена ошибки найма","career-review":"Как показать свой вклад в результат ресторана","career-test":"Карьерная диагностика","career":"Карьерная консультация","consulting":"Выход в консалтинг","contacts":"Контакты","crisis":"Антикризисный HR","delegation":"Как перестать вести каждую смену лично","diagnostic":"Диагностика бизнеса","executive-search":"Подбор топ-менеджеров","guest-service":"Сервис и продажи","head-chef":"Шеф-повар","hr-director":"HR-директор","hr-launch":"Запуск HR-процессов","ikura":"Ikura Izakaya Nikkei","il-forno":"il FORNO","interview":"Как отличить сильного шефа на интервью","journal":"Журнал агентства","launch-partner":"Партнёр для запуска","leaders":"Обучение руководителей смен","maroon":"Maroon","method":"Как работаем","program":"Конструктор программы","restaurants":"Обучение команды ресторана","role-beverage":"Бар-менеджер сети · Профиль","role-brand-kitchen":"Бренд-шеф · Профиль","role-general-manager":"Управляющий рестораном · Профиль","role-hr-lead":"HR-директор · Профиль","role-kitchen":"Шеф-повар · Профиль","role-operations":"Операционный директор · Профиль","roles":"Кого вы ищете?","service-audit":"Аудит сервиса","street-sushi":"Сеть стритфуда","training":"Тренинги для руководителей","workshop":"Репетиция интервью"}, groups={"Главное":"index services academy private cases about tools journal contacts","Для бизнеса":"services executive-search brief crisis hr-launch guest-service method offer","Обучение":"academy hotels restaurants leaders service-audit program shift","Специалистам":"private career training consulting career-test pathways workshop","Кейсы":"cases brand-chef maroon ikura il-forno russian-yard hr-director bar-manager head-chef launch-partner street-sushi atlas","Должности":"roles role-general-manager role-operations role-brand-kitchen role-kitchen role-hr-lead role-beverage","Инструменты":"tools diagnostic hr-audit calculator economics materials shift atlas offer program","Журнал":"journal interview delegation career-review"}
 const page=document.body.dataset.page
 const reduced=()=>document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches
 const reveal=el=>{if(!reduced()&&el.animate)el.animate([{opacity:.32,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})}
 const palette={
   index:'hero',services:'team',academy:'plate',private:'photo11',cases:'chef',about:'photo1',tools:'bell',journal:'breakfast',contacts:'photo13',
   'executive-search':'role',brief:'team',crisis:'role','hr-launch':'hall','guest-service':'plate',method:'team',offer:'bell',
   hotels:'porter',restaurants:'hero',leaders:'team','service-audit':'desk',program:'breakfast',shift:'hero',career:'photo13',training:'team',consulting:'photo1','career-test':'photo11',pathways:'door',workshop:'role',
   'brand-chef':'chef',maroon:'hero',ikura:'plate','il-forno':'hall','russian-yard':'breakfast','hr-director':'role','bar-manager':'hero','head-chef':'chef','launch-partner':'team','street-sushi':'plate',atlas:'hall',
   'role-general-manager':'hero','role-operations':'hall','role-brand-kitchen':'chef','role-kitchen':'plate','role-hr-lead':'team','role-beverage':'hero',interview:'chef',delegation:'team','career-review':'photo11'
 }
 const alias={'brand-chef':'Novikov Group Новиков',maroon:'марун',ikura:'икура','il-forno':'иль форно ilforno', 'russian-yard':'сергиев посад',cases:'компании результаты клиенты',about:'биография настасья воронина путь основатель',contacts:'связь телефон телеграм почта', 'executive-search':'поиск найм персонал для бизнеса',hotels:'гостиница отели',restaurants:'рестораны',shift:'практикум симуляция',private:'b2c карьера',services:'b2b',atlas:'сравнить проекты',brief:'вакансия бриф',calculator:'калькулятор', 'hr-audit':'аудит HR', 'hr-director':'эйчар'}
 const label={index:'Главная',...Object.fromEntries(Object.keys(pages).filter(k=>k.startsWith('role-')).map(k=>[k,pages[k].split(' · ')[0]])),'brand-chef':'Novikov Group · Бренд-шеф', 'russian-yard':'Русский дворик'}
 const tag=k=>Object.keys(groups).slice(1).find(g=>groups[g].split(' ').includes(k))||'Агентство'
 const title=k=>label[k]||pages[k]
 const icon='<svg width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 1.5h14v18L9 15l-7 4.5Z"/></svg>'
 const key='hfp.bookmarks.1'
 const read=()=>{try{const data=JSON.parse(localStorage.getItem(key));if(Array.isArray(data))return data.filter(id=>Object.hasOwn(pages,id))}catch{}return []}
 const saved=new Set(read())
 const dlg=document.createElement('dialog')
 dlg.id='library'
 dlg.setAttribute('aria-label','Меню и поиск по сайту')
 dlg.innerHTML='<div class="libHead"><div>Меню</div><div class="libSearch"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="m16 16 6 6"/></svg><input type="search" autocomplete="off" placeholder="Поиск по сайту" aria-label="Поиск по сайту"><kbd>/</kbd></div><button class="libClose" aria-label="Закрыть меню">×</button></div><div class="libBody"><div class="libGroups" role="group" aria-label="Разделы"></div><div class="libShelf"><div class="libCount" role="status"></div><div class="libList"></div></div><a class="libPreview"><img alt=""><div><small></small><span></span></div></a></div>'
 document.body.append(dlg)
 const list=$('.libList'), image=$('.libPreview img'), search=$('.libSearch input'),tabs=$('.libGroups'), bookmark='Избранное'
 let current='Главное',active='',persist=true
 const normal=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[-–·.,]/g,' ').trim()
 const index=Object.keys(pages).map(id=>[id,normal([title(id),pages[id],tag(id),alias[id]||'',id].join(' '))])
 const mark=k=>'<button class="book" data-save="'+k+'">'+icon+'</button>'
 function sync(){
  all('[data-save]').forEach(b=>{
   const k=b.dataset.save,on=saved.has(k),name=on?'Убрать из избранного':'Сохранить в избранное'
   b.setAttribute('aria-pressed',String(on))
   b.setAttribute('aria-label',name+' · '+title(k))
   b.title=name
   if($('span',b))$('span',b).textContent=on?'В избранном':'В избранное'
  })
  $('.libSaved small').textContent=saved.size
  all('header .menu,header .libraryBtn').forEach(b=>b.classList.toggle('hasBooks',!!saved.size))
 }
 const overview=$('main h1')
 if(page!=='index'&&overview){
   const initial=overview
   if(initial){
     const bar=document.createElement('div')
     bar.className='pageTools'
     bar.innerHTML=mark(page)+'<button class="seeList">Открыть избранное ↗</button>'
     $('button',bar).insertAdjacentHTML('beforeend','<span></span>')
     $('main').append(bar)
     const quick=$('.book',bar).cloneNode(true)
     quick.classList.add('quickSave')
     $('.libHead').insertBefore(quick,$('.libClose'))
     $('.seeList',bar).onclick=()=>open(bookmark)
   }
 }
 function preview(id){
  if(!id||active===id)return
  active=id
  const p=$('.libPreview')
  p.href=id+'.html'
  const name=(palette[id]||'hall')+'.jpg'
  const src=window.hfpPictures?.[name]||'../assets/'+name
  if(image.getAttribute('src')!==src){image.src=src;reveal(image)}
  $('small',p).textContent=tag(id)
  $('span',p).textContent=title(id)+' ↗'
  all('.libRow',list).forEach(item=>item.classList.toggle('current',item.dataset.id===id))
 }
 function render(){
  const q=normal(search.value),terms=q.split(/\s+/)
  const ids=q?index.filter(([,text])=>terms.every(t=>text.includes(t))).map(([k])=>k):current===bookmark?[...saved].reverse():groups[current].split(' ')
  all('button',tabs).forEach(b=>b.setAttribute('aria-pressed',String(!q&&b.dataset.group===current)))
  $('.libCount').textContent=(q?'Найдено':current)+'  ·  '+ids.length+(!persist?'  ·  До закрытия страницы':'')
  list.innerHTML=ids.length?ids.map(id=>'<div class="libRow" data-id="'+id+'"><a href="'+id+'.html" '+(id===page?'aria-current="page"':'')+'><small>'+tag(id)+'</small>'+title(id)+'</a>'+mark(id)+'</div>').join(''):'<p>'+(q?'Ничего не найдено. Попробуйте «отель», «шеф» или название компании.':'Нажмите на закладку рядом с названием страницы, чтобы добавить её в избранное.')+'</p><button class="libReset">К разделам ↗</button>'
  list.scrollTop=0
  active=''
  preview(ids[0]||'index')
  sync()
 }
 for(const name of [...Object.keys(groups),bookmark]){
  const btn=document.createElement('button')
  btn.dataset.group=name
  btn.innerHTML=name===bookmark?icon+name+'<small></small>':name
  if(name===bookmark)btn.className='libSaved'
  tabs.append(btn)
  btn.onclick=()=>{search.value=''; current=name;render();reveal(list);btn.scrollIntoView({block:'nearest',inline:'nearest'})}
 }
 function open(section='Главное',focus=false){
  if(!dlg.open&&$('dialog[open]'))return
  current=section
  search.value=''
  render()
  if(!dlg.open)dlg.showModal()
  const b=$('[aria-pressed="true"]',tabs)
  b.scrollIntoView({block:'nearest',inline:'nearest'})
  if(focus)search.focus()
  else if(innerWidth<800)$('.libClose').focus({preventScroll:true})
 }
 $('.libClose').onclick=()=>dlg.close()
 search.oninput=render
 search.onkeydown=e=>{if(e.key==='Enter'||e.key==='ArrowDown'){const link=$('a',list);if(link){e.preventDefault();e.key==='Enter'?link.click():link.focus()}}}
 for(const type of ['pointerover','focusin']) list.addEventListener(type,e=>preview(e.target.closest('[data-id]')?.dataset.id))
 dlg.addEventListener('click',e=>{
   if(e.target.closest('.libReset'))open()
   if(e.target.closest('a')&&!e.ctrlKey&&!e.metaKey)dlg.close()
 })
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-save]')
  if(!b)return
  const k=b.dataset.save
  if(saved.has(k))saved.delete(k)
  else saved.add(k)
  try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{persist=false}
  if(dlg.open&&current===bookmark&&!normal(search.value)){
    const pos=all('[data-save]',list).indexOf(b)
    render()
    const marks=all('[data-save]',list)
    ;(marks[Math.min(pos,marks.length-1)]||$('.libSaved')).focus()
  }else sync()
 })
 addEventListener('storage',e=>{if(e.key===key){saved.clear();read().forEach(x=>saved.add(x));if(dlg.open)render();else sync()}})
 all('header .libraryBtn,header .menu').forEach(b=>b.onclick=()=>open())
 document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest('input,textarea,select,[contenteditable]')&&!$('dialog[open]:not(#library)')){
   e.preventDefault()
   if(dlg.open)search.focus()
   else open('Главное',true)
  }
 })
 sync()

 // Use the photograph as a map. Every marker can also be reached by the arrow controls.
 const situations=[
  [
    [24,51,'Встреча в зале','«Мы бронировали столик у окна. Он ещё занят?»','Хостес уточняет время у менеджера, предлагает место для ожидания и называет минуту, когда вернётся с ответом.'],
    [75,72,'Заказ за столом','«У нас всего сорок минут до спектакля».','Официант сверяет время подачи с кухней, предлагает два подходящих блюда и договаривается, когда принести счёт.'],
    [57,35,'Подача блюд','«Все уже поели, а моё горячее ещё готовят».','Менеджер сам уточняет статус заказа, объясняет задержку и возвращается к столу в обещанное время.']
  ],[
    [22,59,'Ранний заезд','«Я приехала с ночного рейса. Номер уже готов?»','Администратор проверяет статус номера, предлагает оставить багаж и уточняет, как сообщить гостю о готовности.'],
    [61,67,'Просьба гостя','«Вчера я уже просил детскую кроватку».','Администратор проверяет запись, связывается с горничной и лично подтверждает гостю время доставки.'],
    [80,48,'Расчёт при выезде','«Машина ждёт. Можно получить документы на почту?»','Сотрудник уточняет, какие документы нужны, сверяет адрес с гостем и подтверждает отправку до конца смены.']
  ]
 ]
 const lab=$('.lesson')
 if(lab){
  const venue=all('.venues button'),pins=all('.spots button'),photos=all('.panorama img'),note=$('.example'),next=$('.guide a')
  let side=0,step=0
  function selectScene(i,j){
   const change=side!==i
   side=i;step=(j+3)%3
   venue.forEach((v,n)=>{v.setAttribute('aria-pressed',String(n===i));photos[n].hidden=n!==i})
   if(change)reveal(photos[i])
   pins.forEach((pin,n)=>{
    const [x,y,t]=situations[i][n]
    pin.style.left=x+'%';pin.style.top=y+'%'
    pin.setAttribute('aria-pressed',String(step===n))
    pin.setAttribute('aria-label','Ситуация '+(n+1)+'. '+t)
    pin.title=t
   })
   const [,,name,quote,reply]=situations[i][step]
   $('.stepper span').textContent='0'+(step+1)+' / 03'
   note.innerHTML='<h3>'+name+'</h3><blockquote>'+quote+'</blockquote><b>Что отработать с командой</b><p>'+reply+'</p>'
   next.href=(i?'hotels':'restaurants')+'.html'
   next.textContent=i?'Обучение в отеле ↗':'Обучение в ресторане ↗'
   reveal(note)
  }
  venue.forEach((b,i)=>b.onclick=()=>selectScene(i,0))
  pins.forEach((b,i)=>b.onclick=()=>selectScene(side,i))
  all('.stepper button').forEach((b,i)=>b.onclick=()=>selectScene(side,step+(i?1:-1)))
  lab.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   if(e.target.closest('.venues')){selectScene(1-side,0);venue[side].focus()}
   else{selectScene(side,step+(e.key==='ArrowRight'?1:-1));if(e.target.closest('.spots'))pins[step].focus()}
   e.preventDefault()
  })
  selectScene(0,0)
 }
 // A compact alternate view of the same filtered elements, with side-by-side comparison.
 const table=$('.portfolio .records')
 if(table){
  const cards=all('.record',table), modes=all('.viewMode button'), selected=new Set()
  const tray=document.createElement('div')
  tray.className='pairTray'
  tray.hidden=true
  tray.innerHTML='<div aria-live="polite"></div><a hidden>Сравнить ↗</a><button aria-label="Сбросить выбор">×</button>'
  table.after(tray)
  const info=document.createElement('div')
  info.className='listTip'
  info.textContent='Выберите два проекта для сравнения с помощью «+».'
  table.before(info)
  const choices=cards.map((a,i)=>{
   const b=document.createElement('button')
   b.className='pickCase'
   b.onclick=()=>{
    if(selected.has(i))selected.delete(i)
    else if(selected.size<2)selected.add(i)
    updateTray()
   }
   return b
  })
  function updateTray(){
   const items=[...selected]
   const caption=i=>$('h3',cards[i]).textContent
   choices.forEach((b,i)=>{
    const on=selected.has(i)
    b.setAttribute('aria-pressed',String(on))
    b.setAttribute('aria-label',(on?'Убрать из сравнения · ':'Добавить к сравнению · ')+caption(i))
    b.textContent=on?'✓':'+'
    b.disabled=!on&&items.length===2
   })
   tray.hidden=!items.length
   $('div',tray).textContent=items.length===1?caption(items[0])+' · Выберите второй кейс':items.map(caption).join('  /  ')
   const link=$('a',tray)
   link.hidden=items.length!==2
   link.href='atlas.html#pair-'+items.join('-')
  }
  $('button',tray).onclick=()=>{selected.clear();updateTray()}
  function view(compact){
   table.classList.toggle('compact',compact)
   info.hidden=!compact
   choices.forEach((btn,i)=>{if(compact)cards[i].after(btn);else btn.remove()})
   modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===compact)))
   if(!compact)selected.clear()
   updateTray()
   try{sessionStorage.setItem('hfp.rows',String(compact))}catch{}
  }
  modes.forEach((b,i)=>b.onclick=()=>{view(!!i);reveal(table)})
  let remembered=false
  try{remembered=sessionStorage.getItem('hfp.rows')==='true'}catch{}
  view(remembered||location.hash==='#list')
 }
 if(page==='atlas')document.addEventListener('click',async e=>{
  const button=e.target.closest('.copyPair')
  if(!button)return
  const url=new URL('atlas.html',document.baseURI)
  url.hash='pair-'+all('.pCompare [data-side]').map(x=>x.value).join('-')
  try{
   await navigator.clipboard.writeText(url.href)
   button.textContent='Ссылка скопирована ✓'
   clearTimeout(button.reset)
   button.reset=setTimeout(()=>{button.textContent='Скопировать ссылку ↗'},2600)
  }catch{
   const box=document.createElement('input')
   box.type='text'
   box.readOnly=true
   box.value=url.href
   box.setAttribute('aria-label','Ссылка на сравнение для копирования')
   button.replaceWith(box)
   box.onclick=()=>box.select()
   box.select()
  }
 })
 const directory=$('.dirCover figure img')
 if(directory){
  all('.rolelink').forEach(a=>{
   const on=()=>{
    const photo=palette[a.getAttribute('href').split('.')[0]]
    if(!photo)return
    const src=window.hfpPictures?.[photo+'.jpg']||'../assets/'+photo+'.jpg'
    if(directory.getAttribute('src')===src)return
    directory.src=src
    reveal(directory)
   }
   a.addEventListener('pointerenter',on);a.addEventListener('focus',on)
  })
 }
})()
