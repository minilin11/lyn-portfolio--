import{r as e}from"./rolldown-runtime-C60lm6uB.js";import{i as t,r as n}from"./framework-D_rUT4EX.js";import{a as r,i,n as a,o,r as s,s as c,t as l}from"./Mesh-CICy7k1m.js";var u=new s,d=new c,f=new c,p=class extends a{constructor(e,{near:t=.1,far:n=100,fov:r=45,aspect:i=1,left:a,right:o,bottom:l,top:u,zoom:d=1}={}){super(),Object.assign(this,{near:t,far:n,fov:r,aspect:i,left:a,right:o,bottom:l,top:u,zoom:d}),this.projectionMatrix=new s,this.viewMatrix=new s,this.projectionViewMatrix=new s,this.worldPosition=new c,this.type=a||o?`orthographic`:`perspective`,this.type===`orthographic`?this.orthographic():this.perspective()}perspective({near:e=this.near,far:t=this.far,fov:n=this.fov,aspect:r=this.aspect}={}){return Object.assign(this,{near:e,far:t,fov:n,aspect:r}),this.projectionMatrix.fromPerspective({fov:Math.PI/180*n,aspect:r,near:e,far:t}),this.type=`perspective`,this}orthographic({near:e=this.near,far:t=this.far,left:n=this.left||-1,right:r=this.right||1,bottom:i=this.bottom||-1,top:a=this.top||1,zoom:o=this.zoom}={}){return Object.assign(this,{near:e,far:t,left:n,right:r,bottom:i,top:a,zoom:o}),n/=o,r/=o,i/=o,a/=o,this.projectionMatrix.fromOrthogonal({left:n,right:r,bottom:i,top:a,near:e,far:t}),this.type=`orthographic`,this}updateMatrixWorld(){return super.updateMatrixWorld(),this.viewMatrix.inverse(this.worldMatrix),this.worldMatrix.getTranslation(this.worldPosition),this.projectionViewMatrix.multiply(this.projectionMatrix,this.viewMatrix),this}updateProjectionMatrix(){return this.type===`perspective`?this.perspective():this.orthographic()}lookAt(e){return super.lookAt(e,!0),this}project(e){return e.applyMatrix4(this.viewMatrix),e.applyMatrix4(this.projectionMatrix),this}unproject(e){return e.applyMatrix4(u.inverse(this.projectionMatrix)),e.applyMatrix4(this.worldMatrix),this}updateFrustum(){this.frustum||=[new c,new c,new c,new c,new c,new c];let e=this.projectionViewMatrix;this.frustum[0].set(e[3]-e[0],e[7]-e[4],e[11]-e[8]).constant=e[15]-e[12],this.frustum[1].set(e[3]+e[0],e[7]+e[4],e[11]+e[8]).constant=e[15]+e[12],this.frustum[2].set(e[3]+e[1],e[7]+e[5],e[11]+e[9]).constant=e[15]+e[13],this.frustum[3].set(e[3]-e[1],e[7]-e[5],e[11]-e[9]).constant=e[15]-e[13],this.frustum[4].set(e[3]-e[2],e[7]-e[6],e[11]-e[10]).constant=e[15]-e[14],this.frustum[5].set(e[3]+e[2],e[7]+e[6],e[11]+e[10]).constant=e[15]+e[14];for(let e=0;e<6;e++){let t=1/this.frustum[e].distance();this.frustum[e].multiply(t),this.frustum[e].constant*=t}}frustumIntersectsMesh(e,t=e.worldMatrix){if(!e.geometry.attributes.position||((!e.geometry.bounds||e.geometry.bounds.radius===1/0)&&e.geometry.computeBoundingSphere(),!e.geometry.bounds))return!0;let n=d;n.copy(e.geometry.bounds.center),n.applyMatrix4(t);let r=e.geometry.bounds.radius*t.getMaxScaleOnAxis();return this.frustumIntersectsSphere(n,r)}frustumIntersectsSphere(e,t){let n=f;for(let r=0;r<6;r++){let i=this.frustum[r];if(n.copy(i).dot(e)+i.constant<-t)return!1}return!0}},m=e(t(),1),h=n(),g=[`#ffffff`,`#ffffff`,`#ffffff`],_=e=>{let t=e.replace(/^#/,``);t.length===3&&(t=t.split(``).map(e=>e+e).join(``));let n=Number.parseInt(t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]},v=`
  attribute vec3 position;
  attribute vec4 random;
  attribute vec3 color;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uSpread;
  uniform float uBaseSize;
  uniform float uSizeRandomness;

  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vRandom = random;
    vColor = color;

    vec3 pos = position * uSpread;
    pos.z *= 10.0;

    vec4 mPos = modelMatrix * vec4(pos, 1.0);
    float t = uTime;
    mPos.x += sin(t * random.z + 6.28 * random.w) * mix(0.1, 1.5, random.x);
    mPos.y += sin(t * random.y + 6.28 * random.x) * mix(0.1, 1.5, random.w);
    mPos.z += sin(t * random.w + 6.28 * random.y) * mix(0.1, 1.5, random.z);

    vec4 mvPos = viewMatrix * mPos;

    if (uSizeRandomness == 0.0) {
      gl_PointSize = uBaseSize;
    } else {
      gl_PointSize = (uBaseSize * (1.0 + uSizeRandomness * (random.x - 0.5))) / length(mvPos.xyz);
    }

    gl_Position = projectionMatrix * mvPos;
  }
`,y=`
  precision highp float;

  uniform float uTime;
  uniform float uAlphaParticles;
  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord.xy;
    float d = length(uv - vec2(0.5));

    if (uAlphaParticles < 0.5) {
      if (d > 0.5) {
        discard;
      }
      gl_FragColor = vec4(vColor + 0.2 * sin(uv.yxx + uTime + vRandom.y * 6.28), 1.0);
    } else {
      float circle = smoothstep(0.5, 0.4, d) * 0.8;
      gl_FragColor = vec4(vColor + 0.2 * sin(uv.yxx + uTime + vRandom.y * 6.28), circle);
    }
  }
`;function b({particleCount:e=200,particleSpread:t=10,speed:n=.1,particleColors:a,moveParticlesOnHover:s=!1,particleHoverFactor:c=1,alphaParticles:u=!1,particleBaseSize:d=100,sizeRandomness:f=1,cameraDistance:b=20,disableRotation:x=!1,pixelRatio:S=1,className:C=``,...w}){let T=(0,m.useRef)(null),E=(0,m.useRef)({x:0,y:0});return(0,m.useEffect)(()=>{let m=T.current;if(!m)return;let h=new i({dpr:S,depth:!1,alpha:!0}),C=h.gl;C.canvas.setAttribute(`aria-hidden`,`true`),m.appendChild(C.canvas),C.clearColor(0,0,0,0);let w=new p(C,{fov:15});w.position.set(0,0,b);let D=()=>{let e=m.clientWidth,t=m.clientHeight;h.setSize(e,t),w.perspective({aspect:C.canvas.width/C.canvas.height})};window.addEventListener(`resize`,D,!1),D();let O=e=>{let t=m.getBoundingClientRect();E.current={x:(e.clientX-t.left)/t.width*2-1,y:-((e.clientY-t.top)/t.height*2-1)}};s&&window.addEventListener(`mousemove`,O,{passive:!0});let k=new Float32Array(e*3),A=new Float32Array(e*4),j=new Float32Array(e*3),M=a&&a.length>0?a:g;for(let t=0;t<e;t+=1){let e=0,n=0,r=0,i=0;do e=Math.random()*2-1,n=Math.random()*2-1,r=Math.random()*2-1,i=e*e+n*n+r*r;while(i>1||i===0);let a=Math.cbrt(Math.random());k.set([e*a,n*a,r*a],t*3),A.set([Math.random(),Math.random(),Math.random(),Math.random()],t*4);let o=_(M[Math.floor(Math.random()*M.length)]);j.set(o,t*3)}let N=new o(C,{position:{size:3,data:k},random:{size:4,data:A},color:{size:3,data:j}}),P=new r(C,{vertex:v,fragment:y,uniforms:{uTime:{value:0},uSpread:{value:t},uBaseSize:{value:d*S},uSizeRandomness:{value:f},uAlphaParticles:{value:+!!u}},transparent:!0,depthTest:!1}),F=new l(C,{mode:C.POINTS,geometry:N,program:P}),I=0,L=!0,R=!1,z=performance.now(),B=0,V=e=>{if(!R)return;let t=e-z;z=e,B+=t*n,P.uniforms.uTime.value=B*.001,s?(F.position.x=-E.current.x*c,F.position.y=-E.current.y*c):(F.position.x=0,F.position.y=0),x||(F.rotation.x=Math.sin(B*2e-4)*.1,F.rotation.y=Math.cos(B*5e-4)*.15,F.rotation.z+=.01*n),h.render({scene:F,camera:w}),I=requestAnimationFrame(V)},H=()=>{R=!1,cancelAnimationFrame(I)},U=()=>{R||!L||document.hidden||(R=!0,z=performance.now(),I=requestAnimationFrame(V))},W=new IntersectionObserver(([e])=>{L=e.isIntersecting,L?U():H()},{threshold:.01}),G=()=>{document.hidden?H():U()};return W.observe(m),document.addEventListener(`visibilitychange`,G),U(),()=>{window.removeEventListener(`resize`,D),s&&window.removeEventListener(`mousemove`,O),H(),W.disconnect(),document.removeEventListener(`visibilitychange`,G),m.contains(C.canvas)&&m.removeChild(C.canvas)}},[e,t,n,a,s,c,u,d,f,b,x,S]),(0,h.jsx)(`div`,{ref:T,className:`particles-container${C?` ${C}`:``}`,"aria-hidden":`true`,...w})}export{b as default};