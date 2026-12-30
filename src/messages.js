"use strict";
/* ===== 消息：五个项目会话（内容严格按设计稿范围） ===== */
var AVA={lie:"#faebe1",lang:"#e1ebfa",meal:"#e6f5e6"};
function bubL(ava,color,text){
  return '<div class="bubble-row"><span class="bava" style="background:'+color+'" aria-hidden="true">'+ava+'</span>'
    +'<span class="bubble">'+esc(text)+"</span></div>";
}
function bubR(text){
  return '<div class="bubble-row me"><span class="bava" aria-hidden="true">汤</span>'
    +'<span class="bubble">'+esc(text)+"</span></div>";
}
function stageDiv(id,text){return '<div class="stage-div" data-stage="'+id+'">'+esc(text)+"</div>"}
function pinMsg(text){return '<div class="pin-msg"><div class="pin-lab">置顶</div><div class="pin-t">'+esc(text)+"</div></div>"}
function attach(title,inner,wide){
  return '<div class="attach'+(wide?" wide":"")+'">'+(title?'<div class="at-t">'+esc(title)+"</div>":"")+inner+"</div>";
}
function kv(k,v){return '<div class="kv"><span class="k">'+esc(k)+'</span><span class="v">'+esc(v)+"</span></div>"}

var CHATS=[
 {id:"qiwei",name:"猎聘 · 企微AI销售助手",ava:"猎",color:AVA.lie,
  summary:"已完成70类客户异议规则升级，进一步适配企微沟通场景。",
  card:"背景：企微AI销售辅助。角色：规则审查、Skill迭代与场景适配。阶段：阶段交付。",
  pin:"让AI理解销售面对的客户和沟通场景。",
  stages:["阶段一 · 理解产品","阶段二 · 异议识别Skill升级","阶段三 · 从电话迁移到企微","阶段四 · 阶段交付"],
  key:["客户当前主动提出的问题，可能比历史异议更重要。","已合作客户咨询使用问题时，先处理当前问题。"],
  results:["异议识别Skill升级及映射表","企微适配性分析","新旧话术对照","四项优化建议及验收标准"],
  body:function(){
    var h=stageDiv("st-qiwei-0","阶段一 · 理解产品")
    +bubL("猎",AVA.lie,"历史客户沟通记录 → 客户异议识别 → 客户信息与合作状态 → 沟通建议 → 企微侧边栏")
    +bubR("我参与其中的规则审查、Skill迭代和场景适配。")
    +stageDiv("st-qiwei-1","阶段二 · 异议识别Skill升级")
    +attach("升级前后对比",
        kv("一级分类","9类 → 13类")+kv("子分类","34类 → 70类")
        +kv("原有子分类","保留34个")+kv("覆盖话术","169条有效记录"))
    +bubR("检查既有规则覆盖，整理缺失分类，补充识别规则，维护映射关系，核对输出格式与跨文件一致性。")
    +attach("异议识别 · 脱敏示意",
        '<div class="flow">客户原话（脱敏）→ 异议分类 → 对应沟通建议</div>'
        +'<div class="src-note" style="margin-top:8px">示意结构，不含真实客户沟通记录。</div>')
    +stageDiv("st-qiwei-2","阶段三 · 从电话迁移到企微")
    +bubL("猎",AVA.lie,"沟通场景划分")
    +bubL("猎",AVA.lie,"客户合作状态")
    +bubL("猎",AVA.lie,"沟通内容优先级")
    +bubL("猎",AVA.lie,"话术表达形式")
    +bubR("联系时间无法完全代表客户的合作关系。")
    +bubR("客户当前主动提出的问题，可能比历史异议更重要。")
    +bubR("电话中的完整话术，不一定适合企微异步沟通。")
    +bubR("已合作客户咨询使用问题时，先处理当前问题。")
    +attach("企微侧边栏适配 · 概念示意",
        '<div class="compare2">'
        +'<div class="cmp"><div class="cmp-t">适配前</div><div class="item">历史异议优先</div><div class="item">完整电话话术</div><div class="item">按联系时间排序</div></div>'
        +'<div class="cmp after"><div class="cmp-t">适配后</div><div class="item">当前问题优先</div><div class="item">短句异步表达</div><div class="item">按合作状态区分</div></div>'
        +"</div>",true)
    +stageDiv("st-qiwei-3","阶段四 · 阶段交付")
    +bubR("异议识别Skill升级及映射表、企微适配性分析、新旧话术对照、四项优化建议及验收标准。");
    return h;
  }},
 {id:"contract",name:"浪潮 · 合同审核Skill",ava:"浪",color:AVA.lang,
  summary:"一个多出来的0，让我重新设计了审核通过的条件。",
  card:"浪潮实习期间主动提出并创建的个人实践。需求与改进由我推动，AI辅助规则规范化、流程化及实现。",
  pin:"怎样让AI对自己的审核结论负责。",
  stages:["第一阶段 · 发现重复工作","第二阶段 · 第一版Skill","第三阶段 · 一个多出来的0","第四阶段 · 继续迭代","第五阶段 · 最终成果"],
  key:["关键字段缺乏对应来源时，标记关键未验证，不能直接判断通过。","我最初想让AI帮我检查合同。后来花了更多时间，规定它在什么情况下不能说审核通过。"],
  results:["审核流程","版本迭代记录","脱敏审核结果示意"],
  body:function(){
    return stageDiv("st-contract-0","第一阶段 · 发现重复工作")
    +bubL("浪",AVA.lang,"合同、订单、中标通知书和其他佐证材料之间，要反复核对编号、主体、金额、数量。")
    +bubR("做了几次以后，我发现很多检查都有固定的规则。既然每次都在重复相似的动作，能不能把这些规则交给AI执行？")
    +stageDiv("st-contract-1","第二阶段 · 第一版Skill")
    +bubR("把人工审核要求、历史审核意见和业务规则，整理成可重复执行的审核流程。")
    +stageDiv("st-contract-2","第三阶段 · 一个多出来的0")
    +attach("合成案例",
        '<div class="at-lab">申请材料</div><div class="code">HT-2026-00128</div>'
        +'<div class="at-lab" style="margin-top:14px">佐证合同</div>'
        +'<div class="code">HT-2026-00<mark class="diff">0</mark>128</div>'
        +'<div class="src-note" style="margin-top:10px">合成示例 · 编号差异已标出</div>',true)
    +bubL("浪",AVA.lang,"编号被读取了，但没有完成业务正确性核验。")
    +bubR("字段是否存在")
    +bubR("是否正确读取")
    +bubR("是否有对应材料支持其正确性")
    +bubR("关键字段缺乏对应来源时，标记关键未验证，不能直接判断通过。")
    +stageDiv("st-contract-3","第四阶段 · 继续迭代")
    +bubR("逐页覆盖记录")
    +bubR("每个签章位置单独审核")
    +bubR("跨文件一致性检查")
    +bubR("关键编号逐字符核验")
    +bubR("保留原文依据和异常标记")
    +bubR("高风险内容重点复核")
    +bubR("平衡可靠性与重复读取成本")
    +stageDiv("st-contract-4","第五阶段 · 最终成果")
    +attach("审核流程",
        '<div class="flow">逐页覆盖 → 字段读取 → 跨文件核验 → 异常标记 → 高风险复核</div>'
        +'<div class="src-note" style="margin-top:8px">脱敏示意，不含真实合同与客户信息。</div>')
    +bubR("我最初想让AI帮我检查合同。后来花了更多时间，规定它在什么情况下不能说审核通过。");
  }},
 {id:"meal",name:"AI套餐经营助手",ava:"套",color:AVA.meal,ptag:"个人项目",
  summary:"从一次不划算的外卖订单，到一个商家端产品原型。",
  card:"个人AI产品设计与原型实践。虚拟数据演示，尚未接入真实外卖平台。",
  pin:"从个人体验，到商家经营决策工具。",
  stages:["第一阶段 · 一次外卖订单","第二阶段 · 重新定义问题","第三阶段 · 商家交流与需求质疑","第四阶段 · 产品原型","第五阶段 · AI和规则的分工","第六阶段 · 已有成果"],
  key:["任务导向首页主动提示经营机会，直接展示值得处理的事，保留推荐依据，支持商家自主复核。"],
  results:["PRD","Figma交互原型","虚拟数据演示"],
  body:function(){
    return stageDiv("st-meal-0","第一阶段 · 一次外卖订单")
    +bubR("有一次点外卖，我发现同一家店点两份餐，用完优惠券以后反而不划算。想要更合适的价格，有时候甚至需要拆单，或者换个平台再点一次。")
    +stageDiv("st-meal-1","第二阶段 · 重新定义问题")
    +bubL("套",AVA.meal,"商家应该做什么套餐？为什么选这个组合？价格是否合理？上线后是否值得继续？")
    +stageDiv("st-meal-2","第三阶段 · 商家交流与需求质疑")
    +bubL("套",AVA.meal,"平台业务人员已经能给经营建议，商家为什么还需要这个工具？")
    +bubL("套",AVA.meal,"商家觉得问题在位置和口味时，为什么会打开套餐分析页？")
    +bubR("任务导向首页主动提示经营机会，直接展示值得处理的事，保留推荐依据，支持商家自主复核。")
    +stageDiv("st-meal-3","第四阶段 · 产品原型")
    +bubR("经营机会发现 → 目标确认 → 引流/均衡/利润三方案比较 → 价格与贡献毛利测算 → 库存活动风险检查 → 模拟上线 → 阶段复盘。")
    +stageDiv("st-meal-4","第五阶段 · AI和规则的分工")
    +bubR("AI做需求理解、候选组合、解释理由与不确定性；规则管价格、毛利约束、风险与发布条件。商家最终确认。")
    +stageDiv("st-meal-5","第六阶段 · 已有成果")
    +bubR("PRD、Figma交互原型、虚拟数据演示。我负责创意、方向、取舍、流程与验收，AI Coding工具辅助工程实现。");
  }},
 {id:"firstcall",name:"猎聘 · 首通开场白",ava:"猎",color:AVA.lie,
  summary:"复评128条首通记录，重新梳理47个渠道的开场方式。",
  card:"复评128条首通记录，涉及47个二三级获客渠道。",
  pin:"同一个产品，不同渠道进来的客户，第一句话应该怎么说。",
  stages:["第一阶段 · 理解渠道","第二阶段 · 对照真实销售沟通","第三阶段 · 代表性案例","第四阶段 · 评审原则的变化","第五阶段 · 交付"],
  key:["只有真实存在承接问题时才修改；需要个体信息才能成立的表达，放到后续沟通。","做到最后，我发现有些开场白最好的修改方案，就是保留原来的说法。"],
  results:["原稿与修订稿对照","适用条件","渠道差异","阶段性交付"],
  body:function(){
    return stageDiv("st-firstcall-0","第一阶段 · 理解渠道")
    +bubL("猎",AVA.lie,"客户从不同渠道进入，关注点和初始诉求可能不同。")
    +stageDiv("st-firstcall-1","第二阶段 · 对照真实销售沟通")
    +bubR("把渠道页面、客户来意、原始推荐开场白和优秀销售的表达特点放在一起对照。")
    +stageDiv("st-firstcall-2","第三阶段 · 代表性案例")
    +bubL("猎",AVA.lie,"客户通过询价入口进入。")
    +attach("脱敏情境示意",
        '<div class="at-lab">原有方式示意</div><div class="quote">您好，请问您目前主要招聘什么岗位？</div>'
        +'<div class="at-lab" style="color:var(--red)">调整方向示意</div>'
        +'<div class="quote">您好，我先给您介绍一下收费方式。具体报价还需要确认您这边的招聘需求。</div>',true)
    +stageDiv("st-firstcall-3","第四阶段 · 评审原则的变化")
    +bubR("只有真实存在承接问题时才修改；需要个体信息才能成立的表达，放到后续沟通。")
    +bubL("猎",AVA.lie,"47个渠道中，24条未新增表达。（离线复评记录）")
    +stageDiv("st-firstcall-4","第五阶段 · 交付")
    +bubR("原稿与修订稿对照、适用条件、渠道差异，阶段性交付。")
    +bubR("做到最后，我发现有些开场白最好的修改方案，就是保留原来的说法。");
  }},
 {id:"ops",name:"浪潮 · 政企PC经营分析",ava:"浪",color:AVA.lang,
  summary:"当月待发货量下降，在手订单待发货量却上升了。",
  card:"数据整理及经营分析：Forecast、Pipeline、订单、发货、库存。",
  pin:"哪些变化值得在周会上讲。",
  stages:["第一阶段 · 周会准备","第二阶段 · 发现指标差异","第三阶段 · 数据拆解","第四阶段 · 经营周会汇报"],
  key:["核对底表与更新时间，确认统计口径，区分当月与全部在手订单，再按产品、机型、CPU路线拆分。"],
  results:["脱敏经营分析PPT示意","已确认变化 / 仍需核实的原因 / 后续关注事项"],
  body:function(){
    return stageDiv("st-ops-0","第一阶段 · 周会准备")
    +bubL("浪",AVA.lang,"Forecast、Pipeline、订单、发货、库存，经营数据先整理到一处。")
    +stageDiv("st-ops-1","第二阶段 · 发现指标差异")
    +bubL("浪",AVA.lang,"当月待发货量正在下降。")
    +bubL("浪",AVA.lang,"全部在手订单的待发货量却在上升。")
    +stageDiv("st-ops-2","第三阶段 · 数据拆解")
    +bubR("核对底表与更新时间，确认统计口径，区分当月与全部在手订单，再按产品、机型、CPU路线拆分。")
    +attach("统计范围切换 · 趋势示意",
        '<div class="trend-row"><span class="tl">当月待发货</span>'
        +'<svg width="130" height="34" viewBox="0 0 130 34" aria-hidden="true"><polyline points="4,8 55,14 96,28 126,30" fill="none" stroke="#5a96e6" stroke-width="3" stroke-linecap="round"/></svg>'
        +'<span class="arrow" style="color:#5a96e6">↓</span></div>'
        +'<div class="trend-row"><span class="tl">全部在手订单待发货</span>'
        +'<svg width="130" height="34" viewBox="0 0 130 34" aria-hidden="true"><polyline points="4,28 55,22 96,10 126,6" fill="none" stroke="#ff2442" stroke-width="3" stroke-linecap="round"/></svg>'
        +'<span class="arrow" style="color:var(--red)">↑</span></div>'
        +'<div class="src-note">仅展示趋势与口径关系。</div>',true)
    +stageDiv("st-ops-3","第四阶段 · 经营周会汇报")
    +attach("经营分析PPT · 脱敏示意",
        '<div class="ppt-rows"><div class="pr">已确认的变化</div><div class="pr">仍需核实的原因</div><div class="pr">后续关注事项</div></div>',true)
    +bubR("没确认的原因，不在会上写成结论。");
  }}
];
function chatById(id){for(var i=0;i<CHATS.length;i++)if(CHATS[i].id===id)return CHATS[i];return null}
var chatMeta={
  qiwei:["实习项目","已完成70类客户异议规则升级"],
  firstcall:["实习项目","方案已交付，页面设计中，尚未确认上线"],
  contract:["实习期间的个人实践","审核流程与版本迭代 · 合成案例演示"],
  ops:["实习项目","制作经营分析 PPT 并在周会上汇报"],
  meal:["个人项目","产品原型 · PRD、Figma 交互原型与虚拟数据演示"]
};
CHATS=["qiwei","firstcall","contract","ops","meal"].map(chatById);
// 结果只链接到本页已有材料或阶段，不生成外部附件路径。
var samples={
  qiwei:[1,"升级前后对比"],firstcall:[2,"脱敏情境示意"],contract:[4,"审核流程"],
  ops:[3,"经营分析 PPT 示意"],meal:[3,"产品原型流程"]
};
function chatHTML(c){
  var sample=samples[c.id];
  var chips=c.stages.map(function(s,i){
    return '<button data-stage-jump="st-'+c.id+"-"+i+'">'+esc(s.split(" · ")[1]||s)+"</button>";
  }).join("");
  return '<div class="chat-body"><div class="proj-card2"><div class="pc-t">项目名片</div>'
    +'<div class="pc-b">'+esc(c.card)+'</div><div class="delivery">'+chatMeta[c.id][1]+'</div>'
    +'<div class="actions"><button data-stage-jump="results">查看成果 ↓</button>'
    +'<button data-stage-jump="st-'+c.id+'-0">查看过程 ↓</button></div></div>'
    +pinMsg(c.pin)+'<div class="stage-chips" aria-label="按阶段跳转">'+chips+"</div>"
    +c.body()+'<section class="results" data-stage="results"><h3>项目成果</h3><ul>'
    +c.results.map(function(item){return '<li>'+esc(item)+'</li>'}).join("")+'</ul>'
    +'<button class="jump" data-stage-jump="st-'+c.id+'-'+sample[0]+'">查看'+sample[1]+' ↑</button>'
    +'<h3>关键判断</h3>'+paras(c.key)
    +'<button class="jump" data-stage-jump="top">返回项目名片 ↑</button></section></div>';
}
function chatLabel(c){return chatMeta[c.id][0]+" · 本人工作复盘"}
var selChat="qiwei", paneOffsets={};
function renderMsgList(){
  $("#msg-list").innerHTML=CHATS.map(function(c){
    return '<button class="msg-row'+(c.id===selChat?" sel":"")+'" data-chat="'+c.id+'" aria-label="'+esc(c.name)+'">'
      +'<span class="ava" style="background:'+c.color+'" aria-hidden="true">'+c.ava+'</span>'
      +'<span class="tx"><span class="nm">'+esc(c.name)+(c.ptag?'<span class="ptag">'+esc(c.ptag)+"</span>":"")+"</span>"
      +'<span class="sm">'+esc(c.summary)+"</span></span></button>";
  }).join("");
}
function renderMsgPane(){
  var pane=$("#msg-pane"),c=chatById(selChat);
  if(!wide.matches){pane.replaceChildren();return;}
  pane.innerHTML='<div class="pane-head"><div class="pt">'+esc(c.name)+'</div>'
    +'<div class="ps">'+chatLabel(c)+'</div></div>'+chatHTML(c);
  pane.scrollTop=paneOffsets[selChat]||0;
}
$("#msg-list").addEventListener("click",function(e){
  var b=e.target.closest("[data-chat]");
  if(!b)return;
  var id=b.dataset.chat;
  if(!wide.matches){openDetail("chat-"+id);return;}
  if(id===selChat){$("#msg-pane").scrollTop=0;return;}
  visit("messages",[],id);
});
