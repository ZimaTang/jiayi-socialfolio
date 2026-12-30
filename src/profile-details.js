"use strict";
Object.assign(DETAILS,{
 "resume":{title:"汤家义 · 简历",html:function(){
   return "<h2>汤家义</h2>"
   +'<div class="sub-h">教育经历</div>'
   +'<div class="resume-sec"><h3>北京理工大学　数据科学 · 硕士在读</h3><div class="when">2025.09 – 预计 2028.06</div></div>'
   +'<div class="resume-sec"><h3>南京财经大学　金融数学 · 本科</h3><div class="when">2017.09 – 2021.06</div></div>'
   +'<div class="sub-h">实习经历</div>'
   +'<div class="resume-sec"><h3>猎聘　企业业务部 · 商业运营策略中心</h3><div class="when">AI 效能运营实习生 · 2026.11 起</div>'
   +paras(["评审渠道首通话术，整理 47 个渠道的沟通方案。参与企微 AI 销售辅助策略优化，交付 4 项建议和验收标准。"])+"</div>"
   +'<div class="resume-sec"><h3>浪潮计算机科技有限公司　产品营销实习生 · 政企 PC</h3><div class="when">2026.08 – 2026.11</div>'
   +paras(["整理教育市场资料，对比四家厂商的产品。按机型和 CPU 路线拆解经营数据，制作经营分析 PPT 并在周会上汇报。"])+"</div>"
   +'<div class="sub-h">代表项目</div>'+projectLinks()+chatLinks()
   +'<div class="sub-h">能力与工具</div>'
   +paras(["用户洞察 / 创意与商业化 / 数据分析与AI应用","Skill 迭代、Figma 交互原型、经营分析 PPT"])
   +'<div class="sub-h">其他实践</div>'+marketLinks()+linkRow("note-FG","双账号内容运营 · 选题复盘")
   +'<div class="sub-h">我的故事</div>'
   +paras(["本科时，我在自己建的新生群里定了条规矩，不准发广告。那年我正好在卖校园卡。",
     "毕业后，我在仙林投资了一家串串店。考了五次研才到北理。现在我在小红书写备考经历，也写学校里的新鲜事。"]);}},
});
Object.keys(NOTES).forEach(function(k){
  var n=NOTES[k];
  DETAILS["note-"+k]={title:(k==="FG"?"选题复盘":"笔记详情"),html:function(){
    var h="<h2>"+esc(n.title)+'</h2><div class="status">'+esc(n.acct)+"</div>";
    if(n.img)h+=fig(n.img,n.alt,"");
    else h+='<div class="cover-text '+n.cover+'" style="margin-bottom:8px">'+esc(n.coverText||n.title)+"</div>"
      +'<div class="data-row">作品集整理版</div>';
    if(k==="FG"){
      h+='<div class="data-row">北理汤某某《2026年12月11日，值得北理人纪念的一天》　12,318 浏览 · ♡ 177</div>'
        +'<div class="data-row">汤某某《都快2027年了，北理吃饭终于不用带卡了》　4,998 浏览 · ♡ 72</div>';
    }else{
      h+='<div class="data-row">'+n.views+" 浏览 · ♡ "+n.likes+"</div>";
    }
    if(n.note)h+='<div class="sub-h" style="font-size:13px;color:#a07a4e;letter-spacing:.06em">创作手记</div>'+paras(n.note);
    return h;
  }};
});
