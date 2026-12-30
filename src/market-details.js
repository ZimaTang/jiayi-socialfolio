"use strict";
Object.assign(DETAILS,{
 "cpa":{title:"中公财经",flush:true,html:function(){
   var steps=[
     ["学院社团协调","先找到能把学生聚起来的社团和学院渠道。"],
     ["讲座组织","组织5–6场职业规划讲座，现场讲清考证路径。"],
     ["降低尝试门槛","免费领取初级会计网课，先体验再决定。"],
     ["团报组班","组起2个CPA班、1个ACCA班。"]
   ];
   return overview("cpa")
   +'<div class="sub-h">当时的选择</div>'
   +paras(["面前坐着一群大学生。有人想考证，有人甚至还不知道CPA是什么。"])
   +paras(["先送一套初级会计网课，让还没想清楚的人先学起来；再用团报，把一个人报名变成一群人一起报名。"])
   +'<div class="step-list">'
   +steps.map(function(s){
     return '<div class="st-row"><div class="st-t">'+esc(s[0])+'</div><div class="st-c">'+esc(s[1])+"</div></div>";
   }).join("")+"</div>"
   +'<div class="sub-h" id="proof-cpa">2019 活动影集</div>'
   +'<div class="album">'
   +fig("cpa-room.webp","中公财经讲座全景","讲座全景")
   +fig("cpa-table.webp","中公财经小组讨论","小组讨论")
   +fig("cpa-group.webp","中公财经活动横幅与合影","合影")
   +fig("cpa-outdoor.webp","中公财经户外横幅","户外横幅")
   +"</div>"
   +'<p class="src-note">影集含夏令营活动照片，仅作当年活动记录。</p>';}},
 "sim":{title:"中国移动",html:function(){
   return overview("sim")
   +'<div class="qq-card">'
   +'<div class="qq-top"><span class="qq-ava" aria-hidden="true">新</span>'
   +'<span><span class="qq-name" style="display:block">2018级新生群</span>'
   +'<span class="qq-count">群成员约2000人</span></span></div>'
   +'<div class="qq-lab">群公告</div>'
   +'<div class="qq-rule">禁止在群内发布广告。<br>禁止私聊推销。</div>'
   +'<div class="qq-src">依据当时经历整理</div></div>'
   +'<p class="qq-say">这两条规矩是我定的。<br>那年，我正好在卖校园卡。</p>'
   +'<div class="sub-h">迎新与渠道合作</div>'
   +paras(["开学迎新现场与渠道合作同步推进。"])
   +'<div class="qq-end">'
   +paras(["当时我把答疑和卖卡放在两个地方。\n群里解决新生的问题，自己的空间里发广告。",
     "想买卡的人可以来找我，不想买的人也可以继续留在群里。"]).replace(/\n/g,"<br>")
   +'</div><div class="sub-h" id="proof-sim">2018 · QQ 空间历史截图</div>'
   +'<figure class="long-shot"><img src="'+resolveImage("qq-mengxin1.webp")+'" alt="2018 年 QQ 空间原帖截图：「写给小萌新们」上半">'
   +'<img src="'+resolveImage("qq-mengxin2.webp")+'" alt="2018 年 QQ 空间原帖截图：「写给小萌新们」下半，二维码已打码">'
   +"<figcaption>《写给小萌新们》· 历史截图</figcaption></figure>"
   +'<div class="qq-post"><img src="'+resolveImage("qq-bingbang.webp")+'" alt="2018 年 5 月 15 日 QQ 空间原帖：冰棒广告，二维码与好友名单已打码">'
   +'<div class="qp-cap">2018.05.15 冰棒广告 · 681浏览 · 63赞</div></div>'
   +'<div class="qq-post"><img src="'+resolveImage("qq-kashen.webp")+'" alt="2018 年 7 月 12 日 QQ 空间原帖：《我不是卡神》，好友名单已打码">'
   +'<div class="qp-cap">2018.07.12《我不是卡神》· 479浏览 · 70赞</div></div>';}},
 "metro":{title:"麻客串香",html:function(){
   return overview("metro")
   +'<div class="metro-tabs" role="tablist" aria-label="构想与落地切换">'
   +'<button data-metro="concept" class="on" role="tab" aria-selected="true">最初的构想</button>'
   +'<button data-metro="real" role="tab" aria-selected="false">最后的落地</button></div>'
   +'<div class="metro-line"><div class="track"></div><div class="metro-stations">'
   +'<span class="stn"><span class="dot"></span><span class="nm">学则路</span></span>'
   +'<button class="stn" data-metro-toggle aria-label="点击切换站名：仙林中心与麻客串香">'
   +'<span class="star" id="metro-mark">★</span><span class="nm hot" id="metro-name">麻客串香</span></button>'
   +'<span class="stn"><span class="dot"></span><span class="nm">羊山湖</span></span>'
   +"</div></div>"
   +'<div class="metro-state-cap"><span id="metro-state">最初的构想</span><span id="metro-src">AI复原</span></div>'
   +'<p class="metro-q">如果一家店，能成为大学四年里的一站呢？</p>'
   +paras(["在仙林读了四年书，毕业后把店开回仙林大学城。客人大多是附近的学生，也有毕业后回来的人。对他们来说，仙林中心不只是一个站名。",
     "所以我选了南京地铁二号线。最初我想把「仙林中心」直接换成「麻客串香」，在学则路和羊山湖之间标一颗五角星。熟悉这条线的人，看到这里才会发现，多了一家自己吃过的店。",
     "最后装起来的灯箱保留了「仙林中心」，中间加了一块黑色电子屏，店名从屏幕上滚过去。"])
   +'<div class="sub-h" id="proof-metro">门店实拍</div>'
   +'<div id="metro-img-real">'+fig("metro-real.webp","麻客串香门店实拍：二号线灯箱保留仙林中心，中间黑色电子屏滚动店名","最后的落地 · 门店实拍")
   +fig("metro-wide.webp","麻客串香门店实拍全景，大吊灯带出空间","门店实拍")+"</div>"
   +'<div class="sub-h">构想复原</div>'
   +'<div id="metro-img-concept">'+fig("metro-concept.webp","原始构思复原：仙林中心被替换为麻客串香，红星标记站点","最初的构想 · AI复原")+"</div>";}},
 "tanbar":{title:"探Bar",flush:true,html:function(){
   return overview("tanbar")
   +'<div class="hero-sub">探Bar万圣节 · 2019.10.31–11.02 · 南京大成名店三楼</div>'
   +'<div class="sub-h">活动前</div>'
   +'<div class="tanbar-pair">'
   +fig("tanbar-poster.webp","探Bar 万圣节原始海报，二维码已打码","活动海报")
   +fig("tanbar-moments.webp","探Bar 万圣节朋友圈传播截图，头像、昵称与二维码已打码","朋友圈传播")
   +"</div>"
   +'<div class="sub-h">活动中 · 活动机制（抽奖结果未核实）</div>'
   +paras(["活动持续三天，全场酒水8.5折。女生到店送一杯特调鸡尾酒，每桌消费满200元送果盘和小吃各一份。进店有发光牛角、手指灯，每晚抽一位幸运顾客送出神秘大礼。",
     "除了每晚抽一份大礼，我们还做了小程序抽奖。酒水有一定的毛利空间，我想把中奖机会留给更多人。奖品以酒水折扣为主，不设最低消费，当晚兑换。"])
   +'<div class="sub-h" id="proof-tanbar">活动现场</div>'
   +fig("tanbar-scene-4.webp","探 Bar 万圣节活动当晚现场全景：南瓜灯、发光头饰与顾客背影","","full")
   +'<div class="sub-h" style="font-size:15px">海报上的发光头饰，当晚戴在了客人头上</div>'
   +fig("tanbar-scene-3.webp","顾客与翅膀背景墙、万圣节装饰，发光头饰在现场","万圣节活动当晚 · 现场实拍")
   +fig("tanbar-scene-1.webp","红紫色灯光下的吧台、南瓜灯与空场布置","活动现场布置")
   +fig("tanbar-scene-5.webp","红色灯光下的顾客与桌面全景","万圣节活动当晚")
   +fig("tanbar-scene-2.webp","探 Bar 蓝色门头","探 Bar 门店");}},
});
