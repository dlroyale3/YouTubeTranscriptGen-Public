import{r as a}from"./client.jrUaKSdH.js";import{c as M,d as X,r as z,a as D,e as q,m as Q,f as K,h as ee,w as te,i as ne,j as se,k as oe,b as ae,n as re}from"./feedback.BL9QcDvA.js";import{m as V}from"./text.D5UrERJo.js";import{l as ie,t as F}from"./ui.OofuYQ1Q.js";var $={exports:{}},P={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I;function ce(){if(I)return P;I=1;var e=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function n(s,i,d){var x=null;if(d!==void 0&&(x=""+d),i.key!==void 0&&(x=""+i.key),"key"in i){d={};for(var u in i)u!=="key"&&(d[u]=i[u])}else d=i;return i=d.ref,{$$typeof:e,type:s,key:x,ref:i!==void 0?i:null,props:d}}return P.Fragment=o,P.jsx=n,P.jsxs=n,P}var W;function de(){return W||(W=1,$.exports=ce()),$.exports}var c=de();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=(...e)=>e.filter((o,n,s)=>!!o&&o.trim()!==""&&s.indexOf(o)===n).join(" ").trim();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(o,n,s)=>s?s.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=e=>{const o=ue(e);return o.charAt(0).toUpperCase()+o.slice(1)};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var me={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=e=>{for(const o in e)if(o.startsWith("aria-")||o==="role"||o==="title")return!0;return!1};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he=a.forwardRef(({color:e="currentColor",size:o=24,strokeWidth:n=2,absoluteStrokeWidth:s,className:i="",children:d,iconNode:x,...u},k)=>a.createElement("svg",{ref:k,...me,width:o,height:o,stroke:e,strokeWidth:s?Number(n)*24/Number(o):n,className:J("lucide",i),...!d&&!fe(u)&&{"aria-hidden":"true"},...u},[...x.map(([L,C])=>a.createElement(L,C)),...Array.isArray(d)?d:[d]]));/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=(e,o)=>{const n=a.forwardRef(({className:s,...i},d)=>a.createElement(he,{ref:d,iconNode:o,className:J(`lucide-${le(B(e))}`,`lucide-${e}`,s),...i}));return n.displayName=B(e),n};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Ne=y("arrow-down",pe);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Pe=y("arrow-up",ve);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],xe=y("check",ge);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ae=y("copy",ye);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],$e=y("maximize-2",ke);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const we=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],qe=y("minimize-2",we);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _e=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Ce=y("star",_e);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Ve=y("trash-2",je);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Y=y("x",be);function G(e){const[o,n]=a.useState(e?.seconds||0);return a.useEffect(()=>{if(n(e?.seconds||0),!e?.seconds)return;const s=setInterval(()=>{n(e.seconds),e.seconds||clearInterval(s)},250);return()=>clearInterval(s)},[e]),o}function He({error:e,retry:o,label:n="Try again"}){const s=G(e);return c.jsxs("div",{className:"notice problem",role:"alert",children:[e.message," ",e.reference&&c.jsxs("small",{children:["Reference ",e.reference]}),["login_required","session_changed"].includes(e.code)?c.jsx("button",{className:"btn",onClick:ie,children:"Reconnect"}):o&&c.jsx("button",{className:"btn",disabled:!!s,onClick:o,children:s?"Wait "+s+"s":n})]})}function ze({title:e,children:o,close:n}){const s=a.useRef(null);return a.useEffect(()=>{const i=s.current;return i.showModal(),()=>i.close()},[]),c.jsxs("dialog",{ref:s,className:"modal","aria-label":e,onCancel:i=>{i.preventDefault(),n()},children:[c.jsx("button",{className:"icon close",onClick:n,"aria-label":"Close",children:c.jsx(Y,{})}),c.jsx("h2",{children:e}),o]})}function De(e,o="",n=0){return"/transcript/#"+new URLSearchParams({v:e,lang:o,t:String(Math.floor(n))})}function Fe(){const[e,o]=a.useState(matchMedia("(max-width:850px)").matches);return a.useEffect(()=>{const n=matchMedia("(max-width:850px)"),s=()=>o(n.matches);return n.addEventListener("change",s),()=>n.removeEventListener("change",s)},[]),e}function Ie(e,o){const n=a.useRef(null);return a.useEffect(()=>{if(!o)return;function s(d){n.current?.contains(d.target)||e()}function i(d){d.key==="Escape"&&(e(),n.current?.querySelector("button")?.focus())}return document.addEventListener("pointerdown",s),document.addEventListener("focusin",s),document.addEventListener("keydown",i),()=>{document.removeEventListener("pointerdown",s),document.removeEventListener("focusin",s),document.removeEventListener("keydown",i)}},[o,e]),n}const U=a.createContext({invite:()=>{},cancel:()=>{},dismiss:()=>{},closeModal:()=>{},mount:()=>()=>{}}),Z=a.createContext(void 0),H=()=>a.useContext(U),Ee={reader:"transcript",view:"view_open",language:"language_open",share:"share_open",selection:"selection",chat:"chat_copy"};function We({video:e,language:o,blocked:n,children:s}){const[i,d]=a.useState(!1),[x,u]=a.useState(!1),[k,L]=a.useState([]),[C,T]=a.useState(),g=a.useRef({signed:!1,repeat:!1,blocked:n,config:void 0,current:void 0,timer:0,generation:0,paused:!1,modalPaused:!1,modalClosedThisVideo:!1}),w=a.useCallback(t=>{const l=g.current;return!!(t?.mode==="modal"&&!t.has_feedback&&!t.modal_dismissed&&!l.modalPaused&&!l.modalClosedThisVideo&&!l.blocked&&M(l.signed,"modal"))},[]),m=a.useCallback(t=>{const l=g.current;t&&l.current!==t||(++l.generation,clearTimeout(l.timer),l.current=void 0,T(void 0))},[]),j=a.useMemo(()=>({cancel:m,mount(t){return t==="reader"||t==="chat"?()=>{}:(L(l=>[...l,t]),()=>L(l=>l.filter(v=>v!==t)))},closeModal(){g.current.modalClosedThisVideo=!0,u(!1)},dismiss({mode:t,trigger:l}){const v=g.current;t==="contextual"?(v.paused=!0,z("contextual"),d(!1),v.config?.contextual_dismissed!==void 0&&D("rating-prompt/dismiss",{mode:t,revision:v.config.revision}).catch(()=>{})):t==="modal"&&(v.modalPaused=!0,v.modalClosedThisVideo=!0,z("modal"),u(!1),v.config?.modal_dismissed!==void 0&&D("rating-prompt/dismiss",{mode:t,revision:v.config.revision}).catch(()=>{})),V("rating_prompt_dismissed",{mode:t,trigger:l}),m()},invite(t,l,v=!1){const h=g.current,b=h.config;if(!b||b.has_feedback||b.mode!=="contextual"||h.paused||b.contextual_dismissed||!X(b.mode,t,h.repeat)||t==="share"&&v)return;const E=t.startsWith("chat_")?"chat":"reader";if(t==="read"&&h.current)return;m();const N=h.generation;h.current=E;const A=()=>{if(!(N!==h.generation||document.hidden||!M(h.signed,"contextual"))){if(E==="chat"){const r=document.querySelector(".work .messages");if(!r?.clientHeight||h.blocked||t==="chat_read"&&(r.scrollHeight-r.clientHeight-r.scrollTop>64||document.querySelector(".work .compose textarea")?.value))return}T({mode:"contextual",trigger:t,place:E}),h.timer=window.setTimeout(()=>m(E),E==="chat"?7e3:3e3)}},_=r=>{if(!r||N!==h.generation)return;const R=t==="chat_read"?2600:t==="read"?1300:0;h.timer=window.setTimeout(A,R)};l?l.then(_,()=>{}):_(!0)}}),[m]);a.useLayoutEffect(()=>{const t=g.current;t.blocked=n,n?(m(),u(!1)):u(w(t.config))},[n,m,w]);const S=a.useRef(o);a.useLayoutEffect(()=>{S.current!==o&&(S.current=o,m(),n||j.invite("language"))},[o,n,j,m]),a.useEffect(()=>{if(!e||!q)return;const t=g.current;t.modalClosedThisVideo=!1;let l=!1,v;function h(){l=!0,v?.(),t.config=void 0,d(!1),u(!1),m()}function b(r){if(!l){if(r?.has_feedback){re();return}(!r||r.mode!==t.config?.mode||r.revision!==t.config?.revision||r.contextual_dismissed!==t.config?.contextual_dismissed||r.modal_dismissed!==t.config?.modal_dismissed)&&m(),t.config=r,d(r?.mode==="contextual"&&!r.contextual_dismissed&&!t.paused&&M(t.signed,"contextual")),u(w(r))}}Q().then(r=>{l||!K||(t.signed=r,!(!M(r,"modal")&&!M(r,"contextual"))&&(t.repeat=ee(e),v=te(b)))}).catch(()=>{});function E(r){if(r.key===ne&&r.newValue){h();return}if(r.key===se||r.key===oe||r.key===null){const R=t.config?.mode;R==="contextual"&&!M(t.signed,"contextual")&&(m(),d(!1)),R==="modal"&&!M(t.signed,"modal")&&u(!1)}}function N(r){const R=r.target;!(R instanceof Element)||R.closest(".ratingPrompt")||!t.current||m()}const A=new AbortController,{signal:_}=A;for(const r of["ytg:feedback-sent","ytg:expired","ytg:signed","pagehide"])window.addEventListener(r,h,{signal:_});return window.addEventListener("storage",E,{signal:_}),document.addEventListener("click",N,{capture:!0,signal:_}),document.addEventListener("input",N,{signal:_}),document.addEventListener("keydown",r=>{r.key==="Escape"&&m()},{signal:_}),()=>{A.abort(),h()}},[e,m,w]);const f=k.at(-1),p=x?{mode:"modal",place:"modal",trigger:"transcript"}:i?f?{mode:"contextual",place:f,trigger:Ee[f]}:C||{mode:"contextual",place:"reader",trigger:"transcript"}:void 0;return c.jsx(U.Provider,{value:j,children:c.jsxs(Z.Provider,{value:p,children:[s,p?.mode==="modal"&&c.jsx(Re,{invitation:p})]})})}function Be({place:e}){const o=a.useContext(Z),{mount:n}=H();return a.useLayoutEffect(()=>n(e),[n,e]),o?.place!==e?null:c.jsx(O,{invitation:o})}function Re({invitation:e}){const o=a.useRef(null),{closeModal:n}=H();return a.useLayoutEffect(()=>{const s=o.current;return s.open||s.showModal(),()=>{s.open&&s.close()}},[]),c.jsx("dialog",{ref:o,className:"ratingDialog","aria-label":"Rate YouTubeTranscriptGen",onCancel:s=>{s.preventDefault(),n()},onClick:s=>{s.target===s.currentTarget&&n()},children:c.jsx(O,{invitation:e})})}function O({invitation:e}){const{dismiss:o}=H(),{mode:n,trigger:s,place:i}=e,d=s==="copy"||s==="chat_copy",[x,u]=a.useState(0),[k,L]=a.useState(0),[C,T]=a.useState(),g=G(C),w=k>0&&!C,m=a.useRef(!1),j=a.useRef(null);a.useLayoutEffect(()=>{const f=j.current;if(i==="view"){const p=f.parentElement;p.scrollHeight>p.clientHeight&&(p.scrollTop=p.closest("[data-up]")?0:p.scrollHeight-p.clientHeight)}},[i]),a.useEffect(()=>{const f=document.getElementById("toast");n==="contextual"&&d&&f?.textContent==="Copied to clipboard"&&(f.hidden=!0),V("rating_prompt_shown",{mode:n,trigger:s})},[n,i,s]);async function S(f){if(!(m.current||!q||g)){m.current=!0,L(f),T(void 0);try{await q(f);const p="✓ Rating saved · "+f+"/5",t=i==="share"&&document.querySelector("dialog[open] .shareReceipt");t?(t.textContent=p,t.hidden=!1):F(p),V("rating_prompt_saved",{mode:n,trigger:s})}catch(p){m.current=!1,j.current?T(ae(p)):F("Couldn’t save rating. Try again in Reviews.")}}}return c.jsxs("div",{ref:j,className:"ratingPrompt rating-"+i,role:"group","aria-label":"Rate YouTubeTranscriptGen",children:[c.jsx("button",{className:"ratingDismiss","aria-label":"Dismiss rating",onClick:()=>o(e),children:c.jsx(Y,{size:17})}),c.jsx("div",{className:"ratingLabel",role:"status",children:C?c.jsxs(c.Fragment,{children:[c.jsx("span",{children:"Couldn’t save"}),c.jsx("button",{disabled:!!g,onClick:()=>S(k),children:g?"Retry in "+g+"s":"Retry"})]}):w?"Saving…":i==="modal"?"How would you rate YouTubeTranscriptGen?":c.jsxs(c.Fragment,{children:[(d||s==="download")&&c.jsxs("span",{className:"ratingResult",children:[c.jsx(xe,{size:14,strokeWidth:2.25}),d?"Copied":"Export ready"]}),c.jsxs("span",{children:["Rate",c.jsx("span",{className:"ratingLong",children:" this tool"})]})]})}),c.jsx("div",{className:"ratingStars",onPointerLeave:()=>u(0),children:[1,2,3,4,5].map(f=>c.jsx("button",{type:"button","aria-label":"Rate "+f+" out of 5",disabled:w||!!g,onFocus:()=>u(f),onBlur:()=>u(0),onPointerEnter:()=>u(f),onClick:()=>S(f),children:c.jsx(Ce,{"aria-hidden":"true",size:i==="modal"?32:24,strokeWidth:1.65,fill:(w?k:x||k)>=f?"currentColor":"none"})},f))})]})}export{Pe as A,xe as C,qe as M,He as P,Be as R,Ve as T,Y as X,$e as a,ze as b,y as c,Ae as d,Ie as e,Ne as f,G as g,Fe as h,We as i,c as j,De as t,H as u};
