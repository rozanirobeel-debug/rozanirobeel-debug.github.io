import{$ as e,A as t,B as n,F as r,H as i,J as a,L as o,M as s,N as c,P as l,Q as ee,R as te,S as ne,T as re,U as ie,W as ae,X as u,Y as oe,_ as se,a as ce,at as d,b as le,d as ue,et as de,i as fe,it as pe,k as me,l as he,n as ge,o as _e,ot as ve,r as ye,rt as be,t as xe,tt as Se,u as f,w as Ce,x as we,z as p}from"./quality-DmomWVnw.js";function Te(e){let t=new ve(4,4,{samples:4,generateMipmaps:!0,minFilter:s});t.texture.colorSpace=a;let n=new u({depthTest:!1,depthWrite:!1,uniforms:{tex:{value:t.texture},texel:{value:new pe},time:{value:0},focus:{value:.6}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`
      uniform sampler2D tex; uniform vec2 texel; uniform float time, focus; varying vec2 vUv;
      vec3 soft(vec2 p, float lod){
        vec2 o = texel * exp2(lod) * .6;
        return .25 * (textureLod(tex, p + o, lod).rgb + textureLod(tex, p - o, lod).rgb
          + textureLod(tex, p + vec2(o.x, -o.y), lod).rgb + textureLod(tex, p + vec2(-o.x, o.y), lod).rgb);
      }
      void main(){
        float away = smoothstep(.17, .48, abs(vUv.y - focus));
        vec3 c = mix(texture2D(tex, vUv).rgb, soft(vUv, 1.6), away);
        // only light sources bloom: lamps, windows, lenses, not lit paint
        vec3 glow = max(soft(vUv, 3.) - .5, 0.) * .5 + max(soft(vUv, 4.5) - .38, 0.) * .45 + max(soft(vUv, 6.) - .28, 0.) * .3;
        c += glow * vec3(1., .86, .7);
        vec2 d = (vUv - .5) * vec2(1., .8);
        c *= 1. - .38 * smoothstep(.25, .75, length(d));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
        float g = fract(sin(dot(gl_FragCoord.xy + time, vec2(12.9898, 78.233))) * 43758.5453) - .5;
        gl_FragColor.rgb += g * .028;
      }`}),r=new oe,o=new p(-1,1,1,-1,0,1),c=new l(new i(2,2),n);return c.frustumCulled=!1,r.add(c),{size(e,r){t.setSize(e,r),n.uniforms.texel.value.set(1/e,1/r)},render(i,a,s,c){n.uniforms.time.value=s%10,n.uniforms.focus.value=c,e.setRenderTarget(t),e.render(i,a),e.setRenderTarget(null),e.render(r,o)},dispose(){t.dispose()}}}var m=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};async function h(i,l,pe,p=()=>{}){let h=`/ajay-azqeqc/scene/gl/`,g=new _e({canvas:i,antialias:!0,powerPreference:`high-performance`}),_=xe(g.getContext()),v=Math.min(devicePixelRatio,_.dpr),y=_.post?Te(g):null,b=_.mirror>0,x=new oe;x.fog=new we(`#17244a`,36,130);let S=new n(40,1,.5,400),Ee=0,C=e=>e.then(e=>(p(++Ee/19),e)),De=new Se,Oe=new re().setOptions({premultiplyAlpha:`none`,colorSpaceConversion:`none`}),w=async(e,t=!1)=>{let n=h+e+(_.half&&e!==`env`&&e!==`sky`?`@half`:``),r;if(t)r=await De.loadAsync(n+`.avif`).catch(()=>De.loadAsync(n+`.webp`));else{let e=await Oe.loadAsync(n+`.avif`).catch(()=>Oe.loadAsync(n+`.webp`));r=new de(e),r.needsUpdate=!0}return r.colorSpace=a,r.flipY=t,r.anisotropy=Math.min(g.capabilities.getMaxAnisotropy(),_.half?4:16),r},T=[`ground`,`hero`,`dress`,`near`,`mid`,`far`,`road`],ke=e=>fetch(h+e).then(e=>e.json()),Ae=new ge().setDecoderPath(`/ajay-azqeqc/draco/`),[je,E,Me,D,O,...Ne]=await Promise.all([C(new ye().setDRACOLoader(Ae).loadAsync(h+`street.glb`)),C(ke(`camera.json`)),C(ke(`pivots.json`)),C(w(`env`,!0)),C(w(`sky`,!0)),...T.map(e=>C(w(e+`_off`)))]);D.mapping=O.mapping=303,x.background=O;let Pe=new fe(g).fromEquirectangular(D).texture,Fe=Ne,k=Object.fromEntries(T.map((e,t)=>[e,Fe[t]])),Ie=[],Le=e=>{let t={value:k[e]};return Ie.push([e,t]),t},Re=Promise.all(T.map(e=>w(e))).catch(()=>null),A=!1,j=0,M={car:{value:0},home:{value:0},shop:{value:0},window:{value:0},roof:{value:0},all:{value:0}},ze=`
    uniform float kCar, kHome, kShop, kWindow, kRoof, kAll;
    float spot(vec2 p, vec2 c, float r){ return 1. - smoothstep(r * .5, r, distance(p, c)); }
    float moment(vec2 p){
      float m = kAll;
      m = max(m, kCar * spot(p, vec2(3.2, -6.0), 12.0));
      m = max(m, kHome * spot(p, vec2(-6.0, -9.0), 7.5));
      m = max(m, kShop * spot(p, vec2(5.6, -19.6), 5.0));
      m = max(m, kWindow * spot(p, vec2(-5.6, -21.0), 4.6));
      m = max(m, kRoof * spot(p, vec2(-9.0, -1.5), 6.0));
      return clamp(m, 0., 1.);
    }`,Be={kCar:M.car,kHome:M.home,kShop:M.shop,kWindow:M.window,kRoof:M.roof,kAll:M.all},Ve=`
    varying vec2 vUv; varying vec3 vWorld;
    #include <fog_pars_vertex>
    void main(){
      vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vWorld = w.xyz;
      vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,He=e=>new u({fog:!0,side:2,uniforms:{...be.clone(ce.fog),...Be,lit:Le(e),off:{value:k[e]}},vertexShader:Ve,fragmentShader:`
      uniform sampler2D lit, off; varying vec2 vUv; varying vec3 vWorld;
      #include <fog_pars_fragment>
      ${ze}
      void main(){
        float m = moment(vWorld.xz);
        vec3 c = mix(texture2D(off, vUv).rgb, texture2D(lit, vUv).rgb, m);
        // until its moment the street is mostly dark: bright windows are held down, then come on; at the end all of it glows
        float bright = smoothstep(.1, .42, dot(c, vec3(.3, .6, .1)));
        c *= 1.22 * mix(1., .3, bright * (1. - m)) * (1. + kAll * (.14 + .34 * bright));
        // warm light climbing the fronts from the pavement once the whole street is on
        float street = (1. - smoothstep(7., 16., abs(vWorld.x))) * exp(-max(vWorld.y, 0.) / 7.);
        c *= 1. + kAll * street * vec3(1.1, .62, .22);
        ${e===`hero`?`// the shopfronts behind the car come up warm with it
        c *= 1. + kCar * vec3(.95, .62, .34);`:``}
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),N=new ve(_.mirror||4,(_.mirror||4)*2,{generateMipmaps:!0,minFilter:s});N.texture.colorSpace=a;let P=new n,Ue=new c,We=new u({fog:!0,side:2,uniforms:{...be.clone(ce.fog),...Be,mirrorAmount:{value:+!!_.mirror},lit:Le(`road`),off:{value:k.road},mirror:{value:N.texture},textureMatrix:{value:Ue}},vertexShader:Ve.replace(`varying vec2 vUv;`,`uniform mat4 textureMatrix; varying vec4 vMirror; varying vec2 vUv;`).replace(`vWorld = w.xyz;`,`vWorld = w.xyz; vMirror = textureMatrix * w;`),fragmentShader:`
      uniform sampler2D lit, off, mirror; uniform float mirrorAmount; varying vec2 vUv; varying vec4 vMirror; varying vec3 vWorld;
      #include <fog_pars_fragment>
      ${ze}
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float pool(vec2 p, vec2 c){ vec2 d = p - c; return exp(-dot(d, d) * .16); }
      void main(){
        float m = moment(vWorld.xz);
        vec3 base = mix(texture2D(off, vUv).rgb, texture2D(lit, vUv).rgb, m);
        float wet = smoothstep(.34, .68, n(vWorld.xz * .55) * .7 + n(vWorld.xz * 1.9) * .3);
        wet = max(wet, smoothstep(.55, .2, length((vWorld.xz - vec2(.1, 1.0)) * vec2(.8, .42)) + .5 * n(vWorld.xz * 2.4) - .25));
        float grain = n(vWorld.xz * 38.);
        vec2 p = vMirror.xy / vMirror.w + (vec2(n(vWorld.xz * 9.), grain) - .5) * mix(.022, .004, wet);
        vec3 r = mirrorAmount > 0. ? textureLod(mirror, p, mix(3.4, .6, wet)).rgb : vec3(.02, .025, .05);
        vec3 v = normalize(cameraPosition - vWorld);
        float f = .22 + .78 * pow(1. - clamp(v.y, 0., 1.), 3.);
        vec3 sheen = vec3(.016, .022, .050) * f * mix(.6, 1.6, wet) + vec3(.004, .004, .006);
        float lamps = pool(vWorld.xz, vec2(2.3, 4.5)) + pool(vWorld.xz, vec2(2.3, -26.5)) + pool(vWorld.xz, vec2(2.3, -40.))
          + pool(vWorld.xz, vec2(-2.3, -2.6)) + pool(vWorld.xz, vec2(-2.3, -25.));
        sheen += vec3(1., .55, .22) * lamps * (.016 + .03 * kAll) * mix(.7, 1.4, wet) * (.6 + .8 * grain);
        vec2 q = (vWorld.xz - vec2(2.2, -.8)) * vec2(.95, .45);
        sheen += vec3(1., .9, .72) * exp(-dot(q, q)) * .08 * kCar * (.6 + .8 * grain);
        vec3 c = base * (1.3 + .6 * grain) + sheen + (r * 1.6 + r * r * 3.) * f * mix(.6, 1.8, wet);
        // contact shadow in the car's own frame (nose towards the camera), so it rests on the road
        vec2 cp = vWorld.xz - vec2(1.3, -2.6);
        vec2 local = vec2(dot(cp, vec2(.1736, .9848)), dot(cp, vec2(.9848, -.1736)));
        float body = length(max(abs(local) - vec2(1.75, .66), 0.));
        float tyres = min(length((vec2(abs(local.x - .02), abs(local.y)) - vec2(1.34, .8)) * vec2(1.6, 2.2)), 1.);
        c *= (1. - .72 * exp(-body * body * 7.)) * mix(.35, 1., smoothstep(.15, .9, tyres));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),F=e=>new te({envMap:Pe,...e}),Ge=new o({color:`#b81404`,emissive:`#140100`,metalness:.5,roughness:.3,clearcoat:1,clearcoatRoughness:.03,envMap:Pe,envMapIntensity:1.8}),Ke=new r({color:`#5a554a`}),qe=new r({color:`#8a1a0c`}),Je={paint:Ge,glass:F({color:`#0a1022`,metalness:.7,roughness:.05,envMapIntensity:1.3}),trim:F({color:`#0a0b10`,roughness:.4}),rim:F({color:`#c9cdd6`,metalness:1,roughness:.2,envMapIntensity:2.5}),tyre:F({color:`#0c0c0f`,roughness:.8}),darkmetal:F({color:`#1a1e2c`,metalness:.8,roughness:.35}),line:F({color:`#b9bfd0`,roughness:.5}),head:Ke,tail:qe},Ye={steel:F({color:`#8b93a8`,metalness:.8,roughness:.35,envMapIntensity:1.4}),accent:F({color:`#e8492f`,roughness:.5}),trunk:F({color:`#4a3226`,roughness:.9,emissive:`#140a05`}),leaf:F({color:`#3d7a62`,roughness:.7,emissive:`#0d2219`,side:2}),leaf2:F({color:`#5c9672`,roughness:.7,emissive:`#14301f`,side:2})},Xe=e=>{let t=new ne;return t.position.fromArray(Me[e]),x.add(t),t.updateMatrixWorld(!0),t},Ze=Xe(`shutter`),Qe=Xe(`tree`);je.scene.updateMatrixWorld(!0);let $e=[];je.scene.traverse(e=>{e.isMesh&&$e.push(e)});let I;for(let e of $e){let t=e;for(;t.parent&&!/^(car_|shutter_|tree_|ground|hero|dress|near|mid|far|road)/.test(t.name);)t=t.parent;let n=e.material.name.replace(/\.\d+$/,``);if(t.name.startsWith(`car_`))e.material=Je[n]??Ge,x.attach(e);else if(t.name.startsWith(`shutter_`)||t.name.startsWith(`tree_`)){let r=t.name.startsWith(`tree_`)?Qe:Ze;e.material=Ye[n]??Ye.steel,r.attach(e)}else n===`road`?(e.material=We,I=e,x.attach(e)):(e.material=He(T.find(e=>n.startsWith(e))??`near`),x.attach(e))}x.add(new Ce(`#6f86c8`,`#1a1410`,.4));let et=new se(`#dfe6ff`,.35);et.position.set(-3,5,6),x.add(et);let tt=new se(`#ffb27a`,.9);tt.position.set(7,2.5,-2),x.add(tt);let L=document.createElement(`canvas`);L.width=L.height=64;let nt=L.getContext(`2d`),R=nt.createRadialGradient(32,32,0,32,32,32);R.addColorStop(0,`rgba(255,255,255,1)`),R.addColorStop(.18,`rgba(255,255,255,.5)`),R.addColorStop(1,`rgba(255,255,255,0)`),nt.fillStyle=R,nt.fillRect(0,0,64,64);let rt=new ue(L),z=(t,n,r,i,a)=>{let o=new ee(new e({map:rt,color:a,blending:2,depthWrite:!1,transparent:!0}));return o.position.set(t,r,-n),o.scale.setScalar(i),x.add(o),o.material},it=[-4.5,26.5,40].map(e=>z(2.6,e,4.36,1.9,`#ffbe7a`)).concat([25,45].map(e=>z(-2.6,e,4.36,1.9,`#ffbe7a`))),at=[-1,1].map(e=>z(1.65+e*.49,.44+e*.085,.67,.42,`#93826a`));it.push(z(3.45,8.1,3.5,1.5,`#ffbe7a`));let B=[];for(let e=4;e>=-52;e-=7)for(let t=0;t<=18;t++){let n=t/18;B.push(-4.9+9.8*n,5.7-Math.sin(Math.PI*n)*.8,e+(n-.5)*1.4)}let ot=new f;ot.setAttribute(`position`,new le(B,3));let st=new ae({map:rt,color:`#ffc478`,size:.85,transparent:!0,depthWrite:!1,blending:2,opacity:0,fog:!1}),V=new ie(ot,st);V.visible=!1,x.add(V);let ct=[];for(let e=0;e<B.length/3-1;e++)e%19!=18&&ct.push(...B.slice(e*3,e*3+6));let lt=new f;lt.setAttribute(`position`,new le(ct,3));let ut=new me({color:`#6a5a48`,transparent:!0,depthWrite:!1,opacity:0,fog:!1});V.add(new t(lt,ut));let dt=_.rain,ft=new Float32Array(dt*6);for(let e=0;e<dt;e++){let t=-7+Math.random()*12,n=Math.random()*11,r=-26+Math.random()*16,i=.18+Math.random()*.22;ft.set([t,n,r,t+.03,n+i,r],e*6)}let pt=new f;pt.setAttribute(`position`,new he(ft,3));let H=new u({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},amount:{value:0}},vertexShader:`uniform float time; void main(){ vec3 p = position; float o = fract(sin(floor(p.x * 37.) + p.z * 7.) * 43.); p.y = mod(p.y - time * (7. + 3. * o), 11.); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`uniform float amount; void main(){ gl_FragColor = vec4(.62, .72, 1., .34 * amount); }`}),U=new t(pt,H);U.frustumCulled=!1,x.add(U);let W=1,G=1,mt=0,ht=0,K=matchMedia(`(prefers-reduced-motion: reduce)`).matches,gt=new d,_t=new d,q=new d,vt=e=>{let t=Math.max(0,Math.min(E.length-2,Math.floor(e))),n=Math.min(1,Math.max(0,e-t)),r=E[t],i=E[t+1];S.position.copy(gt.fromArray(r.p)).lerp(_t.fromArray(i.p),n),q.copy(gt.fromArray(r.t)).lerp(_t.fromArray(i.t),n);let a=Math.sin(Math.PI*n),o=t===E.length-2;o||(S.position.sub(q).multiplyScalar(1+.55*a).add(q),S.position.y+=1.6*a,q.y+=4*a),S.position.x+=mt*.5,S.position.y+=ht*.3,S.lookAt(q);let s=W/G>1;S.fov=(r.fov+(i.fov-r.fov)*n+(o?0:9*a))*(s?.86:1),S.aspect=W/G;let c=(r.shift+(i.shift-r.shift)*n)*(o?1:1-.7*a);S.setViewOffset(W,G,s?-W*.14:0,s?0:-c*G,W,G),S.updateProjectionMatrix(),S.updateMatrixWorld(),M.car.value=m(.4,.95,e),M.home.value=m(1.45,1.95,e),M.shop.value=m(2.5,2.98,e),M.window.value=m(3.45,3.95,e),M.roof.value=m(4.45,4.95,e),M.all.value=m(5.25,6,e),Object.values(M).forEach(e=>e.value*=j);let l=M.car.value;Ke.color.setRGB(.1+.9*l,.09+.87*l,.07+.77*l),at.forEach(e=>e.opacity=.8*l),it.forEach(e=>e.opacity=.3+.65*M.all.value),st.opacity=ut.opacity=M.all.value,V.visible=M.all.value>0,Ze.scale.y=1-.92*m(2.55,3,e),Qe.scale.setScalar(.22+.78*m(4.35,5.05,e)),H.uniforms.amount.value=.07*Math.max(0,1-Math.abs(e-4)*1.5)},yt=()=>{P.copy(S),P.position.y=-S.position.y,P.up.set(0,-1,0);let e=S.getWorldDirection(gt);e.y=-e.y,P.lookAt(_t.copy(P.position).add(e)),P.updateMatrixWorld(),Ue.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(P.projectionMatrix).multiply(P.matrixWorldInverse),I.visible=U.visible=!1,g.setRenderTarget(N),g.render(x,P),g.setRenderTarget(null),I.visible=!0,U.visible=H.uniforms.amount.value>0},J=K?Math.round(l()):l(),Y=0,bt=0,X=0,Z=!0,xt=()=>{W=i.clientWidth,G=i.clientHeight,g.setPixelRatio(v),g.setSize(W,G,!1),y?.size(Math.round(W*v),Math.round(G*v)),Z=!0};g.info.autoReset=!1;let St=e=>{g.info.reset(),vt(J),H.uniforms.time.value=e/1e3,b&&yt(),y?y.render(x,S,e/1e3,W/G>1?.48:.62):g.render(x,S)},Ct=()=>{y?(y.dispose(),y=null):v>1.25?v=Math.max(1.25,v-.25):b&&(b=!1,We.uniforms.mirrorAmount.value=0),xt()},wt=!1,Tt=e=>{if(bt=0,!wt)return;if(!pe()){Y=0;return}let t=e-(Y||e-16),n=Math.min(.05,t/1e3);Y=e;let r=K?Math.round(l()):l(),i=Math.abs(r-J)>.001;J=K||!i?r:J+(r-J)*(1-Math.exp(-n*11));let a=!K&&H.uniforms.amount.value>0;A&&j<1&&(j=K?1:Math.min(1,j+n*2.5),Z=!0),(i||a||Z)&&(St(e),Z=!1,X=(i||a)&&t>22?X+1:Math.max(0,X-1),X>10&&(X=0,Ct())),i||a||A&&j<1?Q():Y=0};function Q(){bt||=requestAnimationFrame(Tt)}addEventListener(`scroll`,Q,{passive:!0}),addEventListener(`resize`,()=>{xt(),Q()},{passive:!0}),addEventListener(`popstate`,()=>setTimeout(()=>{Z=!0,Q()},450)),document.addEventListener(`visibilitychange`,()=>{Z=!0,Q()}),addEventListener(`pointermove`,e=>{K||e.pointerType!==`mouse`||(mt=e.clientX/innerWidth-.5,ht=e.clientY/innerHeight-.5,Z=!0,Q())},{passive:!0}),i.addEventListener(`webglcontextrestored`,()=>{Z=!0,Q()}),xt();let $=()=>new Promise(e=>{requestAnimationFrame(()=>e()),setTimeout(e,120)});await g.compileAsync(x,S);for(let e of[...Fe,D,O])g.initTexture(e);for(let e=0;e<=6;e++)J=e,St(performance.now()),p(++Ee/19),await $();J=l(),St(performance.now()),wt=!0,Q(),i.classList.add(`on`),Re.then(async e=>{if(e){for(let t of e){for(let e=0;e<90&&Math.abs(l()-J)>.01;e++)await $();g.initTexture(t),await $()}Ie.forEach(([t,n])=>n.value=e[T.indexOf(t)]),A=!0,Z=!0,Q()}}),window.__gl={info:()=>({tier:_.tier,dpr:v,lens:!!y,mirror:b,tris:g.info.render.triangles,gpu:String(g.getContext().getParameter(g.getContext().getExtension(`WEBGL_debug_renderer_info`)?.UNMASKED_RENDERER_WEBGL??g.getContext().RENDERER))})}}export{h as street};