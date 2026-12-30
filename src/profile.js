"use strict";
/* ===== 我：账号与笔记（真实数据） ===== */
var NOTES={
 A:{acct:"汤某某",title:"北理还是太权威了",views:"39,578",likes:"1,266",img:"tank.webp",alt:"坦克从泥水里冲出来的视频封面",
    note:["坦克从泥水里冲出来，画面已经够响了。标题就留一句北理同学看到这幕时可能会说的话。"]},
 B:{acct:"北理汤某某",title:"北理这几位非要亲自来给你送考",views:"1,636",likes:"110",img:"goose.webp",alt:"两格漫画：学生问北湖的鹅「北理好上岸吗」，鹅答「还行，我一天上八回」",
    note:["“学长，北理好上岸吗？”","“还行，我一天上八回。”","这次，漫画里的“学长”是北湖的鹅。"]},
 C:{acct:"汤某某",title:"光棍节起源于北理？？？！！！",views:"91,935",likes:"653",cover:"c",coverText:"每年都过的光棍节，怎么会和自己的学校扯上关系？"},
 D:{acct:"北理汤某某",title:"北理432保姆级经验贴（含避雷）",views:"6,568",likes:"263",cover:"d",coverText:"把自己备考时走过的路和踩过的坑放在一起，留给下一届。"},
 E:{acct:"北理汤某某",title:"写给等待查分的你们",views:"1,526",likes:"133",cover:"e",coverText:"等分的那几天，一个普通的晚上有多难熬。"},
 FG:{acct:"汤家义 · 选题复盘",title:"同一张通知，我写了两个标题",img:"notice.webp",alt:"虚拟校园卡开通通知局部",
    note:["一条说，今天值得记住。另一条说，以后吃饭不用带卡了。",
          "前一条有 12,318 次浏览，后一条有 4,998 次。把点赞数除以浏览量，两条四舍五入后都是 1.44%。",
          "这次能看到的是，两条笔记被看到的次数差得很大，点赞占浏览的比例却很接近。两条发在不同的账号上，不能把浏览量差异直接归因于标题，这也不是严格控制变量的 A/B 测试。"]},
 F:{acct:"北理汤某某",title:"2026年12月11日，值得北理人纪念的一天",views:"12,318",likes:"177",img:"notice.webp",alt:"虚拟校园卡开通通知局部"},
 G:{acct:"汤某某",title:"都快2027年了，北理吃饭终于不用带卡了",views:"4,998",likes:"72",img:"notice.webp",alt:"虚拟校园卡开通通知局部"}
};
var ACCTS={
 featured:{intro:"",cards:["A","B","C","FG","E","D"]},
 beili:{intro:"我把自己考研时想问学长的问题，写给下一届。也写等分的夜晚，和北湖那只一天能上八回岸的鹅。",
        stats:"<b>246</b> 粉丝　<b>1,578</b> 获赞与收藏",cards:["B","D","E","F"]},
 tang:{intro:"北理的热闹和新鲜事。有时候是一辆坦克，有时候只是终于能不带饭卡去食堂了。",
       stats:"<b>91</b> 粉丝　<b>2,463</b> 获赞与收藏",cards:["A","C","G"]}
};
function meCard(key){
  var n=NOTES[key];
  var cov=n.img?'<span class="cov"><img src="'+resolveImage(n.img)+'" alt="'+esc(n.alt)+'"></span>'
    :'<span class="cover-text '+n.cover+'">'+esc(n.coverText||n.title)+"</span>";
  var meta=esc(n.acct)+(n.likes?'　♡ '+n.likes:"");
  return '<button class="card" data-open="note-'+key+'" aria-label="'+esc(n.title)+'，'+esc(n.acct)+'">'
    +cov+"<h3>"+esc(n.title)+'</h3><span class="meta">'+meta+"</span></button>";
}
function renderMe(acct){
  var a=ACCTS[acct];
  $("#acct-intro").innerHTML=a.intro
    ?'<div class="acct-intro">'+esc(a.intro)+'<div class="stats">'+a.stats+'</div><div class="src-note">数据取自主页截图</div></div>'    :'<div class="acct-intro"><b>北理汤某某</b>　'+ACCTS.beili.stats+'<br><b>汤某某</b>　'+ACCTS.tang.stats+'<div class="src-note">数据取自主页截图</div></div>';
  $("#me-feed").outerHTML=feedHTML(a.cards.map(meCard)).replace('class="feed"','class="feed me-feed" id="me-feed"');
}
$$(".me-tabs .t").forEach(function(t){
  t.addEventListener("click",function(){
    $$(".me-tabs .t").forEach(function(x){x.classList.toggle("on",x===t);x.setAttribute("aria-selected",String(x===t))});
    renderMe(t.getAttribute("data-acct"));
  });
});
