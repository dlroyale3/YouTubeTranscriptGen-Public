import{r as i}from"./client.jrUaKSdH.js";import{c as Y,m as G,d as U,e as L,r as O,w as Z,a as z,f as X,h as Q,i as K,j as S,b as ee,k as te}from"./feedback.BT8h3XP5.js";import{m as q}from"./text.D5UrERJo.js";import{l as ne,t as A}from"./ui.OofuYQ1Q.js";var T={exports:{}},C={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var P;function re(){if(P)return C;P=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function r(n,o,c){var g=null;if(c!==void 0&&(g=""+c),o.key!==void 0&&(g=""+o.key),"key"in o){c={};for(var l in o)l!=="key"&&(c[l]=o[l])}else c=o;return o=c.ref,{$$typeof:e,type:n,key:g,ref:o!==void 0?o:null,props:c}}return C.Fragment=t,C.jsx=r,C.jsxs=r,C}var $;function oe(){return $||($=1,T.exports=re()),T.exports}var d=oe();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=(...e)=>e.filter((t,r,n)=>!!t&&t.trim()!==""&&n.indexOf(t)===r).join(" ").trim();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,r,n)=>n?n.toUpperCase():r.toLowerCase());/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=e=>{const t=ae(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ie={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=i.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:r=2,absoluteStrokeWidth:n,className:o="",children:c,iconNode:g,...l},w)=>i.createElement("svg",{ref:w,...ie,width:t,height:t,stroke:e,strokeWidth:n?Number(r)*24/Number(t):r,className:I("lucide",o),...!c&&!ce(l)&&{"aria-hidden":"true"},...l},[...g.map(([_,s])=>i.createElement(_,s)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=(e,t)=>{const r=i.forwardRef(({className:n,...o},c)=>i.createElement(de,{ref:c,iconNode:t,className:I(`lucide-${se(H(e))}`,`lucide-${e}`,n),...o}));return r.displayName=H(e),r};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Re=b("arrow-down",le);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Me=b("arrow-up",ue);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],me=b("check",fe);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Le=b("copy",he);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],Te=b("maximize-2",pe);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],Se=b("minimize-2",ve);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],ye=b("star",ge);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const we=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],qe=b("trash-2",we);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],W=b("x",xe);function D(e){const[t,r]=i.useState(e?.seconds||0);return i.useEffect(()=>{if(r(e?.seconds||0),!e?.seconds)return;const n=setInterval(()=>{r(e.seconds),e.seconds||clearInterval(n)},250);return()=>clearInterval(n)},[e]),t}function Ne({error:e,retry:t,label:r="Try again"}){const n=D(e);return d.jsxs("div",{className:"notice problem",role:"alert",children:[e.message," ",e.reference&&d.jsxs("small",{children:["Reference ",e.reference]}),["login_required","session_changed"].includes(e.code)?d.jsx("button",{className:"btn",onClick:ne,children:"Reconnect"}):t&&d.jsx("button",{className:"btn",disabled:!!n,onClick:t,children:n?"Wait "+n+"s":r})]})}function Ae({title:e,children:t,close:r}){const n=i.useRef(null);return i.useEffect(()=>{const o=n.current;return o.showModal(),()=>o.close()},[]),d.jsxs("dialog",{ref:n,className:"modal","aria-label":e,onCancel:o=>{o.preventDefault(),r()},children:[d.jsx("button",{className:"icon close",onClick:r,"aria-label":"Close",children:d.jsx(W,{})}),d.jsx("h2",{children:e}),t]})}function Pe(e,t="",r=0){return"/transcript/#"+new URLSearchParams({v:e,lang:t,t:String(Math.floor(r))})}function $e(){const[e,t]=i.useState(matchMedia("(max-width:850px)").matches);return i.useEffect(()=>{const r=matchMedia("(max-width:850px)"),n=()=>t(r.matches);return r.addEventListener("change",n),()=>r.removeEventListener("change",n)},[]),e}function He(e,t){const r=i.useRef(null);return i.useEffect(()=>{if(!t)return;function n(c){r.current?.contains(c.target)||e()}function o(c){c.key==="Escape"&&(e(),r.current?.querySelector("button")?.focus())}return document.addEventListener("pointerdown",n),document.addEventListener("focusin",n),document.addEventListener("keydown",o),()=>{document.removeEventListener("pointerdown",n),document.removeEventListener("focusin",n),document.removeEventListener("keydown",o)}},[t,e]),r}const F=i.createContext({invite:()=>{},cancel:()=>{}}),B=i.createContext(void 0),V=()=>i.useContext(F);function ke(e,t){if(document.hidden||document.fullscreenElement||!S||document.querySelector(".selectionBar, .lang .popover, #avatar[aria-expanded=true]")||window.getSelection()?.toString().trim())return!1;const r=document.querySelector("dialog[open]");if(e==="share"?!r?.querySelector("[data-rating-share]"):r)return!1;const n=document.querySelector("details.menu[open]");if((e==="view"?!n?.matches(".viewMenu"):n)||document.activeElement?.matches("input,textarea,[contenteditable=true]")&&!(t==="chat_read"&&document.activeElement.matches(".compose textarea:placeholder-shown")&&innerWidth>850))return!1;const o=document.querySelector(t.startsWith("chat_")?".work .messages":".work .scrollText");if(!o?.clientHeight||t==="chat_read"&&(o.scrollHeight-o.clientHeight-o.scrollTop>64||document.querySelector(".compose textarea")?.value))return!1;if(e==="reader"||e==="chat"){const c=o.getBoundingClientRect();if(c.height<155||c.top<-8||c.top>innerHeight-88)return!1}return!0}function ze({video:e,language:t,blocked:r,children:n}){const[o,c]=i.useState(),g=i.useRef({signed:!1,repeat:!1,blocked:r,config:void 0,current:void 0,timer:0,request:void 0,generation:0,shown:!1,disconnect:void 0}),l=i.useCallback(s=>{const m=g.current;s&&m.current?.place!==s||(++m.generation,clearTimeout(m.timer),m.request?.abort(),m.request=void 0,m.current=void 0,m.shown&&m.disconnect?.(),c(void 0))},[]),w=i.useMemo(()=>({cancel:l,invite(s,m,y=!1){const u=g.current,p=u.config;if(!p||u.shown||p.has_feedback||p.mode==="off"||!Y(p.mode,s,u.repeat)||s==="share"&&y!==(p.mode==="modal"))return;const x=p.mode,k=x==="modal"?"modal":s==="view"?"view":s==="share"?"share":s.startsWith("chat_")?"chat":"reader";if(u.current?.place===k&&u.request)return;l();const E=u.generation,f={place:k,mode:x,trigger:s};u.current=f;const h=()=>E===u.generation&&!u.blocked&&!u.shown&&L(u.signed)&&ke(k,s),a=async()=>{if(!h())return;const j=u.request=new AbortController,M=setTimeout(()=>j.abort(),3e3);try{const R=await z("rating-prompt/claim",{mode:x,revision:p.revision,trigger:s},j.signal);if(j.signal.aborted||R?.granted!==!0||typeof R.invitation_id!="string"||!/^[a-f0-9-]{36}$/i.test(R.invitation_id)||!h())return;u.shown=!0,c({...f,id:R.invitation_id})}catch{}finally{clearTimeout(M),j===u.request&&(u.request=void 0)}},v=j=>{if(!j||E!==u.generation)return;const M=s==="chat_read"?2600:s==="read"?1300:x==="modal"?550:s==="view"?280:120;u.timer=window.setTimeout(a,M)};m?m.then(v,()=>{}):v(!0)}}),[l]);i.useLayoutEffect(()=>{g.current.blocked=r,r&&l()},[r,l]);const _=i.useRef(t);return i.useLayoutEffect(()=>{_.current!==t&&(_.current=t,l(),r||w.invite("language"))},[t,r,w,l]),i.useEffect(()=>{if(!e)return;const s=g.current;let m=!1;function y(){m=!0,s.disconnect?.(),s.config=void 0,l()}G().then(a=>{m||!U||!L(a)||(s.signed=a,s.repeat=O(e),s.disconnect=Z(v=>{(!v||v.mode!==s.config?.mode||v.revision!==s.config?.revision||v.has_feedback)&&l(),s.config=v,v?.has_feedback&&te()}))}).catch(()=>{});function u(a){(a.key===X||a.key===Q||a.key===null)&&(L(s.signed)||y())}function p(a){const v=a.target;!(v instanceof Element)||v.closest(".ratingPrompt")||!s.current||s.current.place==="modal"&&s.shown||s.current.place==="view"&&v.closest(".viewMenu")||s.current.place==="share"&&v.closest("[data-rating-share]")||l()}function x(a){a.key==="Escape"&&s.current?.place!=="modal"&&s.current?.place!=="share"&&l()}const k=matchMedia("(max-width:850px)"),E=()=>{s.current?.place!=="modal"&&l()},f=new AbortController,{signal:h}=f;for(const a of["ytg:feedback-sent","ytg:expired","ytg:signed","pagehide"])window.addEventListener(a,y,{signal:h});return window.addEventListener("storage",u,{signal:h}),k.addEventListener("change",E,{signal:h}),document.addEventListener("click",p,{capture:!0,signal:h}),document.addEventListener("input",p,{signal:h}),document.addEventListener("keydown",x,{signal:h}),()=>{f.abort(),y()}},[e,l]),d.jsx(F.Provider,{value:w,children:d.jsxs(B.Provider,{value:o,children:[n,o?.place==="modal"&&d.jsx(be,{invitation:o})]})})}function Ie({place:e}){const t=i.useContext(B);return t?.place!==e?null:d.jsx(J,{invitation:t})}function N(e,t){q("rating_prompt_dismissed",{mode:e.mode,trigger:e.trigger}),t()}function be({invitation:e}){const t=i.useRef(null),{cancel:r}=V();return i.useLayoutEffect(()=>{const n=t.current;return n.showModal(),()=>n.close()},[]),d.jsx("dialog",{ref:t,className:"ratingDialog","aria-label":"Rate YouTubeTranscriptGen",onCancel:n=>{n.preventDefault(),N(e,r)},onClick:n=>{n.target===n.currentTarget&&N(e,r)},children:d.jsx(J,{invitation:e})})}function J({invitation:e}){const{cancel:t}=V(),{mode:r,trigger:n,place:o}=e,c=n==="copy"||n==="chat_copy",[g,l]=i.useState(0),[w,_]=i.useState(0),[s,m]=i.useState(),y=D(s),u=w>0&&!s,p=i.useRef(!1),x=i.useRef(!1),k=i.useRef(null);i.useLayoutEffect(()=>{const f=k.current;if(!x.current){x.current=!0;const a=document.getElementById("toast");r==="contextual"&&(c||n==="share")&&a?.textContent==="Copied to clipboard"&&(a.hidden=!0),K(),q("rating_prompt_shown",{mode:r,trigger:n}),z("rating-prompt/shown",{invitation_id:e.id}).catch(()=>{})}if(o==="view"){const a=f.parentElement;a.scrollHeight>a.clientHeight&&(a.scrollTop=a.closest("[data-up]")?0:a.scrollHeight-a.clientHeight)}if(o==="share"){const a=f.closest("dialog");a&&f.offsetTop+f.clientHeight>a.scrollTop+a.clientHeight&&(a.scrollTop=a.scrollHeight)}if(o==="modal")return;const h=new IntersectionObserver(([a])=>{a.isIntersecting||t(o)});return h.observe(f),()=>h.disconnect()},[o,t]);async function E(f){if(!(p.current||!S||y)){p.current=!0,_(f),m(void 0);try{await S(f);const h="✓ Rating saved · "+f+"/5",a=o==="share"&&document.querySelector("dialog[open] .shareReceipt");a?(a.textContent=h,a.hidden=!1):A(h),q("rating_prompt_saved",{mode:r,trigger:n})}catch(h){p.current=!1,k.current?m(ee(h)):A("Couldn’t save rating. Try again in Reviews.")}}}return d.jsxs("div",{ref:k,className:"ratingPrompt rating-"+o,role:"group","aria-label":"Rate YouTubeTranscriptGen",children:[d.jsx("button",{className:"ratingDismiss","aria-label":"Dismiss rating",onClick:()=>N(e,t),children:d.jsx(W,{size:17})}),d.jsx("div",{className:"ratingLabel",role:"status",children:s?d.jsxs(d.Fragment,{children:[d.jsx("span",{children:"Couldn’t save"}),d.jsx("button",{disabled:!!y,onClick:()=>E(w),children:y?"Retry in "+y+"s":"Retry"})]}):u?"Saving…":o==="modal"?"How would you rate YouTubeTranscriptGen?":d.jsxs(d.Fragment,{children:[(c||n==="download")&&d.jsxs("span",{className:"ratingResult",children:[d.jsx(me,{size:14,strokeWidth:2.25}),c?"Copied":"Export ready"]}),"Rate this tool"]})}),d.jsx("div",{className:"ratingStars",onPointerLeave:()=>l(0),children:[1,2,3,4,5].map(f=>d.jsx("button",{type:"button","aria-label":"Rate "+f+" out of 5",disabled:u||!!y,onFocus:()=>l(f),onBlur:()=>l(0),onPointerEnter:()=>l(f),onClick:()=>E(f),children:d.jsx(ye,{"aria-hidden":"true",size:o==="modal"?32:24,strokeWidth:1.65,fill:(u?w:g||w)>=f?"currentColor":"none"})},f))})]})}export{Me as A,me as C,Se as M,Ne as P,Ie as R,qe as T,W as X,Te as a,Ae as b,b as c,Le as d,He as e,Re as f,D as g,$e as h,ze as i,d as j,Pe as t,V as u};
