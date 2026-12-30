"use strict";
/* ===== 市集 ===== */
var MARKET=[
 {id:"cpa",img:"cpa-room.webp",alt:"中公财经教室全景：讲台与背向镜头的学生",title:"卖CPA课，我为什么先送了一套初级会计课？",src:"中公财经"},
 {id:"sim",img:"qq-bingbang.webp",alt:"2018 年 QQ 空间冰棒广告原帖截图",title:"我在新生群里禁止发广告，自己却是卖卡的",src:"中国移动",pos:"center 12%"},
 {id:"metro",img:"metro-real.webp",alt:"麻客串香门店实拍：南京地铁二号线线路灯箱，保留仙林中心站",title:"我在南京地铁二号线上加了一站",src:"麻客串香"},
 {id:"tanbar",img:"tanbar-scene-4.webp",alt:"探 Bar 万圣节活动当晚现场：南瓜灯、发光头饰与顾客背影",title:"趁夜色，大胆「鬼」混",src:"探Bar"}
];
// 列表、概览和目录共用项目索引。角色与状态只摘录已确认的经历。
var facts={
  cpa:["校园招生","社团协调、讲座组织与团报","个人招到十余名付费学员，团队约 50 名（回忆口径）","2019 活动影集"],
  sim:["校园卡推广","新生群运营、QQ 空间推广与渠道合作","团队及合作渠道合计约 500 张（回忆数据）","QQ 空间原帖"],
  metro:["门店空间设计","参与投资，设计店内一处空间","二号线灯箱已落地，保留「仙林中心」站名","门店实拍"],
  tanbar:["万圣节活动","参与活动策划","活动已举办，有海报、传播记录和现场实拍","现场实拍"]
};
$("#market-list").innerHTML=MARKET.map(function(m){
  var f=facts[m.id];
  return '<button class="proj-card" data-open="'+m.id+'">'
    +'<span class="cov"><img src="'+resolveImage(m.img)+'" alt="'+esc(m.alt)+'"'+(m.pos?' style="object-position:'+m.pos+'"':"")+'></span>'
    +'<h2>'+esc(m.title)+'</h2><span class="src"><b>'+m.src+'</b> · '+f[0]+'　/　'+f[1]+'</span>'
    +'<span class="outcome">'+f[2]+'</span></button>';
}).join("");
function overview(id){
  var m=MARKET.find(function(x){return x.id===id}),f=facts[id];
  return '<section class="overview"><div class="status">'+m.src+' · '+f[0]+'</div>'
    +'<h2>'+esc(m.title)+'</h2><dl><dt>我的角色</dt><dd>'+f[1]+'</dd>'
    +'<dt>项目结果</dt><dd>'+f[2]+'</dd></dl>'
    +'<button class="jump" data-scroll-to="proof-'+id+'">查看'+f[3]+' ↓</button></section>';
}
