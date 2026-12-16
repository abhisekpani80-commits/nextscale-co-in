'use strict'
const $=q=>document.querySelector(q),all=q=>Array.from(document.querySelectorAll(q))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const audio=$('#score'),sound=$('#sound')
let muted=false,starting=false
try{muted=localStorage.getItem('ns-mute')==='yes'}catch{}
audio.volume=.52
try{
 const resume=Number(sessionStorage.getItem('ns-position'))
 if(resume>0)audio.currentTime=resume
}catch{}
window.addEventListener('pagehide',()=>{try{sessionStorage.setItem('ns-position',String(audio.currentTime))}catch{};audio.pause()})
window.addEventListener('pageshow',e=>{if(e.persisted)play()})
function refreshAudio(){
 const playing=!audio.paused
 sound.setAttribute('aria-pressed',playing)
 sound.querySelector('span').textContent=playing?'Mute music':'Play music'
}
async function play(){
 if(muted||starting||!audio.paused||document.hidden)return
 starting=true
 try{await audio.play()}catch{}finally{starting=false;refreshAudio()}
}
function unlock(e){
 if(!sound.contains(e.target)&&!muted&&audio.paused)play()
}
sound.addEventListener('click',()=>{
 muted=!audio.paused||starting
 try{localStorage.setItem('ns-mute',muted?'yes':'no')}catch{}
 if(muted)audio.pause();else play()
 refreshAudio()
})
audio.addEventListener('playing',refreshAudio)
audio.addEventListener('pause',refreshAudio)
document.addEventListener('click',unlock,true)
document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')unlock(e)},true)
document.addEventListener('visibilitychange',()=>document.hidden?audio.pause():play())
play()

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ignoreMobileResize:true})
gsap.ticker.lagSmoothing(0)
let glide,pin
const mm=gsap.matchMedia()
mm.add('(prefers-reduced-motion:no-preference)',()=>{
 const engine=new Lenis({autoRaf:false,lerp:.135,syncTouch:false,prevent:el=>el.tagName==='DIALOG'})
 glide=engine
 const tick=t=>engine.raf(t*1000)
 engine.on('scroll',ScrollTrigger.update)
 gsap.ticker.add(tick)
 return ()=>{gsap.ticker.remove(tick);engine.destroy();glide=null}
})
function go(target){
 if(glide)glide.scrollTo(target,{duration:1.15,easing:t=>1-(1-t)**4})
 else if(typeof target==='number')scrollTo(0,target)
 else target.scrollIntoView()
}
const menu=$('.menu'),nav=$('#links')
function showMenu(open){
 nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)
 if(open&&!reduced.matches)gsap.fromTo(nav,{opacity:0,y:-10},{y:0,opacity:1,duration:.25,clearProps:'transform,opacity'})
}
menu.onclick=()=>showMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{
 if(!menu.contains(e.target))showMenu(false)
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return
 if(!a.hash)return
 const el=document.getElementById(decodeURIComponent(a.hash.slice(1)))
 if(el){e.preventDefault();history.pushState(null,'',a.hash);go(el);el.tabIndex=-1;el.focus({preventScroll:true})}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false)})
