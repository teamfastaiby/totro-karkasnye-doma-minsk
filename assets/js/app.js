(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* появление */
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} });
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    $$(".rv").forEach(function(e){io.observe(e)});
  } else { $$(".rv").forEach(function(e){e.classList.add("in")}); }

  /* меню */
  var bg=$(".bg"), mn=$(".mnav");
  if(bg&&mn){ bg.addEventListener("click",function(){ mn.classList.toggle("on"); document.body.classList.toggle("lock"); }); }

  /* активная ссылка */
  (function(){
    var here=location.pathname.split("/").pop()||"index.html";
    $$(".nav a,.mnav a").forEach(function(a){ if(a.getAttribute("href")===here) a.classList.add("on"); });
  })();

  /* этапы: подсветка при прокрутке */
  var ets=$$(".et__r");
  if(ets.length){
    var tick=function(){
      var mid=innerHeight*0.62;
      ets.forEach(function(r){
        var b=r.getBoundingClientRect();
        if(b.top<mid) r.classList.add("on"); else r.classList.remove("on");
      });
    };
    addEventListener("scroll",tick,{passive:true}); tick();
  }

  /* конфигуратор комплектации */
  var CFG={
    frame:{t:"Каркас дома",d:"Собираем силовой каркас по вашему проекту: обвязки, стойки, лаги, стропильная система, антисептирование.",
      l:["Разметка и сборка обвязки","Стойки каркаса с усилением проёмов","Лаги пола и перекрытия","Стропильная система и обрешётка","Антисептирование и крепёж по узлам","Сборка строго по проекту"]},
    cold:{t:"Холодный контур",d:"Закрываем контур без утепления: каркас, наружная обшивка, ветрозащита и кровля.",
      l:["Всё, что входит в каркас","Наружная обшивка (ОСП, плитные материалы)","Ветро-влагозащитная мембрана","Кровельное покрытие и доборные элементы","Окна и двери по проекту","Готовность к утеплению позже"]},
    warm:{t:"Тёплый контур",d:"Дом закрыт и утеплён: можно переходить к внутренней отделке и инженерным системам.",
      l:["Всё, что входит в холодный контур","Утепление стен, перекрытий и кровли","Пароизоляция изнутри","Проклейка стыков и примыканий","Контробрешётка и вентзазор","Готовность к внутренней отделке"]},
    turnkey:{t:"Под ключ",d:"Берём дом целиком: каркас, контуры, кровля, плотницкие работы и помощь с материалами.",
      l:["Каркас, холодный и тёплый контур","Кровля и водосток","Плотницкие работы любой сложности","Монтаж деревянных конструкций","Помощь с подбором материалов и расчётом","Сдача по согласованному объёму"]}
  };
  var cur="warm";
  var elArea=$("#cfgArea"), elSum=$("#cfgSum"), elTitle=$("#cfgTitle"), elDesc=$("#cfgDesc"), elList=$("#cfgList");
  function renderCfg(){
    var k=CFG[cur]; if(!k) return;
    if(elTitle) elTitle.textContent=k.t;
    if(elDesc) elDesc.textContent=k.d;
    if(elList) elList.innerHTML=k.l.map(function(x){return "<li>"+x+"</li>"}).join("");
    if(elSum&&elArea) elSum.textContent=elArea.value+" м²";
    $$(".cfg__seg button").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-c")===cur); });
  }
  if($("#cfg")){
    $$(".cfg__seg button").forEach(function(b){
      b.addEventListener("click",function(){ cur=b.getAttribute("data-c"); renderCfg(); });
    });
    if(elArea){ elArea.addEventListener("input",renderCfg); }
    renderCfg();
  }

  /* форма -> WhatsApp */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var num=f.getAttribute("data-wa");
      var val=function(n){var el=f.querySelector("[name="+n+"]");return el?String(el.value||"").trim():""};
      var lines=["Заявка с сайта — Тотро, каркасные дома"];
      if(val("name")) lines.push("Имя: "+val("name"));
      if(val("phone")) lines.push("Телефон: "+val("phone"));
      if(val("what")) lines.push("Что нужно: "+val("what"));
      if(val("area")) lines.push("Площадь: "+val("area"));
      if(val("city")) lines.push("Город: "+val("city"));
      if(val("msg")) lines.push("Комментарий: "+val("msg"));
      window.open("https://wa.me/"+num+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
      var ok=$(".form__ok",f); if(ok) ok.classList.add("on");
    });
  });

  /* кнопка конфигуратора -> форма */
  var go=$("#cfgGo");
  if(go){ go.addEventListener("click",function(){
    var sel=$("[name=what]"); if(sel){ sel.value=CFG[cur].t; }
    var ar=$("[name=area]"); if(ar&&elArea){ ar.value=elArea.value+" м²"; }
    var t=$("#zayavka"); if(t) t.scrollIntoView({behavior:"smooth"});
  }); }
})();
