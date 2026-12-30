"use strict";
function coffeePost(n,order,body,comments){
  var note=PROJECTS.find(function(p){return p.id==="coffee"}).notes[n];
  return '<div class="coffee-post" data-orders="'+order.join(",")+'">'+virtualPost({
    author:note.author,authorSub:n===2?"活动发起帖 · 样片对照":"活动参与者 · 虚拟角色",
    imgs:order.map(function(i,j){
      var detail=note.cover==="ticket"&&j===0;
      return [COFFEE[i][0],detail?note.alt:coffeeAlt(i),detail];
    }),
    title:note.title,body:body,tags:"#点单即Prompt",comments:comments,drink:order[0]
  })+'</div>';
}
Object.assign(DETAILS,{
 "coffee-activity":{title:"活动详情",sub:"个人策划 · 未发布",html:function(){
   var p=PROJECTS.find(function(x){return x.id==="coffee"});
   return '<h2 class="hero-title serif">'+esc(p.title)+'</h2>'
   +'<div class="hero-sub">'+esc(p.sub)+'</div>'
   +'<button class="jump" data-open="coffee-storyboard">查看《你这张怎么点的？》分镜 →</button>'
   +'<div class="sub-h">活动介绍</div>'
   +paras(["小红书联合 AI 影像产品，把咖啡打卡笔记做成一张能点单的菜单。你点哪杯，照片里的店就变成哪杯。"])
   +coffeeMenu(PROJECTS[projIdx]===p&&faceP===1?(wide.matches?4:0):3)
   +'<div class="launch">'+paras(["「你这张怎么拍的？」","「大杯抹茶拿铁，多冰，打包。」","「那我也要一张。抹茶换橙C，店换我家楼下的。」"])+'</div>'
   +'<div class="sub-h">创意洞察</div>'+paras(p.plan)
   +'<div class="sub-h">参与机制</div>'
   +paras(["刷到喜欢的笔记，按下「点同款」，就能带走这杯的配方。上传一张你在任意一家咖啡店门口拍的照片，沿用这单，或者自己换一杯。",
     "你说的那句点单的话，就是 AI 的 Prompt。人、动作和机位都留下，身后的店装满你点的饮品，外面再套一只透明打包袋。连橱窗上的字都还认得出来。",
     "带 #点单即Prompt 发出成片和人像小票。下一位可以照着你的配方点，也可以和你拼一单，看看同一杯在两座城市里长什么样。"])
   +'<div class="sub-h">宣传片分镜</div>'
   +'<button class="film-wrap coffee-film" data-open="coffee-storyboard" aria-label="查看《你这张怎么点的？》宣传片分镜">'
   +coffeePhoto(0)+coffeePhoto(4)+'<span class="play" aria-hidden="true"><b>查看分镜</b></span></button>'
   +'<div class="film-cap"><span class="ft">《你这张怎么点的？》</span><span class="fs">宣传片 · 分镜</span></div>'
   +'<div class="sub-h">执行方案</div>'
   +paras(["第一批笔记请几位博主各点一杯，发出成片、原片和小票。话题页按饮品收录照片。同一杯抹茶拿铁往下翻，每张都是不同的人、不同的店。",
     "路过合作门店，海报上写着「想拍这张？进来点杯抹茶拿铁。」下单后，杯贴上的条形码关联预设的生成规则（Skill）和这杯的点单内容（Prompt）。取杯，去门口拍照，挑好照片再扫码上传。"])
   +'<div class="sub-h">相关物料 · 黑白热敏人像小票</div>'
   +'<div class="coffee-tickets">'+[3,4].map(function(i){return '<span class="ticket">'+coffeePhoto(i,true)+'</span>'}).join("")+'</div>'
   +'<div class="wall-cap"><span>同一个人，两张不同的单。</span><span>AI 样片局部</span></div>'
   +paras(["等照片生成时，手机屏幕上逐行「打印」一张小票。杯贴上原本放条形码的位置，慢慢印出刚才的你。小票贴在透明袋右侧，也能单独存下来，配着成片发小红书或朋友圈。"])
   +'<div class="sub-h">商业化可能性</div>'
   +paras(["可与咖啡品牌合作发起城市拼单「一人点一杯，把上海打包」。"]);}},
 "coffee-storyboard":{title:"你这张怎么点的？",html:function(){
   return '<span class="tag">宣传片分镜</span><h2>你这张怎么点的？</h2>'
   +'<div class="status">15 秒分镜 · 未实拍</div>'
   +'<div class="coffee-film">'+coffeePhoto(0)+coffeePhoto(3)+'</div>'
   +'<div class="shot"><b>00–03 秒</b>　女孩在咖啡店门口举起纸袋挡脸。快门一响，橱窗里的冰块浮了起来。</div>'
   +'<div class="shot"><b>03–07 秒</b>　「大杯抹茶拿铁，多冰，打包。」每说一个词，店面就变一点。最后两个字落下，透明袋把整家店兜住。</div>'
   +'<div class="shot"><b>07–11 秒</b>　热敏小票嗒嗒地往外走，纸上的女孩也举着袋子。镜头拉远，原来我们一直在看别人手机里的一篇笔记。</div>'
   +'<div class="shot"><b>11–15 秒</b>　手指按下「点同款」。画外音响起「我也要这张，换橙C。」画面切到另一家店，橙汁沿着玻璃漫上来。落版 #点单即Prompt。</div>';}},
 "coffee-order":{title:"笔记详情",html:function(){return coffeePost(0,[4,0],[
    "本来想照着收藏夹拍那张绿色的。站在柜台前想了想，我又不爱喝抹茶。",
    "那我点橙C美式会怎样？",
    "图二是原片。拍的时候还嫌门口那块小黑板碍事，结果店都打包了，它还在。"
  ],[{name:"小羊",text:"救命，这张到底怎么点的",reply:"大杯橙C美式，多冰，打包。最后两个字记得说！"},
     {name:"岛岛",text:"能借我这杯吗，我家楼下那家店的门刚好也是橙色的",reply:"快去，我想看！"}]);}},
 "coffee-receipt":{title:"笔记详情",html:function(){return coffeePost(1,[3,3,0],[
    "朋友问我，为什么连小票上都不愿意露脸。",
    "我才发现，刚才举纸袋挡脸那一下也被印出来了。连另一只手拎的袋子都有。",
    "整张发了小红书，小票单独拿去当头像了。"
  ],[{name:"一颗栗子",text:"所以比个耶的话小票上也有个耶？",reply:"下次咱俩一人比一半试试。"}]);}},
 "coffee-menu":{title:"笔记详情",html:function(){return coffeePost(2,[1,2,3,4,0],[
    "拿同一张照片试了四次，没换机位，只换了喝的。",
    "冰美式、冰拿铁、抹茶拿铁、橙C美式。最后一张是原片。",
    "我选第三张。你们呢？"
  ],[{name:"阿梨",text:"第四张！把整个下午都拍亮了。"},
     {name:"慢慢走",text:"我选冰拿铁，跟裤子好搭。",reply:"学到了，下次照着穿搭点。"}]);}},
});
