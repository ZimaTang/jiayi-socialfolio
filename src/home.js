"use strict";
/* ===== 首页项目 ===== */
var PROJECTS=[
 {id:"star",title:"#我的球星通道",go:"活动详情",goOpen:"star-activity",status:"个人策划 · 未发布",sub:"请各位球星，从员工通道入场。",feedLab:"活动动态",feedSub:"模拟帖 · 模拟评论",
  plan:["洞察：一个人下了夜班，还有人在球场上等他。对他来说，医院的员工通道，就是球员上场前走的那段路。最后，钟从 23:22 直接跳到 23:24，像记分牌上进了个两分球。",
        "策划逻辑：不换场景，只换身份。同一个人在同一条走廊里，灯光、衣服和墙上的牌子一起变——上班的路和上场的路，本来就是同一条。",
        "目标用户：下了班还去打球的人。护士、司机、工人、厨师，每个职业都有一条自己的员工通道。",
        "传播思路：请不同职业的球友拍下从下班到上场的那一分钟，带上自己的入场时间和 #我的球星通道。线下用一面双面折板墙承接，走两步，身份就换了。"],
  notes:[
   {id:"laomi",img:"note-truck.webp",alt:"货车副驾座位上的篮球，窗外是落日",title:"我的队友常年坐副驾",author:"老米",virtual:true},
   {id:"prism",img:"note-prism.webp",alt:"双面折板墙提案示意",title:"这面墙，走两步就换了个身份",author:"汤家义",virtual:true},
   {id:"entrance",img:"note-entrance.webp",alt:"夜晚建筑外墙上亮着「球星通道」招牌示意",title:"拍下你入场的那一分钟",author:"汤家义",virtual:true}]},
 {id:"coffee",title:"#点单即Prompt",go:"活动详情",goOpen:"coffee-activity",status:"个人策划 · 未发布",sub:"你这张怎么点的？",feedLab:"活动动态",feedSub:"模拟帖 · 模拟评论",
  plan:["「求机位」「求滤镜」「蹲一个提示词」。看到喜欢的打卡照，大家总想问一句，怎么拍的？",
        "这回，博主把小票贴在了照片里。你一眼就能看懂这张照片的配方，也能想象，换成自己常去的那家店、常喝的那杯，会是什么样。",
        "让上一位客人的照片，成为下一位的菜单。"],
  notes:[
   {id:"coffee-order",img:COFFEE[4][0],alt:coffeeAlt(4),title:"我说打包，没说把店也打包啊",author:"阿梨",virtual:true},
   {id:"coffee-receipt",img:COFFEE[3][0],alt:"黑白热敏小票上的女孩也用纸袋挡着脸",title:"放大才发现，小票上的我也在挡脸",author:"阿梨",virtual:true,cover:"ticket"},
   {id:"coffee-menu",img:COFFEE[1][0],alt:"同一张门口打卡照的四种点单效果",title:"同一张照片点了四杯，哪张当封面？",author:"汤家义",virtual:true,cover:"grid"}]},
];
var projIdx=0, faceP=0; /* 横幅滑动前后的两幅画面 */
function noteCard(n){
  var mat=n.num==="01"?" mat1":(n.num==="02"?" mat2":"");
  return '<button class="card'+mat+'" data-open="'+n.id+'" aria-label="'+esc(n.title)+'，'+esc(n.author)+(n.virtual?"，模拟":"")+'">'
    +(n.cover==="grid"?'<span class="cov coffee-grid">'+[1,2,3,4].map(function(i){return coffeePhoto(i)}).join("")+'</span>':
      '<span class="cov'+(n.cover==="ticket"?' ticket':'')+'"><img src="'+resolveImage(n.img)+'" alt="'+esc(n.alt)+'"></span>')
    +"<h3>"+esc(n.title)+'</h3><span class="meta">'+(n.num?n.num+" · ":"")+esc(n.author)+(n.virtual?" · 模拟":"")+"</span></button>";
}
function feedHTML(cards){
  var L="",R="";
  cards.forEach(function(c,i){ if(i%2===0)L+=c; else R+=c; });
  return '<div class="feed"><div class="col">'+L+'</div><div class="col">'+R+"</div></div>";
}
function renderHome(){
  var p=PROJECTS[projIdx], banner="";
  if(p.id==="star"){
    banner='<div class="banner" id="banner" tabindex="0" role="button" aria-label="活动通道：左右滑动切换场景，点击进入活动详情">'
      +'<img class="face-a" src="'+resolveImage("hero-corridor-a.webp")+'" alt="夜班医院走廊，冷白灯光下主角穿护士服左手拎包、右手与护士同事击掌，远处电子时钟 23:22，墙面标识员工通道">'
      +'<img class="face-b" id="face-b" src="'+resolveImage("hero-corridor-b.webp")+'" alt="">'
      +'<span class="ov ov-cold" id="ov-cold"></span>'
      +'<span class="ov ov-warm" id="ov-warm"></span><span class="hint">↔ 左右滑动切换场景</span></div>';
  }else if(p.id==="coffee"){
    banner='<div class="banner coffee-banner" id="banner" tabindex="0" role="button" aria-label="点单即 Prompt，左右滑动对比照片，点击进入活动详情">'
      +coffeePair(0,3,false)+coffeePair(0,4,true)+'<span class="hint" aria-hidden="true"></span></div>';
  }else{
    banner='<button class="banner" data-open="'+p.goOpen+'">'+(p.img?'<img src="'+resolveImage(p.img)+'" alt="'+esc(p.title)+'">':esc(p.title))+'</button>';
  }
  $("#home-proj").innerHTML=
    '<div class="banner-wrap">'+banner+"</div>"
    +'<div class="proj-head"><div>'
    +(p.kicker?'<div class="kicker">'+esc(p.kicker)+"</div>":"")
    +'<h1 class="'+(p.id==="star"||p.id==="coffee"?"serif":"")+'">'+esc(p.title)+'</h1><div class="sub">'+esc(p.sub)+"</div>"
    +(p.status?'<div class="pstatus">'+esc(p.status)+"</div>":"")+"</div>"
    +(p.go?'<button class="go" data-open="'+p.goOpen+'">'+esc(p.go)+" →</button>":"")+"</div>"
    +(PROJECTS.length>1?'<div class="proj-nav"><span class="side">'
      +(projIdx?'<button data-proj="'+(projIdx-1)+'">← 上一项</button>':"")+'</span>'
      +'<span class="dots">'+PROJECTS.map(function(x,i){
        return '<button data-proj="'+i+'" class="'+(i===projIdx?"on":"")+'" aria-current="'+(i===projIdx)+'" aria-label="'+esc(x.title)+'"><i></i></button>';
      }).join("")+'</span><span class="side r">'
      +(projIdx+1<PROJECTS.length?'<button data-proj="'+(projIdx+1)+'">下一项 →</button>':"")+'</span></div>':"")
    +(p.notes&&p.notes.length?'<div class="feed-lab"><span class="fl-t">'+esc(p.feedLab)+'</span><span class="fl-s">'+esc(p.feedSub)+'</span></div>'
      +feedHTML(p.notes.map(noteCard)):"");
  $$("[data-proj]").forEach(function(d){d.onclick=function(){switchProject(+d.dataset.proj)};});
  bindBanner();
}
var faceAnim=null;
function setFace(p,animate){
  faceP=Math.max(0,Math.min(1,p));
  var b=$("#face-b"); if(!b)return;
  if(faceAnim){cancelAnimationFrame(faceAnim);faceAnim=null;}
  var from=parseFloat(b.style.opacity||"0"), to=faceP;
  function apply(v){
    b.style.opacity=String(v);
    var cold=$("#ov-cold"),warm=$("#ov-warm");
    if(cold)cold.style.opacity=String((1-v)*0.85);
    if(warm)warm.style.opacity=String(v);
  }
  if(!animate||reduced||Math.abs(to-from)<0.001){apply(to);return;}
  var t0=performance.now(),dur=480;
  function step(t){
    var k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3);
    apply(from+(to-from)*e);
    if(k<1)faceAnim=requestAnimationFrame(step); else faceAnim=null;
  }
  faceAnim=requestAnimationFrame(step);
}
function switchProject(i){
  i=Math.max(0,Math.min(PROJECTS.length-1,i));
  if(i===projIdx)return;
  projIdx=i; faceP=0;
  renderHome();
  if(historyOK&&active&&curPage==="home"&&!active.stack.length){
    try{history.replaceState({folio:cursor},"",i===0?"#home":"#"+PROJECTS[i].id)}catch(e){}
  }
  if(typeof scrollPos!=="undefined")scrollPos.home=0;
  window.scrollTo(0,0);
}
function bindBanner(){
  var bn=$("#banner"); if(!bn)return;
  setFace(faceP,false);
  var sx,sy,start,axis,pointer,ignoreClick=false;
  bn.addEventListener("pointerdown",function(e){
    if(!e.isPrimary||e.button!==0)return;
    sx=e.clientX;sy=e.clientY;pointer=e.pointerId;axis="";start=faceP;
    ignoreClick=false;bn.setPointerCapture(pointer);
  });
  bn.addEventListener("pointermove",function(e){
    if(e.pointerId!==pointer)return;
    var dx=e.clientX-sx,dy=e.clientY-sy;
    if(!axis&&Math.max(Math.abs(dx),Math.abs(dy))>8){
      axis=Math.abs(dx)>Math.abs(dy)?"x":"y";ignoreClick=true;
    }
    if(axis==="x")setFace(start+(start?-1:1)*Math.abs(dx)/bn.clientWidth,false);
  });
  function finish(e){
    if(e.pointerId!==pointer)return;
    pointer=null;
    if(axis==="x")setFace(e.type==="pointerup"&&Math.abs(e.clientX-sx)>Math.min(48,bn.clientWidth*.14)?1-start:start,true);
    if(e.type==="pointercancel")ignoreClick=true;
  }
  bn.addEventListener("pointerup",finish);
  bn.addEventListener("pointercancel",finish);
  bn.addEventListener("click",function(e){
    if(!ignoreClick||e.detail===0)openDetail(PROJECTS[projIdx].goOpen);
  });
  bn.addEventListener("keydown",function(e){
    if(e.key==="Enter"||e.key===" "){e.preventDefault();openDetail(PROJECTS[projIdx].goOpen);}
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();setFace(e.key==="ArrowRight"?1:0,true);}
  });
}
