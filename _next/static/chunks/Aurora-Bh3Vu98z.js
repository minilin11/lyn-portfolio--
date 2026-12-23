import{r as e}from"./rolldown-runtime-C60lm6uB.js";import{i as t,r as n}from"./framework-D_rUT4EX.js";import{a as r,i,t as a}from"./Mesh-CICy7k1m.js";import{n as o,t as s}from"./Triangle-DoPsSSNw.js";var c=e(t(),1),l=n(),u=`#version 300 es
in vec2 position;

void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`,d=`#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = x0.x > x0.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);

  vec3 p = permute(
    permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0)
  );
  vec3 m = max(
    0.5 - vec3(
      dot(x0, x0),
      dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)
    ),
    0.0
  );
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);

  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

struct ColorStop {
  vec3 color;
  float position;
};

#define COLOR_RAMP(colors, factor, finalColor) {   int index = 0;   for (int i = 0; i < 2; i++) {     ColorStop currentColor = colors[i];     bool isInBetween = currentColor.position <= factor;     index = int(mix(float(index), float(i), float(isInBetween)));   }   ColorStop currentColor = colors[index];   ColorStop nextColor = colors[index + 1];   float range = nextColor.position - currentColor.position;   float lerpFactor = (factor - currentColor.position) / range;   finalColor = mix(currentColor.color, nextColor.color, lerpFactor); }

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  ColorStop colors[3];
  colors[0] = ColorStop(uColorStops[0], 0.0);
  colors[1] = ColorStop(uColorStops[1], 0.5);
  colors[2] = ColorStop(uColorStops[2], 1.0);

  vec3 rampColor;
  COLOR_RAMP(colors, uv.x, rampColor);

  float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  height = exp(height);
  height = uv.y * 2.0 - height + 0.2;
  float intensity = 0.6 * height;
  float midpoint = 0.2;
  float auroraAlpha = smoothstep(midpoint - uBlend * 0.5, midpoint + uBlend * 0.5, intensity);
  vec3 auroraColor = intensity * rampColor;
  fragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
}`,f=[`#000000`,`#68020a`,`#000000`];function p({colorStops:e=f,amplitude:t=1,blend:n=1,speed:p=1}){let m=(0,c.useRef)(null),h=(0,c.useRef)({colorStops:e,amplitude:t,blend:n,speed:p});return h.current={colorStops:e,amplitude:t,blend:n,speed:p},(0,c.useEffect)(()=>{let c=m.current;if(!c)return;let l=new i({alpha:!0,premultipliedAlpha:!0,antialias:!0}),f=l.gl;f.clearColor(0,0,0,0),f.enable(f.BLEND),f.blendFunc(f.ONE,f.ONE_MINUS_SRC_ALPHA),f.canvas.style.backgroundColor=`transparent`,f.canvas.setAttribute(`aria-hidden`,`true`);let p=new s(f);p.attributes.uv&&delete p.attributes.uv;let g=e=>e.map(e=>{let t=new o(e);return[t.r,t.g,t.b]}),_=new r(f,{vertex:u,fragment:d,uniforms:{uTime:{value:0},uAmplitude:{value:t},uColorStops:{value:g(e)},uResolution:{value:[c.offsetWidth,c.offsetHeight]},uBlend:{value:n}}}),v=new a(f,{geometry:p,program:_});c.appendChild(f.canvas);let y=()=>{let e=c.offsetWidth||1,t=c.offsetHeight||1;l.setSize(e,t),_.uniforms.uResolution.value=[e,t]},b=new ResizeObserver(y);b.observe(c),y();let x=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,S=0,C=!0,w=!1,T=e=>{if(!w)return;let t=h.current;_.uniforms.uTime.value=(x?800:e)*t.speed*.001,_.uniforms.uAmplitude.value=t.amplitude,_.uniforms.uBlend.value=t.blend,_.uniforms.uColorStops.value=g(t.colorStops),l.render({scene:v}),x?w=!1:S=requestAnimationFrame(T)},E=()=>{w=!1,cancelAnimationFrame(S)},D=()=>{w||!C||document.hidden||(w=!0,S=requestAnimationFrame(T))},O=new IntersectionObserver(([e])=>{C=e.isIntersecting,C?D():E()},{threshold:.01}),k=()=>{document.hidden?E():D()};return O.observe(c),document.addEventListener(`visibilitychange`,k),D(),()=>{E(),O.disconnect(),document.removeEventListener(`visibilitychange`,k),b.disconnect(),f.canvas.parentNode===c&&c.removeChild(f.canvas),f.getExtension(`WEBGL_lose_context`)?.loseContext()}},[]),(0,l.jsx)(`div`,{ref:m,className:`aurora-container`})}export{p as default};