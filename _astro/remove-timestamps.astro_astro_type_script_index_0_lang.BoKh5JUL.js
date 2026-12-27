import{c as g}from"./ui.OofuYQ1Q.js";const n=String.raw`(?:\d{1,3}:)?\d{1,2}:[0-5]\d(?:[.,]\d{1,3})?`,m=new RegExp("^(?:\\["+n+"\\]|\\("+n+"\\))\\s*","u"),l=new RegExp("^"+n+"(?:\\s+|$)","u"),u=new RegExp("^"+n+"\\s+-->\\s+"+n+"(?:\\s+.*)?$");function f(c,d=!0,p=!1){const o=c.replace(/^\uFEFF/,"").split(/\r\n?|\n/).map(e=>e.trim());return o.flatMap((e,s)=>{if(u.test(e)||s===0&&e==="WEBVTT"||/^\d+$/.test(e)&&u.test(o[s+1]))return[];const r=e.replace(m,"");if(r!==e||l.test(e)&&(/^\d+:[\d:.,]+$/.test(e)||p&&!/^\S+\s+(?:am|pm)\b/i.test(e))){const i=r===e?e.replace(l,""):r;return i?[i]:[]}return[e]}).join(`
`).replace(/\n{3,}/g,`

`).trim().split(`

`).map(e=>d?e.replace(/\n/g," "):e).join(`

`)}const t=c=>document.getElementById(c);function a(){t("clean").value=f(t("original").value,t("join").checked,t("loose").checked),t("copy").disabled=!t("clean").value}document.querySelector(".cleaner").addEventListener("input",a);t("copy").onclick=()=>g(t("clean").value);t("clear").onclick=()=>{t("original").value="",a(),t("original").focus()};t("try").onclick=()=>{t("original").value=`[00:08] With each beat, the wings trace
a tiny figure eight in the air.

00:13
At the end of each stroke,
the bird twists its wings.`,a()};
