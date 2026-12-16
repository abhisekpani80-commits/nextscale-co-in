'use strict'
;(()=>{
 // The atmosphere moves while the content stays readable with scripting off.
 mm.add('(prefers-reduced-motion:no-preference)',()=>{
  gsap.fromTo('.landscape',{scale:1.045},{scale:1.01,yPercent:13,ease:'none',scrollTrigger:{trigger:'.mast',start:'top top',end:'bottom top',scrub:true}})
  gsap.from('.opening',{y:16,opacity:.45,duration:.62,ease:'power3.out',clearProps:'transform,opacity'})
  ScrollTrigger.batch('.prose section,.prose article,.resourceGrid>a,.rateGrid article,.serviceList article,.pagebody details,.portfolioimage,.tool aside',{
   start:'top 96%',once:true,interval:.07,onEnter:nodes=>gsap.fromTo(nodes,{y:19,opacity:.56},{y:0,opacity:1,clearProps:'opacity,transform',duration:.54,stagger:.055,ease:'power3.out'})})
 })
 document.addEventListener('toggle',e=>{if(e.target.matches?.('details'))ScrollTrigger.refresh()},true)
 if(location.hostname==='nextscale.co.in'||location.hostname==='www.nextscale.co.in')$('.original')?.remove()
 const request=$('#request')
 if(request){
  const plan=new URLSearchParams(location.search).get('plan')
  const type={landing:'One-page website',website:'Business website',whatsapp:'WhatsApp booking',content:'LinkedIn content',search:'Google Ads'}
  if(Object.hasOwn(type,plan))$('#kind').value=type[plan]
  const reveal=review=>{
   request.hidden=review;$('#review').hidden=!review
   ScrollTrigger.refresh()
   go($('.requestPanel'))
   $(review?'#wa':'#kind').focus({preventScroll:true})
  }
  $('#goal').oninput=e=>e.target.setCustomValidity('')
  request.onsubmit=e=>{
   e.preventDefault()
   const goal=$('#goal').value.trim(),budget=$('#budget').value.trim()
   if(!goal){$('#goal').setCustomValidity('Please describe your goal.');$('#goal').reportValidity();return}
   const choices=[...new Set([$('#kind').value,...all('fieldset input:checked').map(x=>x.value)])]
   const msg=['Hi NextScale, I’d like a quote.',choices.join(' + '),goal,budget&&'Budget or timing — '+budget].filter(Boolean).join('\n\n')
   $('#summary').textContent=msg
   $('#wa').href='https://wa.me/919556436685?text='+encodeURIComponent(msg)
   $('#mail').href='mailto:hello@nextscale.co.in?subject='+encodeURIComponent('Quote request — '+choices[0])+'&body='+encodeURIComponent(msg)
   reveal(true)
  }
  $('#edit').onclick=()=>reveal(false)
 }
 if($('#reply')){
  const scripts=[
   ['Bright Dental','a dental check-up','We’ll check the appointment book and confirm a time.'],
   ['Eastwood Homes','a property viewing','Our agent will confirm the viewing and share directions.'],
   ['Still Studio','a portrait session','The photographer will check studio availability and reply.']
  ]
  const choices=all('.worklist + .tool>div .choices button')
  function set(i,time=''){
   const [name,what,response]=scripts[i]
   choices.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
   $('#scenario').textContent=name+' · Request '+what+'.'
   $('#reply').textContent='I’d like to arrange '+what+'.\n\n'+name+'\n'+(time?time+' requested. '+response:'What time works for you?')
   $('#replies').replaceChildren()
   for(const t of time?['Try again']:['Tuesday morning','Friday evening']){
    const b=document.createElement('button')
    b.textContent=t;b.onclick=()=>set(i,time?'':t)
    $('#replies').append(b)
   }
  }
  choices.forEach((b,i)=>b.onclick=()=>set(i));set(0)
 }
 const tool=$('#toolForm')
 if(!tool)return
 const key=tool.parentElement.dataset.tool,output=$('#result')
 const money=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2})
 let copy=''
 function calculate(){
  const data=new FormData(tool),get=k=>String(data.get(k)||'').trim(),number=k=>Number(get(k))
  let message='',link=''
  switch(key){
   case 'website-cost-calculator':{
    const extra=data.getAll('add').reduce((a,b)=>a+Number(b),0)
    const net=number('scope')+extra
    message='From '+money(net*(get('fast')?1.2:1))+'\n\nWebsite '+money(number('scope'))+'\nOptional work '+money(extra)+(get('fast')?'\nPriority launch '+money(.2*net):'')+'\n\nFinal pricing depends on the design and features.'
    break
   }
   case 'enquiry-calculator':{
    const l=number('leads'),cost=number('spend'),b=number('booked')
    message=b>l?'Confirmed bookings cannot exceed unique enquiries.':'Cost per enquiry · '+(l?money(cost/l):'No enquiries')+'\nCost per booking · '+(b?money(cost/b):'No bookings')+'\nBooking rate · '+(l?(100*b/l).toFixed(1)+'%':'No enquiries')
    break
   }
   case 'whatsapp-link':{
    const p=get('phone').replace(/[ ()+-]/g,'')
    if(!/^[1-9][0-9]{7,14}$/.test(p)){message='Enter a valid business number, including country code.';break}
    link='https://wa.me/'+p+(get('msg')?'?text='+encodeURIComponent(get('msg')):'')
    message=link
    break
   }
   case 'website-blueprint-generator':{
    const [pages,act]=({service:['Services, fees, service area','Request a quote'],clinic:['Treatments, doctors, directions','Request an appointment'],studio:['Portfolio, services, process','Discuss a project'],stay:['Rooms, directions, policies','Check dates']})[get('industry')]
    message=get('offer')+' in '+get('city')+' | '+get('business')+'\n\nPages\nHome, '+pages+', contact\n\nHomepage\nOffer → starting price → examples → common questions → '+act+'\n\nWhatsApp draft\nHi '+get('business')+', I’m interested in '+get('offer')+' in '+get('city')+'. Could you share details?'
    break
   }
   case 'ai-automation-finder':{
    const match={evening:'After-hours reply · Ask for a preferred time and pass it to the team.',faq:'FAQ assistant · Answer approved questions about fees, timing and directions.',follow:'Follow-up reminders · Flag pending requests for staff review.',qualify:'Enquiry form · Collect the service and preferred date before a call.'}
    message=match[get('task')]+'\n\n'+(number('hours')*number('share')/100).toFixed(1)+' hours per week involve repetitive replies. Actual time saved depends on staff review.'
    break
   }
   default:{
    const tips=key==='booking-check'?['Name your service and area above the fold.','Show a starting price or quote route.','Explain when the team replies.','Use one clear booking button.','Carry the selected service into the chat.','Distinguish a request from a confirmed appointment.']:['Add the service and location to the title.','Write a page-specific description.','Test the layout on a narrow phone.','Add clear pricing or a quote route.','Provide verifiable contact details and work samples.','Test each step of the enquiry path.']
    const a=data.getAll('item0'),b=data.getAll('item1')
    const missed=tips.filter((_,i)=>!a.includes(String(i)))
    message='Your site · '+a.length+'/6'+(key==='competitor-analyser'?'\nOther site · '+b.length+'/6':'')+'\n\n'+(missed.length?'Next steps\n'+missed.join('\n'):'All six checks passed.')
   }
  }
  if(!tool.checkValidity() || all('#toolForm [required]').some(n=>!n.value.trim())){message='Complete the required fields to see your result.';link=''}
  copy=message
  output.textContent=message
  if(link){const a=document.createElement('a');a.href=link;a.target='_blank';a.rel='noopener';a.textContent=link;output.replaceChildren(a)}
  $('#copyResult').textContent='Copy result'
 }
 tool.oninput=calculate
 tool.onsubmit=e=>{e.preventDefault();calculate();if(innerWidth<761)go(output.parentElement)}
 $('#copyResult').onclick=async()=>{
  try{await navigator.clipboard.writeText(copy);$('#copyResult').textContent='Copied'}
  catch{const r=document.createRange();r.selectNodeContents(output);getSelection().removeAllRanges();getSelection().addRange(r);$('#copyResult').textContent='Result selected · Copy text'}
 }
 calculate()
})()
