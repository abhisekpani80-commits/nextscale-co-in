// A folded paper crane. Coordinates are 3D, with a hinge at each wing root.
// Projection, face ordering and lighting are evaluated on every moving frame.
;(()=>{
 const canvas=document.querySelector('#flight'),g=canvas.getContext('2d')
 const home=document.querySelector('#home')
 const lake=document.querySelector('#contact')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const {sin,cos,max,min,PI}=Math
 const clamp=x=>max(0,min(1,x)),smooth=t=>clamp(t)**2*(3-2*clamp(t))
 let width,height,topHeight,raf,ratio,dx=0,dy=0,px=0,py=0
 function resize(){
  width=document.documentElement.clientWidth;height=innerHeight;topHeight=home.offsetHeight
  ratio=min(devicePixelRatio||1,1.3)
  canvas.width=width*ratio;canvas.height=height*ratio
  g.setTransform(ratio,0,0,ratio,0,0)
 }
 function crane(x,y,size,t,az,bank,alpha){
  const faces=[]
  const flap=.46+.42*sin(t*1.88)
  const nose=[.44,-.02,0],bottom=[.01,.23,0],tail=[-.50,.015,0],crest=[.06,-.28,0]
  for(const side of [-1,1]){
   const a=[.25,.07,side*.16],b=[-.33,.09,side*.12],m=[-.04,-.03,side*.19]
   const tip=[-.37,-1.25*sin(flap),side*(1.14*cos(flap)+.24)]
   const ridge=[-.13,-.52*sin(flap)-.045,side*(.47*cos(flap)+.16)]
   const head=[.79,-.62,side*.022],throat=[.74,-.495,side*.046]
   const back=[-1.06,-.405,0]
   faces.push([a,nose,bottom,1],[b,a,bottom,2],[b,bottom,tail,1],[a,crest,nose,0],[b,crest,a,2],[b,tail,crest,1],
   [b,back,tail,0],[b,back,[-.22,-.07,0],2],[head,nose,a,1],[head,throat,nose,2],
   [head,throat,[.985,-.403,0],1],[b,a,ridge,1],[b,ridge,tip,2],[tip,ridge,a,0],[b,m,a,0])
  }
  function project([X,Y,Z]){
   const u=X*cos(az)-Z*sin(az),z=X*sin(az)+Z*cos(az)
   const v=Y*cos(bank)-z*sin(bank),d=Y*sin(bank)+z*cos(bank)
   const f=5/(5-d)
   return [u*f,v*f,d]
  }
  const list=faces.map(([a,b,c,mat])=>{
   const points=[project(a),project(b),project(c)]
   const [A,B,C]=points
   const ab=B.map((v,i)=>v-A[i]),ac=C.map((v,i)=>v-A[i])
   const nx=ab[1]*ac[2]-ab[2]*ac[1],ny=ab[2]*ac[0]-ab[0]*ac[2],nz=ab[0]*ac[1]-ab[1]*ac[0]
   const shade=(nx*.36-ny*.84+nz*.39)*Math.sign(nz)/(Math.hypot(nx,ny,nz)||1)
   return {points,z:A[2]+B[2]+C[2],shade,mat}
  }).sort((a,b)=>a.z-b.z)
  g.save();g.globalAlpha=alpha;g.translate(x,y);g.rotate(-.055+.065*sin(t*1.24));g.scale(size,size)
  for(const f of list){
   const [a,b,c]=f.points,v=clamp(.66+.36*f.shade-.105*f.mat)
   g.fillStyle='rgb('+Math.floor(165+90*v)+','+Math.floor(94+161*v)+','+Math.floor(52+187*v)+')'
   g.strokeStyle=g.fillStyle;g.lineWidth=.007
   g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(c[0],c[1]);g.closePath();g.fill();g.stroke()
  }
  g.restore()
 }
 // Draw only over the closing lake. The hero uses compositor-driven film layers.
 let visible=false
 function frame(t){
  if(!visible||reduced.matches||document.hidden)return
  const night=lake.getBoundingClientRect().top
  const wide=width>760
  g.clearRect(0,0,width,height)
  const back=smooth(1-night/height)
  crane(width*(.88-.23*back)+10*sin(t*.4),night+lake.clientHeight*(wide?.47:.62)+10*cos(t*.83),min(width*.056,48)*(.34+back*.4),t,-.35+back*3.31,-.42,back*.93)
 }
 const observer=new IntersectionObserver(([item])=>{
  visible=item.isIntersecting
  if(visible&&!reduced.matches)resize()
  canvas.hidden=!visible
 })
 canvas.hidden=true
 observer.observe(lake)
 addEventListener('resize',()=>{if(visible)resize()},{passive:true})
 reduced.addEventListener('change',()=>{if(visible)resize()})
 gsap.ticker.add(frame)
})()
