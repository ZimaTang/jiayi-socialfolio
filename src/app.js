"use strict";
/* 每次访问保留实际来源。详情共用一个面板，暂存下层内容，返回时复原。 */
var wide=matchMedia("(min-width:900px)"),curPage="home",scrollPos={},active=null;
var trail=[],cursor=-1,historyOK=true;
function savePosition(){
  if(!active)return;
  active.y=window.scrollY;
  scrollPos[curPage]=active.y;
  if(curPage==="messages"&&wide.matches){
    active.pane=paneOffsets[selChat]=$("#msg-pane").scrollTop;
  }
  var entry=active.stack.at(-1);
  if(!entry)return;
  entry.sheetScroll=$("#detail-sheet").scrollTop;
  var car=$("[data-carousel]",$("#detail-body"));
  entry.slide=car?car.scrollLeft:0;
  entry.nodes=document.createDocumentFragment();
  entry.nodes.append(...$("#detail-body").childNodes);
}
function showVisit(next){
  var old=active;
  savePosition();
  active=next;curPage=next.page;
  $$(".page").forEach(function(el){el.classList.toggle("on",el.dataset.page===curPage)});
  $$(".tabbar button").forEach(function(b){
    b.classList.toggle("on",b.dataset.nav===curPage);
    if(b.dataset.nav===curPage)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
  });
  selChat=next.chat;
  if(curPage==="messages"&&wide.matches){
    renderMsgList();renderMsgPane();
    if(next.pane!=null)$("#msg-pane").scrollTop=next.pane;
  }else $("#msg-pane").replaceChildren();
  var top=next.stack.at(-1);
  if(top)renderDetailEntry(top,true);
  else{
    $("#detail").classList.remove("on");
    document.body.style.overflow="";
    $("#app").inert=$(".tabbar").inert=false;
  }
  if(next.accounts){
    next.y=$("#accounts").getBoundingClientRect().top+window.scrollY-60;
    next.accounts=false;
  }
  window.scrollTo(0,next.y);
  if(old&&old.stack.length>next.stack.length&&old.trigger&&old.trigger.isConnected)
    old.trigger.focus({preventScroll:true});
}
function visit(page,stack,chat,accounts){
  var id=stack.length?stack.at(-1).id:page==="home"&&projIdx?PROJECTS[projIdx].id:page==="messages"&&wide.matches?"chat-"+chat:page;
  var next={page:page,stack:stack,chat:chat,accounts:accounts,
    y:page===curPage?window.scrollY:scrollPos[page]||0,trigger:document.activeElement};
  trail.length=++cursor;trail.push(next);
  if(historyOK){
    try{history[cursor?"pushState":"replaceState"]({folio:cursor},"","#"+id);}
    catch(e){historyOK=false;}
  }
  showVisit(next);
}
function openDetail(id){
  if(Object.hasOwn(DETAILS,id)&&id!=="edu")visit(curPage,active.stack.concat({id:id}),selChat);
}
function closeDetail(){
  if(!active.stack.length)return;
  if(historyOK)history.back();
  else showVisit(trail[--cursor]);
}
window.addEventListener("popstate",function(e){
  if(e.state&&trail[e.state.folio]){cursor=e.state.folio;showVisit(trail[cursor]);}
  else if(location.hash)openHash(location.hash.slice(1));
});
function openHash(id){
  if(["market","drafts","messages","me"].includes(id)){visit(id,[],selChat);return;}
  if(id==="coffee"||(id.indexOf("coffee-")===0&&Object.hasOwn(DETAILS,id))){
    switchProject(PROJECTS.findIndex(function(p){return p.id==="coffee"}));
    if(id==="coffee")return;
  }
  if(!Object.hasOwn(DETAILS,id)||id==="edu")return;
  var page=MARKET.some(function(m){return m.id===id})?"market":
    id.startsWith("chat-")?"messages":id.startsWith("note-")?"me":"home";
  if(page!=="home")visit(page,[],selChat);
  if(id==="coffee-storyboard")openDetail("coffee-activity");
  if(id==="storyboard")openDetail("star-activity");
  if(id==="note-F"||id==="note-G")$('[data-acct="'+(id==="note-F"?"beili":"tang")+'"]').click();
  openDetail(id);
}
function initRoutes(){
  var initial=location.hash.slice(1);
  if("scrollRestoration" in history)history.scrollRestoration="manual";
  visit("home",[],selChat);
  if(initial)openHash(initial);
}
wide.addEventListener("change",function(){
  if(curPage==="messages")renderMsgPane();
});

function renderDetailEntry(entry,restore){
  var d=DETAILS[entry.id]; if(!d)return;
  $("#detail-title").textContent=d.title;
  var sub=$("#detail-sub");
  sub.textContent=d.sub||""; sub.style.display=d.sub?"":"none";
  var sheet=$("#detail-sheet"), body=$("#detail-body");
  sheet.classList.toggle("chat",!!d.chat);
  body.className="body"+(d.flush?" flush":"")+(d.chat?" chat-wrap":"");
  body.style.padding=d.chat?"0":"";
  if(restore&&entry.nodes)body.replaceChildren(entry.nodes);
  else body.innerHTML=d.html();
  $("#detail").setAttribute("aria-label",d.title);
  $("#app").inert=$(".tabbar").inert=true;
  if(!restore||!entry.nodes)$$("[data-carousel]",body).forEach(function(car){
    var dots=car.nextElementSibling;
    car.addEventListener("scroll",function(){
      if(!dots||!dots.classList.contains("car-dots"))return;
      var idx=Math.round(car.scrollLeft/Math.max(1,car.clientWidth));
      var post=car.closest(".coffee-post");
      if(post){
        var same=$("[data-same]",post),i=Number(post.dataset.orders.split(",")[idx]);
        if(same&&i>0){same.dataset.same=i;$("span",same).textContent=coffeeCaption(i);}
      }
      $$("i",dots).forEach(function(dd,i){dd.classList.toggle("on",i===idx)});
    },{passive:true});
  });
  $("#detail").classList.add("on");
  document.body.style.overflow="hidden";
  sheet.scrollTop=(restore&&entry.sheetScroll!=null)?entry.sheetScroll:0;
  if(restore&&entry.slide){var car=$("[data-carousel]",body);if(car)car.scrollLeft=entry.slide;}
  $("#detail-back").focus({preventScroll:true});
}
$("#detail-back").addEventListener("click",closeDetail);
$("#detail-scrim").addEventListener("click",closeDetail);
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&$("#detail").classList.contains("on"))closeDetail();
});
function scrollSheetTo(el){
  var box=el.closest("#msg-pane")||$("#detail-sheet");
  var head=$(".pane-head,.dbar",box);
  var top=box.scrollTop+el.getBoundingClientRect().top-box.getBoundingClientRect().top-head.offsetHeight-12;
  box.scrollTo({top:top,behavior:reduced?"auto":"smooth"});
}
document.addEventListener("click",function(e){
  var drink=e.target.closest("[data-drink]"),same=e.target.closest("[data-same]");
  if(drink){showDrink(Number(drink.dataset.drink));return;}
  if(same){
    openDetail("coffee-activity");
    showDrink(Number(same.dataset.same));
    return;
  }
  var slide=e.target.closest("[data-slide]");
  if(slide){
    var car=$("[data-carousel]",$("#detail-body"));
    car.scrollTo({left:car.clientWidth*Number(slide.dataset.slide),behavior:reduced?"auto":"smooth"});
    return;
  }
  var jump=e.target.closest("[data-stage-jump]");
  if(jump){
    var scope=jump.closest("#msg-pane")||$("#detail-sheet"),key=jump.dataset.stageJump;
    if(key==="top")scope.scrollTop=0;
    else scrollSheetTo($('[data-stage="'+key+'"]',scope));
    return;
  }
  var st=e.target.closest("[data-scroll-to]");
  if(st){scrollSheetTo(document.getElementById(st.dataset.scrollTo));return;}
  if(e.target.closest("[data-accounts]")){visit("me",[],selChat,true);return;}
  var nav=e.target.closest("[data-nav]");
  if(nav){
    var page=nav.dataset.nav;
    if(page===curPage||nav.classList.contains("brand"))scrollPos[page]=0;
    if(page===curPage)window.scrollTo(0,0);
    else visit(page,[],selChat);
    return;
  }
  var metroBtn=e.target.closest("[data-metro]");
  var metroToggle=e.target.closest("[data-metro-toggle]");
  if(metroBtn||metroToggle){
    var cur=$("[data-metro].on");
    var next=metroBtn?metroBtn.getAttribute("data-metro")
      :(cur&&cur.getAttribute("data-metro")==="concept"?"real":"concept");
    $$("[data-metro]").forEach(function(b){
      var on=b.getAttribute("data-metro")===next;
      b.classList.toggle("on",on);b.setAttribute("aria-selected",String(on));
    });
    var concept=next==="concept";
    var mark=$("#metro-mark"),name=$("#metro-name");
    if(mark){mark.innerHTML=concept?"★":'<span class="dot" style="display:block;margin:18px auto 0"></span>';}
    if(name){name.textContent=concept?"麻客串香":"仙林中心";name.classList.toggle("hot",concept);}
    var ms=$("#metro-state"),msrc=$("#metro-src");
    if(ms)ms.textContent=concept?"最初的构想":"最后的落地";
    if(msrc)msrc.textContent=concept?"AI复原":"门店实拍";
    return;
  }
  var t=e.target.closest("[data-open]");
  if(t&&t.getAttribute("data-open"))openDetail(t.getAttribute("data-open"));
});

renderHome();
renderMe("featured");
renderMsgList();
initRoutes();
