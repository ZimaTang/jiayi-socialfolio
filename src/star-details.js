"use strict";
Object.assign(DETAILS,{
 "star-activity":{title:"活动详情",sub:"个人策划 · 未发布",html:function(){
   var p=PROJECTS.find(function(x){return x.id==="star"});
   return '<h2 class="hero-title serif">'+esc(p.title)+'</h2>'
   +'<div class="hero-sub">请各位球星，从员工通道入场。</div>'
   +'<button class="jump" data-open="storyboard">查看《23:24｜等我呢。》分镜 →</button>'
   +'<div class="sub-h">活动介绍</div>'
   +fig("hero-corridor-b.webp","球星通道：主角穿白色3号球衣与右侧球迷击掌，记分牌显示23:24，HOME与AWAY分列两侧，墙面标识球星通道","","full")
   +'<div class="launch">'
   +paras(["有人的球员通道在球馆里。\n有人的在医院、后厨、工地，或者一辆货车的驾驶室里。",
     "每天到了某个时间，你会脱下工作服，换上球衣。",
     "有时候已经很晚了。",
     "但没关系，有人在等你。",
     "拍下你从下班到上场的那一分钟。",
     "让我们看看，你的球星通道在哪里。"]).replace(/\n/g,"<br>")
   +"</div>"
   +'<div class="sub-h">创意洞察</div>'+paras(p.plan.slice(0,3))
   +'<div class="sub-h">参与机制</div>'
   +paras(["拍下你从下班到上场的那一分钟，带话题 #我的球星通道 发布。"])
   +'<div class="sub-h">宣传片分镜</div>'
   +'<button class="film-wrap" data-open="storyboard" aria-label="查看《23:24｜等我呢。》宣传片分镜">'
   +'<img src="'+resolveImage("draft-storyboard.webp")+'" alt="《23:24｜等我呢。》分镜：医院走廊与红钟">'
   +'<span class="play" aria-hidden="true">查看分镜</span></button>'
   +'<div class="film-cap"><span class="ft">《23:24｜等我呢。》</span><span class="fs">宣传片 · 分镜</span></div>'
   +'<div class="sub-h">执行方案</div>'+paras(p.plan.slice(3))
   +'<div class="sub-h">相关物料 · 线下折板墙</div>'
   +fig("note-prism.webp","双面折板墙创意示意：走过时身份由员工变为球星","")
   +'<div class="wall-cap"><span>左边走是上班，右边走是上场。</span><span>创意示意</span></div>';}},
 "storyboard":{title:"23:24｜等我呢。",html:function(){
   return '<span class="tag">宣传片分镜</span><h2>23:24｜等我呢。</h2>'
   +'<div class="status">26 秒分镜 · 未实拍</div>'
   +fig("note-hospital.webp","医院走廊，墙上红钟显示 23:24","分镜示意 · 未实拍")
   +'<div class="shot"><b>00–08 秒</b>　同事问小鸟，“这么晚了还去啊？”他摘下口罩，笑着回了句“等我呢。”</div>'
   +'<div class="shot"><b>08–11 秒</b>　更衣走廊的灯暗下来。绿色出口牌上方，红钟从 23:21 跳到 23:22。</div>'
   +'<div class="shot"><b>11–22 秒</b>　小鸟穿着白色 3 号球衣，左手拎包，走过护士站，右手和同事击掌。响起两声运球声。</div>'
   +'<div class="shot"><b>22–26 秒</b>　他推门出去。门关上，镜头向上摇，红钟从 23:22 跳到 23:24。切黑。</div>';}},
 "laomi":{title:"笔记详情",html:function(){return virtualPost({
   author:"老米",authorSub:"活动参与者 · 虚拟角色",
   imgs:[["note-truck.webp","货车副驾座位上的篮球，窗外是落日"],["note-entrance.webp","夜晚建筑外墙上亮着「球星通道」招牌示意"]],
   title:"我的队友常年坐副驾",
   body:["跑长途有个习惯，副驾得坐个人。",
         "它跟我跑过江苏、安徽、浙江。",
         "不会帮我看导航，也从来没替我开过一分钟。",
         "但是每次卸完货，我都得带它下去玩一会儿。",
         "今天入场时间，19:40。"],
   tags:"#我的球星通道",
   comments:[
     {name:"夜班的",text:"19:40入场，比我下班还早。",reply:"老米：它比我守时。"},
     {name:"打球的厨子",text:"副驾这位，球衣呢？",reply:"老米：它负责坐镇。"}]});}},
 "prism":{title:"笔记详情",html:function(){return virtualPost({
   author:"汤家义",authorSub:"活动发起人 · 线下折板墙构想",
   imgs:[["note-prism.webp","双面折板墙提案示意"],["note-hospital.webp","医院走廊，墙上红钟显示 23:24"]],
   title:"这面墙，走两步就换了个身份",
   body:["从一侧走过，看见的是职业和「员工通道」。再往前走两步，同一个人换上球衣，牌子也变成了「球星通道」。",
         "我想把这面折板墙放在球场外。你不用换衣服，走过去，身份就换了。"],
   tags:"#我的球星通道 #线下构想",
   comments:[
     {name:"老米",text:"那我开车路过，算不算已经入场了？",reply:"汤家义：你得下车走两步。仪式感不能省。"},
     {name:"夜班的",text:"墙上那个钟为什么是 23:24？",reply:"汤家义：23:22 跳到 23:24，像记分牌上进了个两分球。"}]});}},
 "entrance":{title:"笔记详情",html:function(){return virtualPost({
   author:"汤家义",authorSub:"活动发起人 · 发起帖",
   imgs:[["note-entrance.webp","夜晚建筑外墙上亮着「球星通道」招牌示意"],["note-truck.webp","货车副驾座位上的篮球，窗外是落日"]],
   title:"拍下你入场的那一分钟",
   body:["从工位到电梯，从驾驶室到球场，从护士站到那扇门。",
         "带上你的入场时间和 #我的球星通道，让我看看你从哪儿上场。"],
   tags:"#我的球星通道",
   comments:[
     {name:"打球的厨子",text:"入场时间写收档时间，还是到球场的时间？",reply:"汤家义：写你推开那扇门的时间。那一刻你已经是球星了。"}]});}},
});
