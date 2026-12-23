import{r as e}from"./rolldown-runtime-C60lm6uB.js";import{i as t,r as n}from"./framework-D_rUT4EX.js";import{a as r,i,t as a}from"./Mesh-CICy7k1m.js";import{n as o,t as s}from"./Triangle-DoPsSSNw.js";var c=e(t(),1),l=n(),u=20,d=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,f=`#version 300 es
precision highp float;

uniform vec2 uCenter;
uniform vec2 uHalfSize;
uniform float uRadius;
uniform float uAngle;
uniform float uPx;
uniform vec3 uLineColor;
uniform vec3 uBaseColor;
uniform float uIntensity;
uniform float uShineSize;
uniform float uShineFade;
uniform float uThickness;
uniform float uBaseWidth;

out vec4 fragColor;

float sdRoundedRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float gaussianLine(float d, float sigma) {
  float x = d / (sigma + 1e-6);
  float k = mix(1.0, 1.6, smoothstep(0.0, 1.5, x));
  return exp(-k * x * x);
}

void main() {
  vec2 p = gl_FragCoord.xy - uCenter;
  float d = sdRoundedRect(p, uHalfSize, uRadius);
  vec2 lightDirection = vec2(cos(uAngle), sin(uAngle));
  float base = (1.0 - smoothstep(0.0, uBaseWidth, abs(d))) * 0.45;
  vec2 normal = normalize(p / (uHalfSize * uHalfSize) + 1e-6);
  float phi = acos(clamp(abs(dot(normal, lightDirection)), 0.0, 1.0));
  float rim = 1.0 - smoothstep(uShineSize - uShineFade, uShineSize + uShineFade + 1e-4, phi);
  float line = gaussianLine(d, uThickness);
  float edgeClamp = 1.0 - smoothstep(0.5 * uPx, 3.0 * uPx, abs(d));
  float highlight = line * rim * edgeClamp * uIntensity;
  vec3 color = uBaseColor * base + uLineColor * highlight;
  float alpha = clamp(base + highlight, 0.0, 1.0);
  fragColor = vec4(color, alpha);
}
`;function p({children:e,href:t,size:n=`lg`,radius:p=18,tint:m=`#ffffff`,tintOpacity:h=0,blur:g=0,textColor:_=`#f5f5f5`,lineColor:v=`#ffffff`,baseColor:y=`#525252`,intensity:b=1,shineSize:x=10,shineFade:S=40,thickness:C=1,speed:w=.35,followMouse:T=!0,proximity:E=250,autoAnimate:D=!1,disabled:O=!1,className:k=``}){let A=(0,c.useRef)(null),j=(0,c.useRef)(null),M=(0,c.useRef)({radius:p,lineColor:v,baseColor:y,intensity:b,shineSize:x,shineFade:S,thickness:C,speed:w,followMouse:T,proximity:E,autoAnimate:D});M.current={radius:p,lineColor:v,baseColor:y,intensity:b,shineSize:x,shineFade:S,thickness:C,speed:w,followMouse:T,proximity:E,autoAnimate:D},(0,c.useEffect)(()=>{let e=A.current,t=j.current;if(!e||!t)return;let n=window.devicePixelRatio||1,c=new i({alpha:!0,premultipliedAlpha:!0,antialias:!0,dpr:n}),l=c.gl;l.clearColor(0,0,0,0),l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA);let p=new s(l);p.attributes.uv&&delete p.attributes.uv;let m=new r(l,{vertex:d,fragment:f,uniforms:{uCenter:{value:[0,0]},uHalfSize:{value:[1,1]},uRadius:{value:0},uAngle:{value:2.4},uPx:{value:n},uLineColor:{value:[1,1,1]},uBaseColor:{value:[.32,.32,.32]},uIntensity:{value:1},uShineSize:{value:.17},uShineFade:{value:.7},uThickness:{value:1},uBaseWidth:{value:n}}}),h=new a(l,{geometry:p,program:m});t.appendChild(l.canvas);let g={width:1,height:1},_=()=>{let t=e.getBoundingClientRect();g.width=t.width,g.height=t.height,c.setSize(t.width+u*2,t.height+u*2),m.uniforms.uCenter.value=[(u+t.width/2)*n,(u+t.height/2)*n],m.uniforms.uHalfSize.value=[t.width/2*n,t.height/2*n]},v=new ResizeObserver(_);v.observe(e),_();let y=null,b=0,x=t=>{let n=e.getBoundingClientRect(),r=n.left+n.width/2,i=n.top+n.height/2,a=Math.max(n.left-t.clientX,0,t.clientX-n.right),o=Math.max(n.top-t.clientY,0,t.clientY-n.bottom),s=Math.hypot(a,o);if(s===0){let e=(t.clientX-r)/(n.width/2),a=(i-t.clientY)/(n.height/2);y=Math.atan2(2/n.height,-2/n.width)+e*.3+a*.15}else y=Math.atan2(i-t.clientY,t.clientX-r);let c=Math.max(0,1-s/Math.max(M.current.proximity,1));b=c*c*(3-2*c)};window.addEventListener(`pointermove`,x);let S=2.4,C=2.4,w=0,T=performance.now(),E=0,D=!0,O=!1,k=new o,N=new o,P=e=>{if(!O)return;let t=Math.min((e-T)/1e3,.05);T=e;let r=M.current;C+=r.speed*t;let i=((r.followMouse&&y!==null&&(!r.autoAnimate||b>0)&&y!==null?y:C)-S+Math.PI*3)%(Math.PI*2)-Math.PI;S+=i*(1-Math.exp(-t*7));let a=r.autoAnimate?1:b;w+=(a-w)*(1-Math.exp(-t*8)),k.set(r.lineColor),N.set(r.baseColor),m.uniforms.uAngle.value=S,m.uniforms.uRadius.value=Math.min(r.radius,Math.min(g.width,g.height)/2)*n,m.uniforms.uLineColor.value=[k.r,k.g,k.b],m.uniforms.uBaseColor.value=[N.r,N.g,N.b],m.uniforms.uIntensity.value=r.intensity*w,m.uniforms.uShineSize.value=r.shineSize*Math.PI/180,m.uniforms.uShineFade.value=r.shineFade*Math.PI/180,m.uniforms.uThickness.value=r.thickness*n,c.render({scene:h}),E=requestAnimationFrame(P)},F=()=>{O=!1,cancelAnimationFrame(E)},I=()=>{O||!D||document.hidden||(O=!0,T=performance.now(),E=requestAnimationFrame(P))},L=new IntersectionObserver(([e])=>{D=e.isIntersecting,D?I():F()},{threshold:.01}),R=()=>{document.hidden?F():I()};return L.observe(e),document.addEventListener(`visibilitychange`,R),I(),()=>{F(),L.disconnect(),document.removeEventListener(`visibilitychange`,R),v.disconnect(),window.removeEventListener(`pointermove`,x),l.canvas.parentNode===t&&t.removeChild(l.canvas),l.getExtension(`WEBGL_lose_context`)?.loseContext()}},[]);let N={"--sb-radius":`${p}px`,"--sb-tint":m,"--sb-tint-opacity":h,"--sb-blur":`${g}px`,"--sb-text-color":_},P=`specular-button specular-button--${n}${k?` ${k}`:``}`,F=(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`span`,{ref:j,className:`specular-button__fx`,"aria-hidden":`true`}),(0,l.jsx)(`span`,{className:`specular-button__label`,children:e})]});return t?(0,l.jsx)(`a`,{ref:A,href:O?void 0:t,className:P,style:N,"aria-disabled":O||void 0,children:F}):(0,l.jsx)(`button`,{ref:A,type:`button`,disabled:O,className:P,style:N,children:F})}export{p as default};