<<<<<<<< HEAD:dist/assets/levelSelect-CgOAVnLc.js
import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css               */import"./index-BoS4qg8u.js";import"./profileIcon-Cy0VqhqC.js";import{L as o}from"./levels-DyZt1Qid.js";import{o as i}from"./authentication-DqEb0ay1.js";let l=null;const r=new Promise(function(e){i(function(t){l=t,e()})}),s=9,n=Object.keys(o).length;let a=n;const c=`
========
import"./modulepreload-polyfill-B5Qt9EMX.js";/* empty css               */import"./index-BoS4qg8u.js";import"./profileIcon-Cy0VqhqC.js";import{L as o}from"./levels-WPo02bEX.js";import{o as i}from"./authentication-DqEb0ay1.js";let l=null;const r=new Promise(function(e){i(function(t){l=t,e()})}),s=4,n=Object.keys(o).length;let a=n;const c=`
>>>>>>>> develop:dist/assets/levelSelect-BuuUgctM.js
      <svg class="lock-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11" fill="none" stroke="#fff"
              stroke-width="2.4" stroke-linecap="round"/>
        <rect x="4.5" y="10.5" width="15" height="11" rx="2.5" fill="#fff"/>
      </svg>`,d=document.getElementById("level-grid");for(let e=1;e<=s;e++){const t=document.createElement("button");t.className="level-btn",e<=n&&e<=a?(t.textContent=e,t.setAttribute("aria-label","Play level "+e),t.addEventListener("click",async()=>{await r,l?window.location.href="level.html?level="+e:window.location.href="login.html"})):(t.innerHTML=e+c,t.classList.add("locked"),t.disabled=!0,t.setAttribute("aria-label","Level "+e+" is locked")),d.appendChild(t)}
