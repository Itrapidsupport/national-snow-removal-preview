import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{f as t,r as n}from"./react-D8s53DeD.js";import{a as r,i,n as a,o,r as s,t as c}from"./three-BuxHQt3s.js";var l=e(t(),1),u=n(),d=[[.605,.705],[.81,.725]],f=4/3,p=`
  uniform float uTime; uniform float uWind; uniform float uH; uniform vec2 uL0; uniform vec2 uL1; uniform float uAspect;
  attribute float aSeed; attribute float aSize;
  varying float vGlow; varying float vAlpha;
  void main() {
    vec3 p = position;
    float fall = 0.35 + aSeed * 0.55;
    p.y = mod(p.y - uTime * fall + 20.0, 8.0) - 4.0;
    p.x += sin(uTime * (0.6 + aSeed) + aSeed * 40.0) * 0.12 + uWind * (0.6 + p.z * 0.1);
    p.x = mod(p.x + 6.0, 12.0) - 6.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vec2 ndc = gl_Position.xy / gl_Position.w;
    vec2 uv = vec2(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
    vec2 d0 = (uv - uL0) * vec2(uAspect, 1.0); vec2 d1 = (uv - uL1) * vec2(uAspect, 1.0);
    // headlight cones: bright near the lamps, falling off with distance, stronger below/in front
    vGlow = exp(-dot(d0, d0) * 7.0) + exp(-dot(d1, d1) * 7.0);
    vAlpha = (0.3 + 0.7 * smoothstep(-9.0, -3.0, mv.z)) * (1.0 - 0.55 * smoothstep(-3.0, -1.5, mv.z)) * (0.35 + 0.65 * aSeed);
    gl_PointSize = aSize * uH * (1.0 / -mv.z) * 0.004;
  }`,m=`
  varying float vGlow; varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5; float r = dot(c, c);
    if (r > 0.25) discard;
    float soft = smoothstep(0.25, 0.0, r); soft *= soft;
    vec3 col = mix(vec3(0.80, 0.86, 0.92), vec3(1.0, 0.98, 0.93), clamp(vGlow, 0.0, 1.0));
    float a = soft * vAlpha * (0.28 + 1.6 * vGlow);
    gl_FragColor = vec4(col, clamp(a, 0.0, 0.95));
  }`;function h(e,t,n,r){let i=Math.max(t/(f*100),n/100),a=f*100*i,s=100*i,c=(t-a)*r[0],l=(n-s)*r[1];return new o((c+e[0]*a)/t,(l+e[1]*s)/n)}function g({count:e,pos:t,pointer:n}){let{size:c}=s(),f=l.useRef(null),g=l.useMemo(()=>{let t=new r,n=new Float32Array(e*3),a=new Float32Array(e),o=new Float32Array(e);for(let t=0;t<e;t++)n[t*3]=(Math.random()-.5)*12,n[t*3+1]=(Math.random()-.5)*8,n[t*3+2]=-1.5-Math.random()*7,a[t]=Math.random(),o[t]=5+Math.random()*11;return t.setAttribute(`position`,new i(n,3)),t.setAttribute(`aSeed`,new i(a,1)),t.setAttribute(`aSize`,new i(o,1)),t},[e]),_=l.useMemo(()=>({uTime:{value:0},uWind:{value:0},uH:{value:800},uAspect:{value:1},uL0:{value:new o},uL1:{value:new o}}),[]);return a((e,r)=>{let i=f.current?.uniforms;i&&(i.uTime.value+=Math.min(r,.05),i.uWind.value+=((n.current-.5)*.9-i.uWind.value)*.03,i.uH.value=c.height,i.uAspect.value=c.width/c.height,i.uL0.value.copy(h(d[0],c.width,c.height,t)),i.uL1.value.copy(h(d[1],c.width,c.height,t)))}),u.jsx(`points`,{geometry:g,frustumCulled:!1,children:u.jsx(`shaderMaterial`,{ref:f,vertexShader:p,fragmentShader:m,uniforms:_,transparent:!0,depthWrite:!1,blending:2})})}function _({pos:e,lite:t,onReady:n}){let r=l.useRef(.5);return u.jsx(`div`,{className:`absolute inset-0`,onPointerMove:e=>{r.current=e.clientX/window.innerWidth},children:u.jsx(c,{dpr:t?[1,1.25]:[1,1.75],gl:{antialias:!1,alpha:!0,powerPreference:`low-power`},camera:{position:[0,0,0],fov:55,near:.1,far:20},onCreated:()=>requestAnimationFrame(n),"aria-hidden":`true`,children:u.jsx(g,{count:t?900:2200,pos:e,pointer:r})})})}export{_ as default};