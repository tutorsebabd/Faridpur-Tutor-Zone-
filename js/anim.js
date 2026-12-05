// Decorative animations: walking student, flipping book, floating school icons, scroll reveal.
(function(){
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var boy='<svg viewBox="0 0 48 64" width="38" height="50" aria-hidden="true"><g class="bob">'+
   '<rect class="arm a2" x="22" y="26" width="6" height="16" rx="3" fill="#dcae83"/>'+
   '<g class="leg l2"><rect x="21" y="44" width="7" height="14" rx="3" fill="#0b1b3d"/><rect x="21" y="56" width="11" height="5" rx="2.5" fill="#1e293b"/></g>'+
   '<g class="leg l1"><rect x="21" y="44" width="7" height="14" rx="3" fill="#10234b"/><rect x="21" y="56" width="11" height="5" rx="2.5" fill="#334155"/></g>'+
   '<rect x="9" y="24" width="13" height="21" rx="4.5" fill="#ffc107"/><rect x="11.5" y="31" width="8" height="6" rx="2" fill="#e6a800"/>'+
   '<rect x="18" y="23" width="17" height="23" rx="6" fill="#2f6bff"/>'+
   '<rect class="arm a1" x="23" y="26" width="6" height="16" rx="3" fill="#f2c9a0"/>'+
   '<circle cx="27" cy="14" r="9" fill="#f2c9a0"/>'+
   '<path d="M18 13c-1-8 6-11 11-9 5 1 8 5 7 9-3-3-9-4-18 0z" fill="#10234b"/>'+
   '<circle cx="31.5" cy="15" r="1.2" fill="#10234b"/>'+
   '<path d="M29 19.2q2 1.8 4.2 0" stroke="#b5683c" fill="none" stroke-width="1.2" stroke-linecap="round"/>'+
   '</g></svg>';

  var page=(location.pathname.split("/").pop()||"index").replace(/\.html$/,"")||"index";
  if(["index","login","signup","tutors","students","tutor","dashboard","admin"].indexOf(page)<0)page="index";
  function rep(n,fn){var o="";for(var i=0;i<n;i++)o+=fn(i);return o;}
  function gear(size,teeth,fill,cls){var pts=[],n=teeth*4;for(var i=0;i<n;i++){var a=i/n*Math.PI*2,rad=(i%4<2)?26:20;pts.push((Math.cos(a)*rad).toFixed(1)+","+(Math.sin(a)*rad).toFixed(1));}
    return '<svg class="gear '+cls+'" viewBox="-30 -30 60 60" width="'+size+'" height="'+size+'"><polygon points="'+pts.join(" ")+'" fill="'+fill+'"/><circle r="9" fill="#0f172a"/></svg>';}
  var clouds='<i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i>';
  var SCENES={
   index:{icons:["✏️","📚","🎓","➕","✨","🔬","📐"],html:clouds+'<div class="ground"></div><div class="walker">'+boy+'</div>'+
     '<div class="bookwrap"><div class="book"><b class="cover"></b><b class="pg p4"></b><b class="pg p3"></b><b class="pg p2"></b><b class="pg p1"></b></div></div>'},
   login:{icons:["🔑","🔒","✨","🛡️","🔓"],html:'<div class="ground"></div><div class="lockstage">'+
     '<svg class="key" viewBox="0 0 60 24" width="52" height="21"><circle cx="9" cy="12" r="8" fill="none" stroke="#ffb300" stroke-width="4"/><rect x="16" y="10" width="38" height="4" rx="2" fill="#ffb300"/><rect x="40" y="14" width="4" height="7" fill="#ffb300"/><rect x="49" y="14" width="4" height="5" fill="#ffb300"/></svg>'+
     '<svg class="lock" viewBox="0 0 40 48" width="40" height="48"><path class="shackle" d="M10 22V14a10 10 0 0 1 20 0v8" fill="none" stroke="#10234b" stroke-width="5" stroke-linecap="round"/><rect x="4" y="22" width="32" height="24" rx="6" fill="#2f6bff"/><circle cx="20" cy="33" r="3.5" fill="#fff"/><rect x="18.5" y="34" width="3" height="7" rx="1.5" fill="#fff"/></svg>'+
     '<i class="spark sp1">✨</i><i class="spark sp2">✨</i><i class="spark sp3">✨</i></div>'},
   signup:{icons:["⭐","🚀","✨","🌱","🌟"],html:rep(9,function(i){return '<i class="star" style="left:'+(5+i*11)+'%;top:'+(8+(i*17)%38)+'px;animation-delay:'+(-i*.45)+'s">★</i>';})+
     '<div class="rocket"><svg viewBox="0 0 74 34" width="68" height="31"><path class="flame" d="M14 12 0 17l14 5z" fill="#ff9800"/><path d="M14 8 8 0h16l4 8zM14 26l-6 8h16l4-8z" fill="#ffc107"/><path d="M14 8h26c16 0 28 8 32 9-4 1-16 9-32 9H14z" fill="#fff" stroke="#10234b" stroke-width="2" stroke-linejoin="round"/><path d="M52 9.5c10 2 17 6 20 7.5-3 1.500-10 5.500-20 7.500z" fill="#2f6bff"/><circle cx="40" cy="17" r="4.500" fill="#2f6bff" stroke="#10234b" stroke-width="1.500"/></svg></div>'},
   tutors:{icons:["🔍","📚","👨‍🏫","✨","🎓"],html:clouds+'<div class="ground"></div>'+rep(5,function(i){var c=["#f2c9a0","#e0b48a","#f6d5b8","#d9a577","#f2c9a0"][i],b=["#2f6bff","#10b981","#f59e0b","#8b5cf6","#ef4444"][i];return '<i class="av" style="left:'+(12+i*19)+'%;--c:'+c+';--b:'+b+';animation-delay:'+(i*2)+'s"></i>';})+
     '<svg class="mag" viewBox="0 0 44 44" width="40" height="40"><circle cx="18" cy="18" r="12" fill="rgba(255,255,255,.6)" stroke="#10234b" stroke-width="4"/><path d="M27 27 40 40" stroke="#ffb300" stroke-width="6" stroke-linecap="round"/></svg>'},
   students:{icons:["✋","🙋","📖","🎒","✨"],html:clouds+'<div class="ground"></div><div class="kids">'+rep(6,function(i){return '<i class="kid k'+i+'" style="--d:'+(i*.7)+'s"><b class="kh"></b><b class="kb"></b><b class="hand"></b></i>';})+'</div>'},
   tutor:{icons:["🏆","🥇","⭐","🎓","✨"],html:'<div class="ground"></div>'+rep(16,function(i){var cs=["#ffc107","#2f6bff","#ef4444","#10b981","#8b5cf6"];return '<i class="cf" style="left:'+(4+i*6)+'%;background:'+cs[i%5]+';animation-delay:'+(-i*.37)+'s;animation-duration:'+(3+(i%4)*.6)+'s"></i>';})+
     '<div class="grad"><i class="hd"></i><i class="gw"></i><svg class="cap" viewBox="0 0 40 24" width="40" height="24"><path d="M20 2 38 9 20 16 2 9z" fill="#10234b"/><path d="M10 13v6c0 3 20 3 20 0v-6l-10 5z" fill="#1e3a8a"/><path d="M34 10v9" stroke="#ffc107" stroke-width="2"/><circle cx="34" cy="21" r="2" fill="#ffc107"/></svg></div>'+
     '<div class="medal"><i></i></div>'},
   dashboard:{icons:["📈","📊","💰","⏱️","✨"],html:'<div class="ground"></div><div class="bars">'+rep(9,function(i){var h=[40,55,35,62,50,78,66,90,100][i];return '<i class="bar" style="height:'+h+'%;animation-delay:'+(i*.18)+'s"></i>';})+
     '<svg class="trend" viewBox="0 0 156 56" width="156" height="56"><polyline pathLength="100" points="6,44 24,36 42,40 60,28 78,32 96,18 114,22 132,8 150,4" fill="none" stroke="#ffc107" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'},
   admin:{icons:["⚙️","🛡️","✅","📋","🔒"],html:'<i class="beam"></i><div class="ground"></div><div class="adminrow">'+gear(40,8,"#2f6bff","g1")+
     '<svg class="shield" viewBox="0 0 40 46" width="40" height="46"><path d="M20 2 36 8v14c0 11-7 19-16 23C11 41 4 33 4 22V8z" fill="#10234b" stroke="#2f6bff" stroke-width="2"/><polyline pathLength="100" points="11,24 18,31 30,16" fill="none" stroke="#ffc107" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'+gear(30,7,"#ffc107","g2")+'</div>'}
  };
  var cfg=SCENES[page];
  var scene=document.createElement("div");
  scene.className="scene s-"+page;scene.setAttribute("aria-hidden","true");
  scene.innerHTML=cfg.html;
  var header=document.querySelector("header");
  if(header&&header.parentNode)header.parentNode.insertBefore(scene,header.nextSibling);

  var fl=document.createElement("div");fl.className="floaties";fl.setAttribute("aria-hidden","true");
  cfg.icons.forEach(function(ic,i){var s=document.createElement("span");s.textContent=ic;
    s.style.left=(6+i*17)+"%";s.style.animationDuration=(16+(i%4)*4)+"s";s.style.animationDelay=(-i*3.1)+"s";s.style.fontSize=(18+(i%3)*6)+"px";fl.appendChild(s);});
  document.body.appendChild(fl);

  if(reduce||!("IntersectionObserver" in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){var el=e.target;el.classList.add("in");io.unobserve(el);
      setTimeout(function(){el.classList.remove("reveal","in");},750);}
  });},{threshold:0.08});
  function arm(root){(root||document).querySelectorAll(".card:not([data-rv]),.step:not([data-rv])").forEach(function(el){
    el.setAttribute("data-rv","1");el.classList.add("reveal");io.observe(el);});}
  arm();
  var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(arm,60);}).observe(document.body,{childList:true,subtree:true});
})();
