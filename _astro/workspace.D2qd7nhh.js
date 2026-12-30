import{r as s}from"./client.jrUaKSdH.js";import{c as X,r as B,a as P,d as $,m as Q,e as K,f as T,h as ee,w as te,i as ne,j as oe,k as re,b as se,n as ae}from"./feedback.1x_6ew2X.js";import{m as H}from"./text.D5UrERJo.js";import{l as ie,t as D}from"./ui.OofuYQ1Q.js";var A={exports:{}},N={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F;function ce(){if(F)return N;F=1;var e=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function t(o,i,d){var k=null;if(d!==void 0&&(k=""+d),i.key!==void 0&&(k=""+i.key),"key"in i){d={};for(var h in i)h!=="key"&&(d[h]=i[h])}else d=i;return i=d.ref,{$$typeof:e,type:o,key:k,ref:i!==void 0?i:null,props:d}}return N.Fragment=n,N.jsx=t,N.jsxs=t,N}var I;function de(){return I||(I=1,A.exports=ce()),A.exports}var c=de();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=(...e)=>e.filter((n,t,o)=>!!n&&n.trim()!==""&&o.indexOf(n)===t).join(" ").trim();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,t,o)=>o?o.toUpperCase():t.toLowerCase());/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=e=>{const n=le(e);return n.charAt(0).toUpperCase()+n.slice(1)};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var me={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=e=>{for(const n in e)if(n.startsWith("aria-")||n==="role"||n==="title")return!0;return!1};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he=s.forwardRef(({color:e="currentColor",size:n=24,strokeWidth:t=2,absoluteStrokeWidth:o,className:i="",children:d,iconNode:k,...h},y)=>s.createElement("svg",{ref:y,...me,width:n,height:n,stroke:e,strokeWidth:o?Number(t)*24/Number(n):t,className:J("lucide",i),...!d&&!fe(h)&&{"aria-hidden":"true"},...h},[...k.map(([E,x])=>s.createElement(E,x)),...Array.isArray(d)?d:[d]]));/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=(e,n)=>{const t=s.forwardRef(({className:o,...i},d)=>s.createElement(he,{ref:d,iconNode:n,className:J(`lucide-${ue(V(e))}`,`lucide-${e}`,o),...i}));return t.displayName=V(e),t};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Ne=j("arrow-down",pe);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],qe=j("arrow-up",ve);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],xe=j("check",ge);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ae=j("copy",ye);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],Pe=j("maximize-2",ke);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const we=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],$e=j("minimize-2",we);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _e=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],be=j("star",_e);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],He=j("trash-2",je);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Y=j("x",Ee);function G(e){const[n,t]=s.useState(e?.seconds||0);return s.useEffect(()=>{if(t(e?.seconds||0),!e?.seconds)return;const o=setInterval(()=>{t(e.seconds),e.seconds||clearInterval(o)},250);return()=>clearInterval(o)},[e]),n}function ze({error:e,retry:n,label:t="Try again"}){const o=G(e);return c.jsxs("div",{className:"notice problem",role:"alert",children:[e.message," ",e.reference&&c.jsxs("small",{children:["Reference ",e.reference]}),["login_required","session_changed"].includes(e.code)?c.jsx("button",{className:"btn",onClick:ie,children:"Reconnect"}):n&&c.jsx("button",{className:"btn",disabled:!!o,onClick:n,children:o?"Wait "+o+"s":t})]})}function De({title:e,children:n,close:t}){const o=s.useRef(null);return s.useEffect(()=>{const i=o.current;return i.showModal(),()=>i.close()},[]),c.jsxs("dialog",{ref:o,className:"modal","aria-label":e,onCancel:i=>{i.preventDefault(),t()},children:[c.jsx("button",{className:"icon close",onClick:t,"aria-label":"Close",children:c.jsx(Y,{})}),c.jsx("h2",{children:e}),n]})}function Fe(e,n="",t=0){return"/transcript/#"+new URLSearchParams({v:e,lang:n,t:String(Math.floor(t))})}function Ie(){const[e,n]=s.useState(matchMedia("(max-width:850px)").matches);return s.useEffect(()=>{const t=matchMedia("(max-width:850px)"),o=()=>n(t.matches);return t.addEventListener("change",o),()=>t.removeEventListener("change",o)},[]),e}function Ve(e,n){const t=s.useRef(null);return s.useEffect(()=>{if(!n)return;function o(d){t.current?.contains(d.target)||e()}function i(d){d.key==="Escape"&&(e(),t.current?.querySelector("button")?.focus())}return document.addEventListener("pointerdown",o),document.addEventListener("focusin",o),document.addEventListener("keydown",i),()=>{document.removeEventListener("pointerdown",o),document.removeEventListener("focusin",o),document.removeEventListener("keydown",i)}},[n,e]),t}const U=s.createContext({invite:()=>{},cancel:()=>{},dismiss:()=>{},mount:()=>()=>{}}),Z=s.createContext(void 0),z=()=>s.useContext(U),Ce={reader:"transcript",view:"view_open",language:"language_open",share:"share_open",selection:"selection",chat:"chat_copy"};function W(){return!document.hidden&&!document.fullscreenElement&&!window.getSelection()?.toString().trim()&&!document.querySelector(".selectionBar, .lang .popover, #avatar[aria-expanded=true], dialog[open], details.menu[open]")&&!document.activeElement?.matches("input,textarea,[contenteditable=true]")}function We({video:e,language:n,blocked:t,children:o}){const[i,d]=s.useState(!1),[k,h]=s.useState([]),[y,E]=s.useState(),x=s.useRef({signed:!1,repeat:!1,blocked:t,config:void 0,current:void 0,timer:0,request:void 0,generation:0,modalShown:!1,paused:!1}),f=s.useCallback(r=>{const m=x.current;r&&m.current!==r||(++m.generation,clearTimeout(m.timer),m.request?.abort(),m.request=void 0,m.current=void 0,E(void 0))},[]),w=s.useMemo(()=>({cancel:f,mount(r){return r==="reader"||r==="chat"?()=>{}:(h(m=>[...m,r]),()=>h(m=>m.filter(l=>l!==r)))},dismiss({mode:r,trigger:m}){if(r==="contextual"){const l=x.current;l.paused=!0,B(r),d(!1),l.config?.contextual_dismissed!==void 0&&P("rating-prompt/dismiss",{mode:r,revision:l.config.revision}).catch(()=>{})}H("rating_prompt_dismissed",{mode:r,trigger:m}),f()},invite(r,m,l=!1){const a=x.current,p=a.config;if(!p||p.has_feedback||p.mode==="off"||!X(p.mode,r,a.repeat)||r==="share"&&l!==(p.mode==="modal"))return;const v=p.mode;if(v==="modal"&&a.modalShown||v==="contextual"&&(a.paused||p.contextual_dismissed))return;const _=v==="modal"?"modal":r.startsWith("chat_")?"chat":"reader";if(r==="read"&&a.current)return;f();const S=a.generation;a.current=_;const R=async()=>{if(S!==a.generation||document.hidden||!T(a.signed,v))return;if(v==="contextual"){if(_==="chat"){const b=document.querySelector(".work .messages");if(!b?.clientHeight||a.blocked||r==="chat_read"&&(b.scrollHeight-b.clientHeight-b.scrollTop>64||document.querySelector(".work .compose textarea")?.value))return}E({mode:v,trigger:r,place:_}),a.timer=window.setTimeout(()=>f(_),_==="chat"?7e3:3e3);return}if(a.blocked||!W())return;const g=a.request=new AbortController,q=setTimeout(()=>g.abort(),3e3);try{const b=await P("rating-prompt/claim",{mode:v,revision:p.revision,trigger:r},g.signal);if(g.signal.aborted||S!==a.generation||a.blocked||!W()||!T(a.signed,v)||b?.granted!==!0||typeof b.invitation_id!="string"||!/^[a-f0-9-]{36}$/i.test(b.invitation_id))return;a.modalShown=!0,E({mode:v,trigger:r,place:_,id:b.invitation_id})}catch{}finally{clearTimeout(q),a.request===g&&(a.request=void 0)}},u=g=>{if(!g||S!==a.generation)return;const q=v==="modal"?550:r==="chat_read"?2600:r==="read"?1300:0;a.timer=window.setTimeout(R,q)};m?m.then(u,()=>{}):u(!0)}}),[f]);s.useLayoutEffect(()=>{x.current.blocked=t,t&&f()},[t,f]);const L=s.useRef(n);s.useLayoutEffect(()=>{L.current!==n&&(L.current=n,f(),t||w.invite("language"))},[n,t,w,f]),s.useEffect(()=>{if(!e||!$)return;const r=x.current;let m=!1,l;function a(){m=!0,l?.(),r.config=void 0,d(!1),f()}function p(u){if(!m){if(u?.has_feedback){ae();return}(!u||u.mode!==r.config?.mode||u.revision!==r.config?.revision||u.contextual_dismissed!==r.config?.contextual_dismissed)&&f(),r.config=u,d(u?.mode==="contextual"&&!u.contextual_dismissed&&!r.paused&&T(r.signed,"contextual"))}}Q().then(u=>{m||!K||(r.signed=u,!(!T(u,"modal")&&!T(u,"contextual"))&&(r.repeat=ee(e),l=te(p)))}).catch(()=>{});function v(u){if(u.key===ne&&u.newValue){a();return}if(u.key===oe||u.key===re||u.key===null){const g=r.config?.mode;g&&!T(r.signed,g)&&(f(),d(!1))}}function _(u){const g=u.target;!(g instanceof Element)||g.closest(".ratingPrompt")||!r.current||r.current==="modal"&&r.modalShown||f()}const S=new AbortController,{signal:R}=S;for(const u of["ytg:feedback-sent","ytg:expired","ytg:signed","pagehide"])window.addEventListener(u,a,{signal:R});return window.addEventListener("storage",v,{signal:R}),document.addEventListener("click",_,{capture:!0,signal:R}),document.addEventListener("input",_,{signal:R}),document.addEventListener("keydown",u=>{u.key==="Escape"&&r.current!=="modal"&&f()},{signal:R}),()=>{S.abort(),a()}},[e,f]);const C=k.at(-1),M=y?.mode==="modal"?y:i?C?{mode:"contextual",place:C,trigger:Ce[C]}:y||{mode:"contextual",place:"reader",trigger:"transcript"}:void 0;return c.jsx(U.Provider,{value:w,children:c.jsxs(Z.Provider,{value:M,children:[o,M?.mode==="modal"&&c.jsx(Re,{invitation:M})]})})}function Be({place:e}){const n=s.useContext(Z),{mount:t}=z();return s.useLayoutEffect(()=>t(e),[t,e]),n?.place!==e?null:c.jsx(O,{invitation:n})}function Re({invitation:e}){const n=s.useRef(null),{dismiss:t}=z();return s.useLayoutEffect(()=>{const o=n.current;return o.showModal(),()=>o.close()},[]),c.jsx("dialog",{ref:n,className:"ratingDialog","aria-label":"Rate YouTubeTranscriptGen",onCancel:o=>{o.preventDefault(),t(e)},onClick:o=>{o.target===o.currentTarget&&t(e)},children:c.jsx(O,{invitation:e})})}function O({invitation:e}){const{dismiss:n}=z(),{mode:t,trigger:o,place:i}=e,d=o==="copy"||o==="chat_copy",[k,h]=s.useState(0),[y,E]=s.useState(0),[x,f]=s.useState(),w=G(x),L=y>0&&!x,C=s.useRef(!1),M=s.useRef(!1),r=s.useRef(null);s.useLayoutEffect(()=>{const l=r.current;if(t==="modal"&&!M.current&&(M.current=!0,B("modal"),P("rating-prompt/shown",{invitation_id:e.id}).catch(()=>{})),i==="view"){const a=l.parentElement;a.scrollHeight>a.clientHeight&&(a.scrollTop=a.closest("[data-up]")?0:a.scrollHeight-a.clientHeight)}},[i]),s.useEffect(()=>{const l=document.getElementById("toast");t==="contextual"&&d&&l?.textContent==="Copied to clipboard"&&(l.hidden=!0),H("rating_prompt_shown",{mode:t,trigger:o})},[t,i,o]);async function m(l){if(!(C.current||!$||w)){C.current=!0,E(l),f(void 0);try{await $(l);const a="✓ Rating saved · "+l+"/5",p=i==="share"&&document.querySelector("dialog[open] .shareReceipt");p?(p.textContent=a,p.hidden=!1):D(a),H("rating_prompt_saved",{mode:t,trigger:o})}catch(a){C.current=!1,r.current?f(se(a)):D("Couldn’t save rating. Try again in Reviews.")}}}return c.jsxs("div",{ref:r,className:"ratingPrompt rating-"+i,role:"group","aria-label":"Rate YouTubeTranscriptGen",children:[c.jsx("button",{className:"ratingDismiss","aria-label":"Dismiss rating",onClick:()=>n(e),children:c.jsx(Y,{size:17})}),c.jsx("div",{className:"ratingLabel",role:"status",children:x?c.jsxs(c.Fragment,{children:[c.jsx("span",{children:"Couldn’t save"}),c.jsx("button",{disabled:!!w,onClick:()=>m(y),children:w?"Retry in "+w+"s":"Retry"})]}):L?"Saving…":i==="modal"?"How would you rate YouTubeTranscriptGen?":c.jsxs(c.Fragment,{children:[(d||o==="download")&&c.jsxs("span",{className:"ratingResult",children:[c.jsx(xe,{size:14,strokeWidth:2.25}),d?"Copied":"Export ready"]}),c.jsxs("span",{children:["Rate",c.jsx("span",{className:"ratingLong",children:" this tool"})]})]})}),c.jsx("div",{className:"ratingStars",onPointerLeave:()=>h(0),children:[1,2,3,4,5].map(l=>c.jsx("button",{type:"button","aria-label":"Rate "+l+" out of 5",disabled:L||!!w,onFocus:()=>h(l),onBlur:()=>h(0),onPointerEnter:()=>h(l),onClick:()=>m(l),children:c.jsx(be,{"aria-hidden":"true",size:i==="modal"?32:24,strokeWidth:1.65,fill:(L?y:k||y)>=l?"currentColor":"none"})},l))})]})}export{qe as A,xe as C,$e as M,ze as P,Be as R,He as T,Y as X,Pe as a,De as b,j as c,Ae as d,Ve as e,Ne as f,G as g,Ie as h,We as i,c as j,Fe as t,z as u};
