const $ = s=>document.querySelector(s), $$=s=>document.querySelectorAll(s)
const bar=$('.bar'), menu=$('.menu'), dialog=$('#dialog'), content=$('#modalbody')
function menuOpen(yes){bar.classList.toggle('open',yes);menu.setAttribute('aria-expanded',yes)}
menu.onclick=()=>menuOpen(!bar.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuOpen(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menuOpen(false);menu.focus()}})
const messages={
 session:['Диагностическая сессия','Хочу записаться на первую встречу. Подскажите, пожалуйста, стоимость, продолжительность и ближайшие свободные даты.'],
 club:['Приглашение в клуб','Хочу получить приглашение в клуб «Искусство быть собой». Сообщите, пожалуйста, когда откроется набор и как оформить участие.'],
 groups:['Запись в группу','Мне интересна онлайн-группа. Подскажите, какие темы запланированы, когда начало и сколько стоит участие?'],
 atlas:['Личная картография','Хочу обсудить программу из десяти индивидуальных встреч. Расскажите, пожалуйста, об условиях участия.'],
 ask:['Связаться с Анастасией','Мне нужна помощь в выборе формата. Можно задать вам вопрос?']
}
const transcripts={
 '02':['Всё держится на мне. Как быть?','Контроль — это когда ты держишь что-то в руках. Пусть это будет у нас метафора вожжей, которые вот прям надо держать, чтобы ничего не развалилось, чтобы всё шло так, как должно идти с нашей точки зрения. Но я вас разочарую немножко, потому что контроль — это не только когда мы умеем сжимать, но и когда мы умеем разжимать.','energy'],
 '05':['Как попросить, чтобы вас выслушали?','«Ой, у тебя вот, а вот у меня…» Хорошо, если у вас есть друзья, которые в ответ на ваши какие-то рассказы не дают в ответ ещё советов или не соревнуются с вами. Когда мы вербально выгружаем чувства и эмоции и то, что мы годами хранили внутри, мы телесно чувствуем облегчение.','conversation'],
 '08':['Как сказать о своём','Сидим на кухне, думаем, вот хочу чай, догадается она или нет. Дорогая, налей мне, пожалуйста, чай. Это возможность проявляться.','conversation'],
 '01':['Отдых без вины','Кто отдыхает только когда болеет? Есть у нас такая культуральная особенность, что просто так лежать на диване — это вообще-то стыдно. «Иди вообще займись каким-нибудь делом». Нам так все говорили родители. Лежим мы на диване, а внутри голос бабушки, мамы, дедушки. «Что лежишь? Делом бы занялась». Я уверена, вы меня поймёте. И это чувство тревоги, которое не даёт нам просто расслабиться. Здесь хорошо работает честный диалог с этими внутренними голосами. И честно сказать о том, что «Я отдыхаю, я имею право отдыхать».','energy']
}
function openModal(html,movie=false){
 pauseFilms();dialog.classList.toggle('movie',movie);content.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
$('.close').onclick=()=>dialog.close()
dialog.addEventListener('close',()=>{content.querySelector('video')?.pause();content.replaceChildren()})
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})
$$('[data-book]').forEach(b=>b.onclick=()=>openBooking(b.dataset.book))
function openBooking(key){
 if(key==='session'){
  const booking='https://n2597943.yclients.ru/company/753203/personal/select-time?o=m2201650s17270653'
  openModal(`<h2 id="modalName">Запись на личную консультацию</h2><p>Онлайн-консультация с Анастасией Калиновой. Выберите удобную дату и время и заполните контактные данные в YCLIENTS.</p><div class="actions"><a class="btn" href="${booking}" target="_blank" rel="noopener">Выбрать дату и время</a></div><p>Запись появится в расписании Анастасии после подтверждения в YCLIENTS. Актуальная стоимость и условия указаны в форме записи.</p>`)
  return
 }
 const [heading,message]=messages[key]
 openModal(`<h2 id="modalName">${heading}</h2><p>Можно начать с короткого сообщения. Измените его, если хотите, и отправьте Анастасии в WhatsApp или по почте.</p><textarea aria-label="Текст обращения" maxlength="850">Здравствуйте, Анастасия! ${message}</textarea><div class="actions"><a id="wa" class="btn" target="_blank" rel="noopener">WhatsApp</a><a id="mail" class="btn outline">Написать на почту</a></div><button id="copy" class="line" aria-live="polite">Скопировать текст</button><p>Отправку подтверждаете вы в выбранном приложении. ${key==='club'?'Это предзапись без оплаты.':'Сайт не сохраняет текст обращения.'}</p>${key==='session'?'<a class="line" href="https://kalinova.pro/consulting" rel="noopener" target="_blank">Другие способы записи</a>':''}`)
 const msg=$('textarea'),copy=$('#copy')
 function update(){const body=encodeURIComponent(msg.value);$('#wa').href='https://wa.me/79213397535?text='+body;$('#mail').href='mailto:anastasiacatch@gmail.com?subject='+encodeURIComponent(heading)+'&body='+body;copy.textContent='Скопировать текст'}
 msg.oninput=update;update()
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);copy.textContent='Текст скопирован'}catch{msg.select();copy.textContent='Скопируйте выделенный текст'}}
}
$$('[data-video]').forEach(b=>b.onclick=()=>{
 const n=b.dataset.video,[title,text,to]=transcripts[n]
 openModal(`<video controls playsinline preload="none" poster="v${n}.webp" src="v${n}.mp4" aria-label="${title}"></video><h2 id="modalName">${title}</h2><details><summary>Читать текст видео<i></i></summary><div>${text}</div></details><div class="clip-next"><a class="line" href="practice.html#${to}">Упражнение</a><button type="button" class="line" id="ask-session">Обсудить на сессии</button></div>`,true)
 content.querySelector('video').play().catch(()=>{});$('.movie a.line').onclick=()=>dialog.close()
 $('#ask-session').onclick=()=>{openBooking('session');$('.close').focus({preventScroll:true})}
})
function reveal(node){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate([{opacity:.1,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.23,1,.32,1)'})}
if($('#say')){const before=$('#words').innerHTML
 $('#say').onclick=()=>{
 let active=$('#tea').classList.toggle('answered')
 $('#words').innerHTML=active?'<blockquote>«Налей мне, пожалуйста, чаю»</blockquote><p>Теперь близкий человек знает, чего вы хотите. Как ответить, решать ему. А о чём вы пока говорите намёками?</p>':before
 $('#say').textContent=active?'Вернуться к мысли':'Попробовать сказать'
 reveal($('#words'))
 }}
$$('[data-month]').forEach(btn=>btn.onclick=()=>{
 $$('[data-month]').forEach(b=>{b.setAttribute('aria-pressed',b===btn);$('#month'+b.dataset.month).hidden=b!==btn})
})
$$('[data-point]').forEach(btn=>btn.onclick=()=>{
 $$('[data-point]').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $('#legend h3').textContent=btn.dataset.title;$('#legend p').textContent=btn.dataset.desc;reveal($('#legend'))
})
if($('.leaves')&&'IntersectionObserver' in window)new IntersectionObserver(([e],o)=>{if(e.isIntersecting){e.target.classList.add('run');o.disconnect()}},{threshold:.6}).observe($('.leaves'))

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const preview=$('.preview video')
function pauseFilms(){document.querySelectorAll('video').forEach(player=>player.pause())}
if(preview){
 const watchPreview=()=>{if(reduced.matches||navigator.connection?.saveData){preview.pause();return}
 preview.muted=true;preview.src=preview.dataset.src;preview.play().catch(()=>{})}
 watchPreview()
 reduced.addEventListener('change',watchPreview)
}
$$('.switches button').forEach(b=>b.onclick=()=>{
 const role=Number(b.dataset.role)
 $$('.switches button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 $('.seats').dataset.step=role
 $$('.voice>div').forEach((el,i)=>el.hidden=i!==role)
})
const revealTargets=$$('.recognition>*,.split:not(.recognition)>*,.films,.teacopy,.first>div,.week .wrap>*,.paths h2,.tracks article,.end .wrap,.essay,.club-intro,.atlas,.season,.afterword,.shorts h2,.clip,.sep')
if('IntersectionObserver' in window && !reduced.matches){
 const entering=new IntersectionObserver((entries,io)=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add('arrived')
    io.unobserve(entry.target)
   }
  })
 },{rootMargin:'0px 0px -3% 0px',threshold:0})
 revealTargets.forEach(el=>{
  if(el.getBoundingClientRect().top>innerHeight*.83){el.classList.add('coming');entering.observe(el)}
 })
}
const detailMotion=new WeakMap()
function toggleAnswer(el,yes){
 let from=el.getBoundingClientRect().height
 detailMotion.get(el)?.cancel()
 if(!yes&&!el.open)return
 el.open=true
 let to=yes?el.getBoundingClientRect().height:el.querySelector('summary').offsetHeight+1
 const a=el.animate([{height:from+'px'},{height:to+'px'}],{duration:270,easing:'cubic-bezier(.23,1,.32,1)'})
 detailMotion.set(el,a);el.dataset.want=String(yes)
 a.onfinish=()=>{if(detailMotion.get(el)!==a)return;el.open=yes;detailMotion.delete(el);delete el.dataset.want}
}
$$('.answers details').forEach(el=>{
 el.removeAttribute('name')
 el.querySelector('summary').onclick=e=>{
  e.preventDefault()
  const siblings=[...el.parentElement.children].filter(x=>x!==el&&x.open)
  const yes=el.dataset.want==='false'||!el.open
  if(reduced.matches||!e.detail){[...siblings,el].forEach(x=>{detailMotion.get(x)?.cancel();delete x.dataset.want;x.open=x===el&&yes});return}
  siblings.forEach(x=>toggleAnswer(x,false));toggleAnswer(el,yes)
 }
})
// Keep the full episodes off the network until the viewer presses Play.
let lib,active
function streamingLibrary(){
 if(!lib)lib=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='hls.light.min.js';script.onload=()=>resolve(window.Hls);script.onerror=()=>{lib=null;reject(new Error('load'))};document.head.appendChild(script)
 })
 return lib
}
function resetFilm(){
 if(!active)return
 const {video,engine,screen,cover}=active;active=null
 screen.closest('.feature').querySelectorAll('[aria-current]').forEach(b=>b.removeAttribute('aria-current'))
 video.pause();engine?.destroy();video.removeAttribute('src');video.load()
 screen.replaceChildren(cover)
}
function requestPlayback(v){v.play().catch(()=>{if(v.isConnected)v.controls=true})}
async function startFilm(panel,where){
 const screen=panel.querySelector('.screen'),key=panel.dataset.film
 if(active?.screen===screen){
  active.time=where
  if(active.video.readyState>0)active.video.currentTime=where
  requestPlayback(active.video);return
 }
 resetFilm();pauseFilms()
 const cover=screen.querySelector('button')
 const video=document.createElement('video')
 const me=active={screen,cover,video,engine:null,time:where}
 video.controls=true;video.playsInline=true;video.poster=key+'.webp'
 video.setAttribute('aria-label',panel.querySelector('h3').textContent)
 const sub=document.createElement('track')
 sub.kind='subtitles';sub.label='Русский';sub.srclang='ru';sub.src=key+'.vtt';video.appendChild(sub)
 const msg=document.createElement('span');msg.className='loading';msg.textContent='Загружаем видео…';msg.setAttribute('role','status')
 screen.replaceChildren(video,msg)
 const fail=()=>{
  if(active!==me)return
  resetFilm();const retry=document.createElement('span');retry.textContent='Видео не загрузилось. Нажмите ещё раз';retry.className='retry';screen.appendChild(retry)
 }
 video.addEventListener('error',fail,{once:true})
 video.addEventListener('loadedmetadata',()=>{if(me.time)video.currentTime=me.time},{once:true})
 video.addEventListener('loadeddata',()=>msg.remove(),{once:true})
 video.addEventListener('playing',()=>msg.remove(),{once:true})
 video.addEventListener('timeupdate',()=>{
  let selected
  panel.querySelectorAll('.cues button').forEach(btn=>{btn.removeAttribute('aria-current');if(+btn.dataset.start<=video.currentTime)selected=btn})
  if(selected)selected.setAttribute('aria-current','true')
 })
 try{
  if(video.canPlayType('application/vnd.apple.mpegurl') && !/Chrome|Chromium|Edg\//.test(navigator.userAgent)){
   video.src=key+'.m3u8';requestPlayback(video)
  }else{
   const H=await streamingLibrary();if(active!==me)return
   if(!H.isSupported()){
    video.src=key+'.m3u8';requestPlayback(video);return
   }
   const engine=me.engine=new H({startPosition:me.time,maxBufferLength:28,backBufferLength:35,capLevelToPlayerSize:true})
   engine.on(H.Events.ERROR,(_,info)=>{if(info.fatal)fail()})
   engine.attachMedia(video)
   engine.loadSource(key+'.m3u8');requestPlayback(video)
  }
 }catch{fail()}
}
$$('[data-choice]').forEach(btn=>btn.onclick=()=>{
 if(btn.getAttribute('aria-pressed')==='true')return
 resetFilm()
 $$('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 $$('[data-film]').forEach(el=>{el.hidden=el.dataset.film!==btn.dataset.choice;if(!el.hidden)reveal(el)})
})
$$('[data-start]').forEach(btn=>btn.onclick=()=>{
 const panel=btn.closest('[data-film]')
 startFilm(panel,+btn.dataset.start)
 const screen=panel.querySelector('.screen'),r=screen.getBoundingClientRect()
 if(r.top<0||r.bottom>innerHeight)screen.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'})
})
window.addEventListener('pagehide',pauseFilms)
