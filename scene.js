const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const dialog=$('#dialog'),content=$('#modalbody'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
const toggle=$('.burger'),bar=$('.bar')
function navOpen(yes){toggle.setAttribute('aria-expanded',yes);bar.classList.toggle('open',yes)}
toggle.onclick=()=>navOpen(!bar.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){navOpen(false);toggle.focus()}})
document.addEventListener('click',e=>{if(!toggle.contains(e.target))navOpen(false)})
bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))navOpen(false)})
function pauseFilms(){$$('video:not(.backup)').forEach(player=>player.pause())}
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
 const [heading,message]=messages[key]
 openModal(`<h2 id="modalName">${heading}</h2><p>Можно начать с короткого сообщения. Измените его, если хотите, и отправьте Анастасии в WhatsApp или по почте.</p><textarea aria-label="Текст обращения" maxlength="850">Здравствуйте, Анастасия! ${message}</textarea><div class="actions"><a id="wa" class="btn" target="_blank" rel="noopener">WhatsApp</a><a id="mail" class="btn outline">Написать на почту</a></div><button id="copy" class="line" aria-live="polite">Скопировать текст</button><p>Отправку подтверждаете вы в выбранном приложении. ${key==='club'?'Это предзапись без оплаты.':'Сайт не сохраняет текст обращения.'}</p>${key==='session'?'<a class="line" href="https://kalinova.pro/consulting" rel="noopener" target="_blank">Другие способы записи</a>':''}`)
 const msg=$('textarea'),copy=$('#copy')
 function update(){const body=encodeURIComponent(msg.value);$('#wa').href='https://wa.me/79213397535?text='+body;$('#mail').href='mailto:anastasiacatch@gmail.com?subject='+encodeURIComponent(heading)+'&body='+body;copy.textContent='Скопировать текст'}
 msg.oninput=update;update()
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);copy.textContent='Текст скопирован'}catch{msg.select();copy.textContent='Скопируйте выделенный текст'}}
}
$$('[data-video]').forEach(b=>b.onclick=()=>{
 const n=b.dataset.video,[title,text,to]=transcripts[n]
 openModal(`<video controls playsinline preload="none" poster="v${n}.webp" src="v${n}.mp4" aria-label="${title}"></video><h2 id="modalName">${title}</h2><details><summary>Читать текст видео<i></i></summary><div>${text}</div></details><div class="clip-next"><a class="line" href="${to==="energy"?"energy":"dialog"}.pdf" target="_blank" rel="noopener">Упражнение · PDF</a><button type="button" class="line" id="ask-session">Обсудить на сессии</button></div>`,true)
 content.querySelector('video').play().catch(()=>{});$('.movie a.line').onclick=()=>dialog.close()
 $('#ask-session').onclick=()=>{openBooking('session');$('.close').focus({preventScroll:true})}
})
function reveal(node){if(!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate([{opacity:.1,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.23,1,.32,1)'})}

const prompts=[
 ['«Опять весь вечер думаю о том, что надо было сказать»','Разделите лист пополам. Слева запишите, что человек действительно сказал. Справа — что вы додумали за него. Какой вопрос вы бы задали, если бы могли уточнить всего одну вещь?','Тетрадь для разговора · PDF','dialog.pdf'],
 ['«Я отдыхаю, а внутри всё ещё на работе»','Вспомните два занятия за сегодня. После какого вам стало легче, а после какого захотелось лечь? Подумайте, что можно сократить завтра хотя бы на десять минут.','Тетрадь об усталости · PDF','energy.pdf'],
 ['«Все знают, как мне лучше. А я?»','Закончите одну и ту же фразу дважды. Сначала «От меня ждут, что я…», затем «Если бы мне не нужно было никому объяснять свой выбор, я бы…». Что в этих ответах совпало?','Видео о чужих ожиданиях','#films'],
 ['«Мне трудно попросить о помощи»','Представьте рядом человека, от которого вы ждёте помощи. Скажите, чего вы хотите от него сегодня. Оставьте одну конкретную просьбу, на которую можно ответить и «да», и «нет».','Посмотреть пример разговора','#scene'],
 ['«В разных отношениях я снова всё беру на себя»','Вспомните два похожих эпизода. В какой момент вы решили, что справитесь в одиночку? Подберите фразу, которая даст вам время подумать в следующий раз.','Короткое видео о контроле','02'],
 ['«Давно хочу что-то изменить. С чего начать?»','Подумайте об одном деле, до которого никогда не доходят руки. Какую самую маленькую часть вы бы попробовали сегодня? Запишите, где и когда для неё найдётся место.','Посмотреть темы клуба','#club']
]
function select(nodes,current){$$(nodes).forEach(b=>b.setAttribute('aria-pressed',b===current))}
const ex=$('.exercise')
$$('[data-object]').forEach((btn,i)=>btn.onclick=()=>{
 select('[data-object]',btn)
 const [q,p,label,link]=prompts[i]
 ex.querySelector('h3').textContent=q;ex.querySelector('p').textContent=p
 const more=ex.querySelector('.link'),old=more,newEl=document.createElement(link==='02'?'button':'a')
 newEl.className='link';newEl.textContent=label
 if(link==='02')newEl.onclick=()=>$('[data-video="02"]').click()
 else {newEl.href=link;if(link.endsWith('.pdf')){newEl.target='_blank';newEl.rel='noopener'}
 if(link==='#films')newEl.onclick=()=>$('[data-choice="self"]').click()}
 old.replaceWith(newEl);reveal(ex)
 if(ex.getBoundingClientRect().bottom>innerHeight-12)ex.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
})
const scene=[
 ['Вы отвечаете по привычке','«Конечно, я выйду»','Что вы почувствовали в тот момент, когда согласились? Попробуйте пересесть в кресло коллеги.'],
 ['Один из возможных ответов коллеги','«Я просто спросил. Могу ещё узнать у Саши»','Что изменилось, когда вы услышали эти слова? Что из этого вы знаете наверняка, а о чём пока только догадываетесь?'],
 ['Вы возвращаетесь в своё кресло','«В субботу у меня планы. В этот раз не смогу»','Скажите фразу вслух. Что хочется изменить, чтобы она прозвучала естественно для вас?']
]
$$('.roles button').forEach((btn,i)=>btn.onclick=()=>{
 if(btn.getAttribute('aria-pressed')==='true')return
 select('.roles button',btn)
 $('.theatre').dataset.side=i
 const [t,q,p]=scene[i];$('.words small').textContent=t;$('.words blockquote').textContent=q;$('.prompt').textContent=p
 reveal($('.words'));reveal($('.prompt'))
 turnRole(i)
})
const book=$('.book'),pages=$$('.page')
let current=0
$$('.pager button').forEach((b,i)=>b.onclick=()=>{
 current=(current+(i?1:2))%3
 pages.forEach((p,j)=>p.hidden=j!==current)
 $('.pager span').textContent='Глава '+(current+1)+' из 3'
 if(reduced.matches)return
 const page=$('.turn')
 page.style.transformOrigin=i?'left':'right'
 page.animate([{opacity:0,transform:'rotateY(0)'},{opacity:.94,offset:.21},{opacity:.5,offset:.65},{opacity:0,transform:'rotateY('+(i?-112:112)+'deg)'}],{duration:680,easing:'cubic-bezier(.25,.65,.25,1)'})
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

// Mesh exported from Blender, Z up. Indexed triangles, positions in 0.1 mm,
// signed unit normals, sRGB, finish, baked occlusion, key light, foliage.
const geometry = location.protocol==='file:' ? Promise.resolve(null) : fetch('garden.bin').then(r=>{if(!r.ok)throw Error('mesh');return r.arrayBuffer()}).catch(()=>null)
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 p;
layout(location=1) in vec3 n;
layout(location=2) in vec4 rgb;
layout(location=3) in vec3 flags;
uniform vec3 eye, target;
uniform float time;
out vec3 normal, position, color;
out vec2 lighting;
flat out float finish, thin;
void main(){
 vec3 axis=normalize(target-eye);
 vec3 X=normalize(cross(axis,vec3(0,0,1)));
 vec3 Z=cross(X,axis);
 vec3 point=p*.0001;
 float a=mod(flags.z,2.);
 float sway=a*.015*max(point.z-.95,0.)*(sin(1.43*time+point.x*.89)+.58*cos(time*1.72+point.y));
 point.x+=sway;
 point.y+=sway*.57;
 vec3 diff=point-eye;
 float depth=dot(axis,diff);
 gl_Position=vec4(3.055556*dot(diff,X),3.7264*dot(diff,Z),depth*1.1-2.1,depth);
 position=point;normal=n;color=rgb.rgb/255.;
 finish=rgb.a;lighting=flags.xy/255.;thin=step(2.,flags.z);
}`
const fragment=`#version 300 es
precision highp float;
uniform vec3 eye;
in vec3 normal,position,color;
in vec2 lighting;
flat in float finish, thin;
out vec4 result;
float random2d(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
void main(){
 vec3 V=normalize(eye-position);
 vec3 N=normalize(normal);
 if(dot(V,N)<0.)N=-N;
 vec3 L=normalize(vec3(-.57,-.48,.9));
 vec3 R=normalize(vec3(.48,.78,.62));
 float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
 float ao=clamp(lighting.x,0.,1.);
 float sun=lighting.y;
 float key=max(0.,dot(N,L));
 float rim=max(0.,dot(N,R));
 float glossy=max(0.,dot(normalize(L+V),N));
 float fleck=random2d(floor((position.xy+position.z*vec2(.41,.72))*560.));
 float bright=.41+.10*N.z+.91*key*sun+.24*rim;
 vec3 base=pow(color,vec3(2.2));
 vec3 lit=base*bright*vec3(1.04,1.,.945);
 lit+=vec3(.13,.087,.055)*max(0.,-N.z)*smoothstep(0.,.65,position.z);
 lit*=mix(.18,1.,pow(ao,1.14));
 if(finish==1.){
   lit+=edge*vec3(.29,.215,.127)*(.34+.66*ao)+base*pow(1.-abs(dot(N,L)),3.)*.085;
   lit*=.938+fleck*.124;
 }else if(finish==2.){
   vec3 ref=reflect(-V,N);
   float glow=pow(max(0.,dot(ref,L)),14.)+pow(max(0.,dot(ref,R)),8.);
   float strip=smoothstep(.14,.37,abs(ref.x))*(1.-smoothstep(.45,.59,abs(ref.x)));
   lit=base*(.49+.44*ref.z+.58*strip+.34*edge+glow*1.8)*(.52+.48*ao)+glow*.42;
 }else if(finish==3.||finish==5.){
   lit+=base*(.11+.42*max(0.,dot(-N,L))+.29*rim)*(.64+.36*ao);
   lit+=vec3(.12,.081,.05)*edge;
 }else{
   lit+=pow(glossy,finish==4.?64.:22.)*(finish==4.?.44:.044)*sun;
   lit+=vec3(.018,.014,.008)*edge;
 }
 lit+=rim*rim*rim*vec3(.20,.15,.077)*ao;
 vec3 gain=lit/(.91+.26*lit);
 vec3 finalColor=pow(max(vec3(0.),gain),vec3(.4545));
 result=vec4(finalColor+(fleck-.5)*.009,1.);
}`
function createStage(canvas,bytes){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
 if(!gl||!bytes)throw Error('WebGL2')
 const count=new Uint32Array(bytes,0,2)
 if(bytes.byteLength!==8+count[0]*16+count[1]*6)throw Error('mesh length')
 const program=gl.createProgram()
 for(const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(kind);gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const point=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,point)
 gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(bytes,8,16*count[0]),gl.STATIC_DRAW)
 ;[[3,gl.SHORT,false,0],[3,gl.BYTE,true,6],[4,gl.UNSIGNED_BYTE,false,9],[3,gl.UNSIGNED_BYTE,false,13]].forEach(([size,type,norm,offset],index)=>{
  gl.enableVertexAttribArray(index);gl.vertexAttribPointer(index,size,type,norm,16,offset)
 })
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(bytes,8+16*count[0]),gl.STATIC_DRAW)
 gl.enable(gl.DEPTH_TEST)
 const [eye,target,tm]=['eye','target','time'].map(name=>gl.getUniformLocation(program,name))
 const resize=()=>{
  const width=Math.round(Math.min(1550,canvas.clientWidth*Math.min(devicePixelRatio,2)))
  if(width>1&&width!==canvas.width){canvas.width=width;canvas.height=Math.round(width*.82);gl.viewport(0,0,width,canvas.height)}
 }
 resize()
 const draw=([angle,distance,elevation,focus,level],t)=>{
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform3f(eye,focus+distance*Math.sin(angle),-distance*Math.cos(angle),elevation)
  gl.uniform3f(target,focus,0,level);gl.uniform1f(tm,t)
  gl.drawElements(gl.TRIANGLES,count[1]*3,gl.UNSIGNED_SHORT,0)
 }
 return {draw,resize}
}
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const ease=x=>x*x*(3-2*x)
const mixShots=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f)
const wide=[0,8.59,3.30,0,1.03],views=[[.54,5.63,2.1,-.53,1.04],[-.54,5.63,2.1,.53,1.04],wide]
let turnRole=()=>{}
function viewGarden(box,hero){
 const canvas=box.querySelector('canvas'),still=box.querySelector('img')
 const start=hero?wide:views[0]
 let current=start.slice(),from=start,to=start,progress=1
 let renderer,ready=false,visible=false,raf=0,now=0,last=0,clock=0,first=true,failed=false,autoplay=!reduced.matches
 let drag=null,sceneActive=false
 const parent=box.parentElement,play=parent.querySelector('.orbit-pause')
 const video=box.querySelector('video')
 function schedule(){if(!raf&&visible&&renderer&&!document.hidden)raf=requestAnimationFrame(loop)}
 function autoplaySet(val){
  autoplay=val;if(!val)progress=1
  if(play){
   play.setAttribute('aria-label',val?'Остановить камеру':'Запустить камеру')
   play.title=play.getAttribute('aria-label');play.classList.toggle('still',!val)
  }
  if(failed&&video){
   if(val){video.hidden=false;if(!video.src)video.src=video.dataset.src;video.play().catch(()=>{if(video.paused){autoplaySet(false);video.hidden=true;box.classList.remove("cinema")}})}
   else video.pause()
  }
  if(val&&hero){clock=0;from=current.slice();progress=0;first=false}
  last=0;schedule()
 }
 function animate(target,duration){
   from=current.slice();to=target;progress=reduced.matches?1:0;now=duration
   if(reduced.matches)current=to.slice()
   schedule()
 }
 function role(i){
  sceneActive=true;still.src=['garden-left.webp','garden-right.webp','garden.webp'][i]
  animate(views[i],1.6)
 }
 if(!hero)turnRole=role
 function loop(stamp){
  raf=0;if(!visible||!renderer||document.hidden)return
  let dt=last?Math.min(.075,(stamp-last)/1000):0
  last=stamp
  if(autoplay){clock+=dt}
  if(hero&&autoplay){
   const ang=.355*Math.sin(clock*.53)
   const wideMoving=[ang,8.54+.18*Math.cos(clock*.82),3.27+.34*Math.sin(clock*.71),-.20*ang,1.025]
   if(first){
    const amt=1-Math.pow(1-clamp(clock/3.5,0,1),3)
    current=mixShots([-.57,8.35,2.68,-.08,1.05],wideMoving,amt)
   }else{
    progress=clamp(progress+dt/1.26,0,1)
    current=mixShots(from,wideMoving,ease(progress))
   }
  }else if(progress<1&&!drag){
    progress=clamp(progress+dt/now,0,1);current=mixShots(from,to,ease(progress))
  }
  renderer.draw(current,clock)
  if(!ready){ready=true;box.classList.add('loaded')}
  if(autoplay||progress<1)schedule()
 }
 function fallback(){
  if(failed)return
  failed=true;renderer=null;box.classList.remove('loaded');box.classList.add('offline')
  if(hero){
   parent.querySelectorAll('.orbit-step,.drag-label').forEach(el=>el.hidden=true)
   if(video){video.hidden=false;video.onplaying=()=>{box.classList.add('cinema')};video.onerror=()=>{box.classList.remove('cinema');video.hidden=true;play.hidden=true};autoplaySet(autoplay)}
  }
 }
 if(hero){
  autoplaySet(autoplay);first=true;progress=1
  play.onclick=()=>autoplaySet(!autoplay)
  parent.querySelectorAll('.orbit-step').forEach((b,i)=>b.onclick=()=>{
   autoplaySet(false)
   const dest=clamp(current[0]+(i?.4:-.4),-1.09,1.09)
   animate([Math.abs(dest-current[0])<.001?0:dest,8.4,3.15,0,1.04],.85)
  })
  canvas.addEventListener('pointerdown',e=>{
   if(failed||!renderer||e.button!==0)return
   autoplaySet(false);progress=1;drag=[e.clientX,e.clientY,...current];canvas.setPointerCapture(e.pointerId)
  })
  canvas.addEventListener('pointermove',e=>{
   if(!drag)return
   current[0]=clamp(drag[2]-(e.clientX-drag[0])*2.4/canvas.clientWidth,-1.15,1.15)
   current[2]=clamp(drag[4]+(e.clientY-drag[1])*3/canvas.clientHeight,2.3,4.35)
   schedule()
  })
  canvas.addEventListener('lostpointercapture',()=>drag=null)
 }
 reduced.addEventListener('change',()=>{autoplaySet(!reduced.matches);if(reduced.matches){current=(hero?wide:to).slice();progress=1;schedule()}})
 document.addEventListener('visibilitychange',()=>{last=0;schedule()})
 const observer=new IntersectionObserver(entries=>{
   visible=entries[0].isIntersecting
   last=0
   if(failed&&video&&autoplay){if(visible)video.play().catch(()=>{});else video.pause()}
   if(!hero&&visible&&!sceneActive&&renderer&&!reduced.matches){current=wide.slice();animate(views[0],1.9);sceneActive=true}
   schedule()
 },{threshold:0})
 observer.observe(box)
 canvas.addEventListener('webglcontextlost',fallback)
 geometry.then(bytes=>{
  try{
   renderer=createStage(canvas,bytes)
   new ResizeObserver(()=>{if(renderer){renderer.resize();schedule()}}).observe(canvas)
   if(!hero&&visible&&!sceneActive&&!reduced.matches){current=wide.slice();animate(views[0],1.9);sceneActive=true}
   schedule()
  }catch(error){console.warn('Blender preview',error.message);fallback()}
 })
}
viewGarden($('.vista'),true)
viewGarden($('.angle'),false)
const binding=$('.binding')
function unfold(){book.classList.add('unfolded');binding.tabIndex=-1;binding.setAttribute('aria-hidden','true')}
binding.onclick=()=>{$('.pager button').focus({preventScroll:true});unfold()}
$('.pager').addEventListener('click',unfold)
book.addEventListener('focusin',e=>{if(e.target!==binding)unfold()})
const arrival=new IntersectionObserver((es,o)=>{
 for(const e of es)if(e.isIntersecting){
  e.target.classList.add('inview')
  if(e.target===book&&!reduced.matches)setTimeout(()=>{if(document.activeElement!==binding)unfold()},1700)
  o.unobserve(e.target)
 }
},{threshold:.17})
$$('.book,.bio,.choose,.meeting,.last,.situation,.library .wrap,.club .two').forEach(el=>arrival.observe(el))
