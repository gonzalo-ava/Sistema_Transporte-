(function(){
var cont=document.getElementById("reproductor");
function embed(url){
var u;try{u=new URL(url)}catch(e){return null}
if(u.protocol!=="https:"&&u.protocol!=="http:")return null;
var h=u.hostname.replace(/^www\./,""),id;
if(h==="youtu.be")id=u.pathname.slice(1);
else if(h==="youtube.com"||h==="m.youtube.com"){id=u.searchParams.get("v");var m=u.pathname.match(/^\/(shorts|embed|live)\/([\w-]{6,})/);if(!id&&m)id=m[2]}
if(id&&/^[\w-]{6,20}$/.test(id))return{t:"iframe",src:"https://www.youtube-nocookie.com/embed/"+id};
if(h==="vimeo.com"){var v=u.pathname.match(/\/(\d+)/);if(v)return{t:"iframe",src:"https://player.vimeo.com/video/"+v[1]}}
if(h==="drive.google.com"){var d=u.pathname.match(/\/file\/d\/([\w-]+)/);if(d)return{t:"iframe",src:"https://drive.google.com/file/d/"+d[1]+"/preview"}}
if(/\.(mp4|webm|ogg)$/i.test(u.pathname))return{t:"video",src:u.href};
return{t:"link",src:u.href};
}
var url=(typeof VIDEO_URL==="string"?VIDEO_URL:"").trim(),e=url&&embed(url);
var f=document.createElement("div");f.className="vframe";
if(e&&e.t==="iframe"){var fr=document.createElement("iframe");fr.src=e.src;fr.title="Video del proyecto";fr.allowFullscreen=true;fr.setAttribute("allow","encrypted-media; picture-in-picture; fullscreen");fr.setAttribute("referrerpolicy","strict-origin-when-cross-origin");f.appendChild(fr)}
else if(e&&e.t==="video"){var vd=document.createElement("video");vd.src=e.src;vd.controls=true;vd.preload="metadata";f.appendChild(vd)}
else if(e){var a=document.createElement("a");a.className="vlink";a.href=e.src;a.target="_blank";a.rel="noopener noreferrer";a.textContent="Este enlace no se puede mostrar aquí. Abrir el video en una pestaña nueva";f.appendChild(a)}
else{var p=document.createElement("div");p.className="vlink";p.textContent=url?"La URL del video no es válida":"Aquí irá el video. Pega su URL en la variable VIDEO_URL de videos.html";f.appendChild(p)}
cont.appendChild(f);
})();
