// A circular mesh sweeps along a closed curve. Lighting follows the surface
// normal, including the narrow grooves machined into each loop.
const vertex = `
precision highp float;
uniform vec3 blend;
uniform vec3 rotation;
uniform float phase;
uniform float opening;
in vec2 param;
out vec3 N;
out vec3 P;
out float ridge;
mat2 rot(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 curve(float a) {
  float r = 1.10 + .42*cos(3.*a);
  vec3 trefoil = vec3(r*cos(2.*a),r*sin(2.*a),.64*sin(3.*a));
  vec3 orbit = vec3(1.26*cos(a),1.26*sin(a),.29*cos(2.*a));
  vec3 coil = vec3(1.29*cos(a),.72*sin(2.*a),.68*sin(a));
  return trefoil*blend.x + orbit*blend.y + coil*blend.z;
}
vec3 surface(float a, float b) {
  vec3 c = curve(a);
  vec3 tangent = normalize(curve(a+.002)-curve(a-.002));
  vec3 u = normalize(cross(tangent,vec3(0.,0.,1.)));
  vec3 v = cross(u,tangent);
  float twist = a*2.+phase;
  float width = dot(blend,vec3(.398,.555,.44))*(1.+opening*.09);
  float h = 1.+.15*cos(3.*b+twist)+.045*sin(5.*a+phase);
  return c + width*h*(u*cos(b)+v*sin(b));
}
vec3 orient(vec3 pos){
  pos.yz=rot(rotation.x)*pos.yz;
  pos.xz=rot(rotation.y)*pos.xz;
  pos.xy=rot(rotation.z)*pos.xy;
  return pos;
}
void main(){
  float a=param.x,b=param.y;
  vec3 p=surface(a,b);
  vec3 du=surface(a+.002,b)-surface(a-.002,b);
  vec3 dv=surface(a,b+.002)-surface(a,b-.002);
  N=orient(normalize(cross(dv,du)));
  P=orient(p);
  ridge=b*36.+a*16.+phase*3.;
  gl_Position=vec4(P.xy/2.08,-P.z*.3,1.);
}`;
const fragment = `
precision highp float;
in vec3 N;
in vec3 P;
in float ridge;
out vec4 color;
float band(float x, float mid, float width, float falloff){
  return 1.-smoothstep(width,width+falloff,abs(x-mid));
}
void main(){
  vec3 n = normalize(N);
  if(n.z<0.) n=-n;
  float lines=1.-smoothstep(1.,3.,fwidth(ridge));
  float flute=cos(ridge);
  vec3 tangent=normalize(cross(n,normalize(vec3(.38,.71,.48))));
  n=normalize(n+.013*tangent*sin(ridge)*lines);
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  float h=r.y+.33*r.x-.14*r.z+.07*P.x;
  vec3 navy=vec3(.012,.036,.105);
  vec3 cobalt=vec3(.035,.19,.94);
  vec3 silver=vec3(.77,.82,.91);
  vec3 light=vec3(.99,1.,1.);
  vec3 c=mix(navy,silver,smoothstep(-.33,.84,h));
  c=mix(c,light,band(h,.55,.055,.33));
  c=mix(c,navy,band(h,.96,.09,.2)*.96);
  c=mix(c,cobalt,band(h,-.46,.12,.29));
  c=mix(c,silver,band(h,-.78,.06,.12));
  c+=vec3(.55,.58,.68)*band(h,-.12,.009,.055);
  c=mix(c,light,.85*band(dot(r,vec3(.84,.3,.45)),.83,.018,.106));
  c=mix(c,navy,.88*band(r.x-.25*r.z,-.7,.035,.145));
  c=mix(c,cobalt,.77*band(r.z+.58*r.x,.8,.045,.17));
  c+=.37*band(r.x+.2*r.z,.91,.01,.046);
  c*=.78+.22*smoothstep(-.92,.48,P.z);
  c+=lines*(.043*flute+.031*cos(2.*ridge));
  c = mix(c,vec3(.73,.81,1.),pow(1.-abs(n.z),3.)*.8);
  color=vec4(c,1.);
}`;

export function metal(canvas:HTMLCanvasElement) {
  const gl=canvas.getContext("webgl2",{alpha:true,antialias:true,powerPreference:"low-power"});
  if(!gl) return null;
  const program=gl.createProgram()!;
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
    const shader=gl.createShader(type)!;
    gl.shaderSource(shader,"#version 300 es\n"+source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
      console.error(gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      gl.deleteProgram(program);
      return null;
    }
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const slices=260,sides=80, stride=sides+1;
  const uv=[],indices=[];
  for(let i=0;i<=slices;i++) for(let j=0;j<=sides;j++){
    uv.push(i*2*Math.PI/slices,j*2*Math.PI/sides);
    const k=i*stride+j;
    if(i<slices && j<sides) indices.push(k,k+stride,k+1,k+1,k+stride,k+stride+1);
  }
  const positions=gl.createBuffer(),faces=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,positions);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(uv),gl.STATIC_DRAW);
  const attr=gl.getAttribLocation(program,"param");
  gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
  gl.enableVertexAttribArray(attr);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,faces);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  const [weights,angles,time,open]=["blend","rotation","phase","opening"].map(key=>gl.getUniformLocation(program,key));
  return {
    draw(mix:number[],x:number,y:number,z:number,t:number,scroll:number){
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform3fv(weights,mix);
      gl.uniform3f(angles,x,y,z);
      gl.uniform1f(time,t);
      gl.uniform1f(open,scroll);
      gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
    },
    dispose(){
      gl.deleteBuffer(positions);
      gl.deleteBuffer(faces);
      gl.deleteProgram(program);
    }
  };
}

