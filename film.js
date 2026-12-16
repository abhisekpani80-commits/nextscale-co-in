// The product film uses one clock for play, seek, and interactive branching.
;(()=>{
 const stage=$('#feature'), notebook=$('.laptop'),phone=$('.mobile')
 const slider=$('.timeline input'),toggle=$('#playback'),next=$('#forward'),chapters=all('.chapters button')
 const takes=[$('.landing'),$('.discovery'),$('.choose'),phone,$('.finish')]
 const times=[0,10,19,29,40,48]
 const titles=[
  ['Web design','Websites that','feel alive.','Explore Vana, a fictional mountain retreat. Follow a guest from the first click to a booked stay.','Try the demo','Our work'],
  ['Discovery','How guests','find you.','','Visit Vana',''],
  ['Booking','Pick a','cabin.','Choose a room on the website. Your selection will travel with you into WhatsApp.','Check dates',''],
  ['WhatsApp','Choose a','Friday.','An automatic reply asks when you’d like to stay. Try a date in this simulated chat.','See the request',''],
  ['Follow-up','Your site,','your story.','Vana’s team confirms the stay. A welcome guide goes out automatically. What should we build for you?','Start a project','Replay']
 ]
 const rooms=[['Lakeside','Two guests · Private deck'],['Pine loft','Two guests · Skylight'],['Family lodge','Four guests · Fireplace']]
 const paths=['M6 4h4v16H6zm8 0h4v16h-4z','M6 3v18l15-9z','M5 4v5h5L8 7a7 7 0 1 1-2 7H3A10 10 0 1 0 6 5Z']
 const branch=document.createElement('button')
 branch.className='plain'
 next.parentElement.append(branch)
 let oldIcon=-1,shot=-1,source=0,room=0,date=0,position=0
 let playing=!reduced.matches,visible=true,armed=arrival.hidden,dragging=false
 const cursor=$('.pointer')
 const track=gsap.timeline({paused:true,defaults:{ease:'power2.inOut'}})
 // A single camera move follows the screen, then hands off to a phone.
 track.fromTo(notebook,{rotationY:-32,rotationX:14,rotationZ:-7,xPercent:0,yPercent:10,scale:.73,opacity:.4},
  {rotationY:-10,rotationX:-3,rotationZ:1,xPercent:0,yPercent:-4,scale:.98,opacity:1,duration:2.2,ease:'power3.out'},0)
 .to(notebook,{rotationY:5,rotationX:2,rotationZ:-1,scale:1.04,duration:7.3},2.2)
 .to(notebook,{rotationY:0,rotationX:0,rotationZ:0,scale:1.01,duration:1.4},9.45)
 .to(notebook,{rotationY:-6,rotationX:1,scale:1.06,duration:7.6},10.9)
 .to(notebook,{rotationY:4,rotationX:-1,scale:1.01,duration:1.8},18.5)
 .to(notebook,{rotationY:-2,rotationX:0,scale:1.06,duration:7.65},20.3)
 .to(notebook,{rotationY:65,scale:.63,xPercent:-18,opacity:0,duration:1.14},27.98)
 .fromTo(phone,{autoAlpha:0,rotationY:-62,xPercent:44,scale:.62},{autoAlpha:1,rotationY:-6,xPercent:0,scale:1,duration:1.38,ease:'power3.out'},28.62)
 .to(phone,{rotationY:6,scale:1.025,duration:9},30)
 .to(phone,{autoAlpha:0,rotationY:62,xPercent:45,scale:.69,duration:1},39.34)
 .fromTo(notebook,{rotationY:-35,xPercent:-12,scale:.6,opacity:0},{immediateRender:false,rotationY:-7,scale:.99,xPercent:0,opacity:1,duration:1.56,ease:'power3.out'},39.78)
 .to(notebook,{rotationY:3,rotationX:1,scale:1.02,duration:6.66},41.34)
 .fromTo('.cabinview',{scale:1.16},{scale:1,duration:10,ease:'none'},0)
 .fromTo('.tagline',{yPercent:14,opacity:.1},{yPercent:0,opacity:1,duration:1.3,ease:'power3.out'},.38)
 .fromTo('.plan',{yPercent:28,opacity:0},{yPercent:0,opacity:1,duration:.67},.84)
 .fromTo('.discovery',{autoAlpha:0,clipPath:'inset(0% 0% 100% 0%)'},{autoAlpha:1,clipPath:'inset(0% 0% 0% 0%)',duration:.88},9.63)
 .fromTo('.query span',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',ease:'steps(31)',duration:2.4},10.52)
 .fromTo('.listing,.social',{yPercent:14,opacity:0},{yPercent:0,opacity:1,duration:.75,ease:'power2.out'},13)
 .fromTo('.choose',{autoAlpha:0,xPercent:100},{autoAlpha:1,xPercent:0,duration:.86},18.59)
 .fromTo('.roomcopy',{opacity:.1,yPercent:12},{opacity:1,yPercent:0,duration:.8},19.1)
 .fromTo('.finish',{autoAlpha:0},{autoAlpha:1,duration:.1},32)
 .fromTo('.finishcard',{opacity:0,yPercent:15},{opacity:1,yPercent:0,duration:.85},40.67)
 .fromTo('.reminder',{opacity:0,yPercent:12},{opacity:1,yPercent:0,duration:.67},42.6)
 ;[29.68,30.84,31.62,34.82,36.28].forEach((at,i)=>track.fromTo(all('.bubbles>div')[i],{yPercent:32,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:.54,ease:'power2.out'},at))
 function point(at,x,y,delay){
  track.fromTo(cursor,{left:'78%',top:'66%',opacity:0},{left:x+'%',top:y+'%',opacity:1,duration:1.55,ease:'power2.inOut'},at)
   .to(cursor,{scale:.7,duration:.16,repeat:1,yoyo:true},at+delay)
   .fromTo('.ping',{left:x+'%',top:y+'%',scale:.2,opacity:.95},{opacity:0,scale:3,duration:.54,ease:'power2.out'},at+delay)
   .to(cursor,{opacity:0,duration:.23},at+delay+.32)
 }
 point(4.9,23,84,2.1);point(15.92,46,59,2.18);point(24.5,74,83,2.35)
 function renderSource(i){
  source=i
  all('.sources button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  $('.searchpanel').hidden=!!i;$('.social').hidden=!i
  titles[1][3]=i?'A founder shares the story behind the cabins on LinkedIn. Tap the post to step inside.':'A guest searches for a weekend escape. A Google ad takes them straight to the cabins.'
  titles[1][5]=i?'Try Google Ads':'Try LinkedIn'
 }
 function renderRoom(i){
  room=i
  all('.thumbnails button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  $('.roomimg').style.backgroundPositionX=i*50+'%'
  $('.roomname').textContent=rooms[i][0];$('.roominfo').textContent=rooms[i][1]
  all('[data-room]').forEach(n=>n.textContent=rooms[i][0])
  titles[2][5]='Next cabin'
  titles[2][3]=rooms[i][0]+' sleeps '+(i===2?'four':'two')+'. Choose another cabin or take this one into WhatsApp.'
 }
 function renderDate(i){
  date=i
  all('.when button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  all('[data-date]').forEach(n=>n.textContent=i?'Next Friday':'This Friday')
  titles[3][5]=i?'This Friday':'Next Friday'
 }
 function controls(){
  const finished=position>=48
  const icon=finished?2:playing?0:1
  if(icon===oldIcon)return
  oldIcon=icon
  toggle.setAttribute('aria-label',finished?'Replay demo':playing?'Pause demo':'Play demo')
  toggle.querySelector('path').setAttribute('d',paths[finished?2:playing?0:1])
 }
 function narration(i){
  const [category,line,italic,caption,action,other]=titles[i]
  $('#chapter').textContent=category
  $('.headline').innerHTML='<span>'+line+'</span><span><em>'+italic+'</em></span>'
  $('#caption').textContent=caption
  next.innerHTML=action+' <span>→</span>'
  branch.hidden=!i
  $('#feature a').hidden=!!i
  branch.textContent=other
 }
 const clock=$('#clock')
 let progressIndex=-1
 function draw(t,instant=false){
  position=Math.max(0,Math.min(48,t))
  let i=times.slice(1).findIndex(end=>position<end)
  if(i<0)i=4
  if(i!==shot){
   const first=shot<0
   shot=i
   stage.dataset.shot=i
   narration(i)
   takes.forEach((e,j)=>e.inert=j!==i)
   chapters.forEach((b,j)=>{if(j===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
   if(!first&&!instant&&!reduced.matches)gsap.fromTo('.narration',{opacity:.2,y:16},{opacity:1,y:0,duration:.58,ease:'power3.out',overwrite:true})
  }
  track.time(position)

  if(!dragging&&Math.abs(+slider.value-position)>.049)slider.value=position
  const stamp='0:'+String(Math.floor(position)).padStart(2,'0')
  if(clock.textContent!==stamp)clock.textContent=stamp
  if(progressIndex!==i){
   chapters.forEach((b,j)=>b.style.setProperty('--p',j<i?1:0))
   progressIndex=i
  }
  chapters[i].style.setProperty('--p',(position-times[i])/(times[i+1]-times[i]))
  if(position===48)playing=false
  controls()
 }
 function jump(i,atRest=true){
  playing=!atRest&&!reduced.matches
  const poses=[3.5,14.7,21.3,37.4,44.5]
  draw(atRest||reduced.matches?poses[i]:[1.8,10.38,19.37,29.61,40.6][i])

 }
 function replay(){playing=true;draw(0);}
 function startProject(){
  if(!$('#goal').value.trim()||$('#goal').value===suggestedGoal){
   $('#kind').value='Business website'
   suggestedGoal='I’d like a website where visitors can compare options and request a booking, like the Vana demo.'
   $('#goal').value=suggestedGoal;$('#goal').setCustomValidity('')
  }
  openBrief()
 }
 function pause(){playing=false;controls()}
 toggle.onclick=()=>{if(position>=48)replay();else{playing=!playing;controls();}}
 slider.oninput=()=>{dragging=true;pause();draw(+slider.value,true);dragging=false}
 chapters.forEach((b,i)=>b.onclick=()=>jump(i))
 next.onclick=()=>{if(shot===4)startProject();else jump(shot+1,shot===0)}
 function change(fn,i,value){
  fn(value);jump(i);narration(i)
 }
 branch.onclick=()=>{
  if(shot===1)change(renderSource,1,1-source)
  else if(shot===2)change(renderRoom,2,(room+1)%3)
  else if(shot===3)change(renderDate,3,1-date)
  else if(shot===4)replay()
 }
 $('.landing').onclick=()=>jump(2)
 all('.sources button').forEach((b,i)=>b.onclick=()=>change(renderSource,1,i))
 $('.listing').onclick=$('.social').onclick=()=>jump(2)
 all('.thumbnails button').forEach((b,i)=>b.onclick=()=>change(renderRoom,2,i))
 $('#dates').onclick=()=>jump(3,false)
 all('.when button').forEach((b,i)=>b.onclick=()=>change(renderDate,3,i))
 $('#desk').onclick=()=>jump(4,false)
 all('[data-scene]').forEach(b=>b.onclick=()=>{
  if(b.dataset.scene==='1')renderSource(b.hasAttribute('data-feed')?1:0)
  const i=Number(b.dataset.scene)
  jump(i);narration(i);go(home);toggle.focus({preventScroll:true})
  history.replaceState(null,'','#home')
 })
 let blocked=false
 function check(){blocked=!!$('dialog[open]')||nav.classList.contains('open')}
 const observer=new MutationObserver(check)
 all('dialog').forEach(el=>observer.observe(el,{attributeFilter:['open']}))
 observer.observe(nav,{attributeFilter:['class']})
 const deepLink=new URLSearchParams(location.search).get('demo')
 if(deepLink==='linkedin')renderSource(1)
 const watch=new IntersectionObserver(entries=>{
  visible=entries[0].intersectionRatio>.61
  sound.classList.toggle('away',!visible)
 },{threshold:[0,.61,1]})
 watch.observe(stage)
 stage.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))pause()})
 reduced.addEventListener('change',()=>{if(reduced.matches)jump(shot)})
 function frame(time,dt){
  if(!armed)armed=arrival.hidden||arrival.style.opacity!==''
  if(armed&&playing&&visible&&!blocked&&!document.hidden)draw(position+Math.min(.07,dt/1000))

 }
 renderSource(source);renderRoom(0);renderDate(0)
 const startAt={website:0,ads:1,linkedin:1,booking:2,whatsapp:3,followup:4}
 if(Object.hasOwn(startAt,deepLink))jump(startAt[deepLink])
 else draw(reduced.matches?3.5:0)
 gsap.ticker.add(frame)
})()
