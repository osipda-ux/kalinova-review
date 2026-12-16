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
 '08':['Как сказать о своём','Сидим на кухне, думаем, вот хочу чай, догадается она или нет. Дорогая, налей мне, пожалуйста, чай. Это возможность проявляться.','conversation'],
 '01':['Отдых без вины','Кто отдыхает только когда болеет? Есть у нас такая культуральная особенность, что просто так лежать на диване — это вообще-то стыдно. «Иди вообще займись каким-нибудь делом». Нам так все говорили родители. Лежим мы на диване, а внутри голос бабушки, мамы, дедушки. «Что лежишь? Делом бы занялась». Я уверена, вы меня поймёте. И это чувство тревоги, которое не даёт нам просто расслабиться. Здесь хорошо работает честный диалог с этими внутренними голосами. И честно сказать о том, что «Я отдыхаю, я имею право отдыхать».','energy']
}
function openModal(html,movie=false){
 dialog.classList.toggle('movie',movie);content.innerHTML=html;dialog.showModal();dialog.scrollTop=0
}
$('.close').onclick=()=>dialog.close()
dialog.addEventListener('close',()=>{content.querySelector('video')?.pause();content.replaceChildren()})
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})
$$('[data-book]').forEach(b=>b.onclick=()=>{
 const key=b.dataset.book,[heading,message]=messages[key]
 openModal(`<h2 id="modalName">${heading}</h2><p>Можно начать с короткого сообщения. Измените его, если хотите, и отправьте Анастасии в WhatsApp или по почте.</p><textarea aria-label="Текст обращения" maxlength="850">Здравствуйте, Анастасия! ${message}</textarea><div class="actions"><a id="wa" class="btn" target="_blank" rel="noopener">WhatsApp</a><a id="mail" class="btn outline">Написать на почту</a></div><button id="copy" class="line" aria-live="polite">Скопировать текст</button><p>Отправку подтверждаете вы в выбранном приложении. ${key==='club'?'Это предзапись без оплаты.':'Сайт не сохраняет текст обращения.'}</p>${key==='session'?'<a class="line" href="https://kalinova.pro/consulting" rel="noopener" target="_blank">Другие способы записи</a>':''}`)
 const msg=$('textarea'),copy=$('#copy')
 function update(){const body=encodeURIComponent(msg.value);$('#wa').href='https://wa.me/79213397535?text='+body;$('#mail').href='mailto:anastasiacatch@gmail.com?subject='+encodeURIComponent(heading)+'&body='+body;copy.textContent='Скопировать текст'}
 msg.oninput=update;update()
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);copy.textContent='Текст скопирован'}catch{msg.select();copy.textContent='Скопируйте выделенный текст'}}
})
$$('[data-video]').forEach(b=>b.onclick=()=>{
 const n=b.dataset.video,[title,text,to]=transcripts[n]
 openModal(`<video controls playsinline preload="none" poster="v${n}.webp" src="v${n}.mp4" aria-label="${title}"></video><h2 id="modalName">${title}</h2><details><summary>Читать текст видео<i></i></summary><div>${text}</div></details><a class="line" href="practice.html#${to}">Открыть упражнение</a>`,true)
 $('video').play().catch(()=>{});$('.movie .line').onclick=()=>dialog.close()
})
function reveal(node){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate([{opacity:.1,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})}
if($('#say')){const before=$('#words').innerHTML
 $('#say').onclick=()=>{
 let active=$('#tea').classList.toggle('answered')
 $('#words').innerHTML=active?'<blockquote>«Налей мне, пожалуйста, чаю»</blockquote><p>Теперь близкий человек знает, чего вы хотите. Как ответить, решать ему. А о чём вы ждёте, что кто-то догадается?</p>':before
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
