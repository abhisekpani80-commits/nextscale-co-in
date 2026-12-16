'use strict'
const home=$('#home'),gallery=$('.gallery'),arrival=$('#arrival'),sky=$('.sky')
let lighting=0
$('#light').onclick=()=>{
 lighting=(lighting+1)%3
 home.dataset.light=lighting
 $('#light span').textContent=['Dusk','Daylight','Moonrise'][lighting]
}
async function arrive(){
 if(arrival.hidden)return
 await Promise.race([Promise.allSettled([$('.scene').decode(),document.fonts.load('550 60px Man')]),new Promise(r=>setTimeout(r,2000))])
 gsap.to(arrival,{opacity:0,duration:.42,onComplete:()=>arrival.hidden=true})
 gsap.from('.narration,.transport',{opacity:0,duration:.82,clearProps:'opacity'})

 gsap.from('.scene',{scale:1.09,duration:2.6,transformOrigin:'75% 56%',ease:'power3.out'})
}
arrive()
const concepts=[
 {name:'Vana',category:'Hospitality · Booking',text:'A lakeside view sets the scene. Guests can compare three cabins and pick a stay without leaving the page.',theme:'stay',glow:'#28494e',title:'Choose your cabin',options:['Lakeside','Pine loft','Family lodge'],facts:['Two guests · A private deck facing the lake and a wood-burning stove.','Two guests · A reading loft, skylight and forest views.','Four guests · Two bedrooms and a shared fire pit under the pines.']},
 {name:'Orée',category:'Fragrance · Online shop',text:'A quiet backdrop puts the bottle in focus. A few taps reveal how the fragrance changes through the day.',theme:'scent',glow:'#67442e',title:'Explore Santal de Nuit',options:['First impression','Heart','Dry down'],facts:['Bergamot and pink pepper open with a bright citrus note.','Soft iris and cardamom bring warmth as the citrus fades.','Sandalwood, amber and musk linger on the skin.']},
 {name:'Forma',category:'Architecture · Portfolio',text:'Start with the finished home. Then let a future client explore the brief, materials and spaces behind it.',theme:'villa',glow:'#484137',title:'House of Light',options:['The brief','Materials','Spaces'],facts:['A coastal home for two generations, with privacy and an open view of the sea.','Local limestone, warm oak and lime plaster soften the afternoon light.','An olive courtyard links two quiet bedroom wings to a shared living room.']}
]
const cards=all('.site'),tabs=all('.rail button'),copy=$('#explain')
const projects=cards.map(c=>Number(c.dataset.project))
let active=-1
function activate(n,instant=false){
 if(n===active)return
 const from=active,direction=n>from?1:-1
 active=n
 const cfg=concepts[projects[n]]
 gallery.style.setProperty('--glow',cfg.glow)
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===n))
 $('.count span').textContent='0'+(n+1)
 copy.innerHTML='<div class="genre">'+cfg.category+'</div><h2>'+cfg.name+'</h2><p>'+cfg.text+'</p>'
 gsap.killTweensOf(cards)
 cards.forEach((card,i)=>{
  card.hidden=i!==n
  card.inert=i!==n
 })
 const current=cards[n]
 if(instant||reduced.matches){gsap.set(current,{clearProps:'all'});return}
 if(from>=0){
  const last=cards[from];last.hidden=false
  gsap.to(last,{opacity:0,yPercent:-12*direction,rotateX:12*direction,z:-150,duration:.48,ease:'power2.inOut',onComplete:()=>last.hidden=true})
 }
 gsap.fromTo(current,{opacity:0,yPercent:13*direction,rotateX:-16*direction,rotateY:18*direction,z:-85},{opacity:1,yPercent:0,rotateX:0,rotateY:0,z:0,ease:'power3.out',duration:.68,delay:.04})
 gsap.from(copy.children,{opacity:0,y:15*direction,duration:.66,ease:'power3.out',stagger:.065})
}
activate(0,true)
if(location.hash==='#work')requestAnimationFrame(()=>ScrollTrigger.refresh())
tabs.forEach((b,i)=>b.onclick=()=>pin?go(pin.start+(.115+.385*i)*(pin.end-pin.start)):activate(i))
const layers=$('.layers'),front=$('.lettering'),back=$('.blueprint')
const steps=all('.steps button')
let phase=0,manual=false
function assemble(i,immediate=false){
 phase=i
 steps.forEach((el,j)=>{el.setAttribute('aria-pressed',i===j);el.setAttribute('aria-expanded',i===j);el.nextElementSibling.setAttribute('aria-hidden',i!==j)})
 const options={duration:immediate||reduced.matches?0:1.15,ease:'power3.inOut',overwrite:true}
 const offset=[.31,.13,.01][i]*layers.offsetWidth
 gsap.to(layers,{rotateX:[53,37,0][i],rotateZ:[-23,-14,0][i],...options})
 gsap.to(front,{z:offset,backgroundColor:i===2?'rgba(16,53,59,0)':'rgba(16,53,59,.22)',...options})
 gsap.to(back,{z:-offset,...options})
}
steps.forEach((b,i)=>b.onclick=()=>{manual=true;assemble(i)})
new ResizeObserver(()=>assemble(phase,true)).observe(layers)
assemble(0,true)
mm.add('(prefers-reduced-motion:no-preference)',()=>{
 gsap.to(sky,{yPercent:21,scale:1.1,ease:'none',scrollTrigger:{trigger:home,start:'top top',end:'bottom top',scrub:true}})
 gsap.to('#feature',{yPercent:-16,scale:.91,opacity:0,ease:'none',scrollTrigger:{trigger:home,start:'top top',end:'65% top',scrub:true}})
 gsap.from('.showcase',{yPercent:16,z:-130,opacity:0,ease:'power1.out',scrollTrigger:{trigger:'#work',start:'top 88%',end:'top 3%',scrub:.14}})
 gsap.from('.story',{opacity:0,y:48,scrollTrigger:{trigger:'#work',start:'top 67%',end:'top 5%',scrub:.12}})
 gsap.from('.exploded',{y:110,opacity:.07,scrollTrigger:{trigger:'#process',start:'top 92%',end:'center 62%',scrub:.16}})
 ScrollTrigger.create({trigger:'.exploded',start:'center 58%',end:'center 22%',onUpdate:s=>{
  const next=s.progress>.63?2:s.progress>.08?1:0
  if(!manual&&phase!==next)assemble(next)
 }})
 gsap.from('.lake',{scale:1.16,ease:'none',scrollTrigger:{trigger:'#contact',start:'top bottom',end:'bottom bottom',scrub:true}})
 ;['.processcopy','#pricing>div','.closing'].forEach(q=>gsap.from(q,{opacity:0,y:46,duration:1.05,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:q,start:'top 91%'}}))
})
mm.add('(prefers-reduced-motion:no-preference) and (min-height:680px)',()=>{
 if(gallery.offsetHeight>innerHeight+6)return
 pin=ScrollTrigger.create({trigger:gallery,start:'top top',pin:true,end:'+=145%',anticipatePin:1,refreshPriority:3,onUpdate:s=>activate(Math.min(2,Math.floor(s.progress*3)))})
 ScrollTrigger.sort();ScrollTrigger.refresh()
 return ()=>{pin=null}
})
mm.add('(prefers-reduced-motion:no-preference) and (hover:hover) and (pointer:fine)',()=>{
 const stage=$('.showcase')
 const ease={duration:.72,ease:'power2.out'}
 const panX=gsap.quickTo(sky,'x',ease),panY=gsap.quickTo(sky,'y',ease)
 const tiltX=gsap.quickTo(stage,'rotationX',ease),tiltY=gsap.quickTo(stage,'rotationY',ease)
 const move=e=>{
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
  if(scrollY<innerHeight){panX(-x*12);panY(-y*9)}
  else if(pin?.isActive||(!pin&&scrollY<innerHeight*2)){tiltY(x*7);tiltX(-y*6)}
 }
 window.addEventListener('pointermove',move)
 return ()=>window.removeEventListener('pointermove',move)
})
const demo=$('#demo'),brief=$('#brief')
function launch(d){
 glide?.stop()
 d.showModal()
}
;[demo,brief].forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.onclose=()=>{if(!$('dialog[open]'))glide?.start()}
 d.onclick=e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}
})
let suggestedGoal=''
function preview(i){
 const project=concepts[i],sample=$('#sample')
 sample.className=project.theme
 sample.innerHTML='<div class="demoimg"><strong>'+project.name+'</strong></div><div class="democopy"><div class="label"><b></b> Interactive concept</div><h3>'+project.title+'</h3><div class="options">'+project.options.map(t=>'<button>'+t+'</button>').join('')+'</div><p aria-live="polite"></p><button class="plain">Discuss a site like this <span class="ne">→</span></button></div>'
 const choices=all('.options button')
 choices.forEach((b,j)=>b.onclick=()=>{
  choices.forEach((v,k)=>v.setAttribute('aria-pressed',j===k))
  $('.democopy p').textContent=project.facts[j]
 })
 choices[0].click()
 $('.democopy .plain').onclick=()=>{
  demo.close()
  const goal=$('#goal')
  if(!goal.value.trim()||goal.value===suggestedGoal){
   $('#kind').value=['Business website','Online store','Business website'][i]
   suggestedGoal=['Let guests compare cabins and plan a stay.','Explore products and shop online.','View our projects and enquire about a design.'][i]
   goal.value=suggestedGoal
   goal.setCustomValidity('')
  }
  openBrief()
 }
 launch(demo)
}
cards.forEach((el,i)=>el.onclick=()=>preview(projects[i]))
$('#preview').onclick=()=>preview(projects[active])
function edit(){
 $('#request').hidden=false;$('#review').hidden=true;$('#formtitle').innerHTML='Tell us about <em>your project.</em>'
}
function openBrief(){edit();launch(brief);brief.scrollTop=0}
all('[data-brief]').forEach(el=>el.onclick=openBrief)
$('#edit').onclick=edit
$('#kind').onchange=()=>{
 if($('#goal').value===suggestedGoal)$('#goal').value=''
}
$('#goal').oninput=e=>e.target.setCustomValidity('')
$('#request').onsubmit=e=>{
 e.preventDefault()
 const kind=$('#kind').value,goal=$('#goal').value.trim(),budget=$('#budget').value.trim()
 if(!goal){$('#goal').setCustomValidity('Add a short description.');$('#goal').reportValidity();return}
 const extras=all('#request input:checked').map(x=>x.value).filter(v=>v!==kind)
 const content='Hi NextScale, I’d like a quote.\n\n'+[kind,...extras].join(' + ')+'\n'+goal+(budget?'\n\nBudget or timing — '+budget:'')
 $('#summary').textContent=content
 $('#wa').href='https://wa.me/919556436685?text='+encodeURIComponent(content)
 $('#mail').href='mailto:hello@nextscale.co.in?subject='+encodeURIComponent('Quote request — '+kind)+'&body='+encodeURIComponent(content)
 $('#formtitle').innerHTML='Your <em>enquiry.</em>'
 $('#request').hidden=true;$('#review').hidden=false;$('#wa').focus();brief.scrollTop=0
}
