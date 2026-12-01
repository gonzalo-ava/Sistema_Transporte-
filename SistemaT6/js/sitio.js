/* Menú desplegable + descripciones al pasar el mouse (data-tip) */
(function(){
var bar=document.querySelector(".bar"),abierto=null;
if(bar){
var wrap=bar.querySelector(".wrap");
function cerrar(){if(abierto){abierto.menu.hidden=true;abierto.btn.setAttribute("aria-expanded","false");abierto=null}}
document.querySelectorAll(".car").forEach(function(btn){
var menu=document.getElementById(btn.getAttribute("data-menu"));
if(!menu)return;
btn.addEventListener("click",function(e){
e.stopPropagation();
if(abierto&&abierto.menu===menu){cerrar();return}
cerrar();
menu.hidden=false;
var tr=btn.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
menu.style.left=Math.max(8,Math.min(tr.left-wr.left,wr.width-menu.offsetWidth-8))+"px";
btn.setAttribute("aria-expanded","true");
abierto={menu:menu,btn:btn};
});
});
document.addEventListener("click",cerrar);
document.addEventListener("keydown",function(e){if(e.key==="Escape"){cerrar();ocultar()}});
}
var tip=document.createElement("div");
tip.className="tip-box";tip.setAttribute("role","tooltip");tip.hidden=true;
document.body.appendChild(tip);
var actual=null,timer=null;
function mostrar(el){
var t=el.getAttribute("data-tip");if(!t)return;
actual=el;tip.textContent=t;tip.hidden=false;
var r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
var left=Math.max(8,Math.min(r.left+r.width/2-w/2,window.innerWidth-w-8));
var top=r.bottom+8;
if(top+h>window.innerHeight-8)top=Math.max(8,r.top-h-8);
tip.style.left=left+"px";tip.style.top=top+"px";
}
function ocultar(){clearTimeout(timer);tip.hidden=true;actual=null}
document.addEventListener("mouseover",function(e){
var el=e.target.closest&&e.target.closest("[data-tip]");
if(!el){ocultar();return}
if(el===actual)return;
clearTimeout(timer);timer=setTimeout(function(){mostrar(el)},180);
});
document.addEventListener("mouseout",function(e){
if(!e.relatedTarget||!(e.relatedTarget.closest&&e.relatedTarget.closest("[data-tip]")))ocultar();
});
document.addEventListener("focusin",function(e){var el=e.target.closest&&e.target.closest("[data-tip]");if(el)mostrar(el)});
document.addEventListener("focusout",ocultar);
document.addEventListener("scroll",ocultar,true);
document.addEventListener("click",function(){tip.hidden=true});
})();
