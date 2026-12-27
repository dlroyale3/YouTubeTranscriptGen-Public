import{r as a}from"./client.jrUaKSdH.js";import{l as w}from"./ui.OofuYQ1Q.js";var m={exports:{}},l={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h;function E(){if(h)return l;h=1;var e=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(s,r,o){var u=null;if(o!==void 0&&(u=""+o),r.key!==void 0&&(u=""+r.key),"key"in r){o={};for(var d in r)d!=="key"&&(o[d]=r[d])}else o=r;return r=o.ref,{$$typeof:e,type:s,key:u,ref:r!==void 0?r:null,props:o}}return l.Fragment=t,l.jsx=n,l.jsxs=n,l}var p;function j(){return p||(p=1,m.exports=E()),m.exports}var c=j();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=(...e)=>e.filter((t,n,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,s)=>s?s.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=e=>{const t=M(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var C={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=a.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:s,className:r="",children:o,iconNode:u,...d},k)=>a.createElement("svg",{ref:k,...C,width:t,height:t,stroke:e,strokeWidth:s?Number(n)*24/Number(t):n,className:v("lucide",r),...!o&&!R(d)&&{"aria-hidden":"true"},...d},[...u.map(([x,y])=>a.createElement(x,y)),...Array.isArray(o)?o:[o]]));/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=(e,t)=>{const n=a.forwardRef(({className:s,...r},o)=>a.createElement(g,{ref:o,iconNode:t,className:v(`lucide-${_(f(e))}`,`lucide-${e}`,s),...r}));return n.displayName=f(e),n};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],V=i("arrow-down",b);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],z=i("arrow-up",L);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],U=i("copy",A);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],D=i("maximize-2",N);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],W=i("minimize-2",$);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],B=i("trash-2",q);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],T=i("x",S);function P(e){const[t,n]=a.useState(e?.seconds||0);return a.useEffect(()=>{if(n(e?.seconds||0),!e?.seconds)return;const s=setInterval(()=>{n(e.seconds),e.seconds||clearInterval(s)},250);return()=>clearInterval(s)},[e]),t}function F({error:e,retry:t,label:n="Try again"}){const s=P(e);return c.jsxs("div",{className:"notice problem",role:"alert",children:[e.message," ",e.reference&&c.jsxs("small",{children:["Reference ",e.reference]}),["login_required","session_changed"].includes(e.code)?c.jsx("button",{className:"btn",onClick:w,children:"Reconnect"}):t&&c.jsx("button",{className:"btn",disabled:!!s,onClick:t,children:s?"Wait "+s+"s":n})]})}function H({title:e,children:t,close:n}){const s=a.useRef(null);return a.useEffect(()=>{const r=s.current;return r.showModal(),()=>r.close()},[]),c.jsxs("dialog",{ref:s,className:"modal","aria-label":e,onCancel:r=>{r.preventDefault(),n()},children:[c.jsx("button",{className:"icon close",onClick:n,"aria-label":"Close",children:c.jsx(T,{})}),c.jsx("h2",{children:e}),t]})}function Y(e,t="",n=0){return"/transcript/#"+new URLSearchParams({v:e,lang:t,t:String(Math.floor(n))})}function Z(){const[e,t]=a.useState(matchMedia("(max-width:850px)").matches);return a.useEffect(()=>{const n=matchMedia("(max-width:850px)"),s=()=>t(n.matches);return n.addEventListener("change",s),()=>n.removeEventListener("change",s)},[]),e}function G(e,t){const n=a.useRef(null);return a.useEffect(()=>{if(!t)return;function s(o){n.current?.contains(o.target)||e()}function r(o){o.key==="Escape"&&(e(),n.current?.querySelector("button")?.focus())}return document.addEventListener("pointerdown",s),document.addEventListener("focusin",s),document.addEventListener("keydown",r),()=>{document.removeEventListener("pointerdown",s),document.removeEventListener("focusin",s),document.removeEventListener("keydown",r)}},[t,e]),n}export{z as A,U as C,W as M,F as P,B as T,T as X,D as a,H as b,i as c,V as d,P as e,Z as f,c as j,Y as t,G as u};
