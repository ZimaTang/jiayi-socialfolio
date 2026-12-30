"use strict";
Object.assign(DETAILS,{
 /* 教育市场竞品分析：移出核心会话列表，原始内容保留 */
 "edu":{title:"浪潮 · 教育市场",html:function(){
   return '<div class="status">浪潮 · 教育市场</div>'
   +'<h2 style="font-size:18px">同一所学校，办公换机和智慧教室要分开准备两份方案</h2>'
   +paras(["实习期间，我整理了 18 项资料，围绕山东、四川的教育市场，对比了四家厂商的产品。教师办公换机和智慧教室建设，虽然都发生在学校，采购时要比较的东西却很不同。",
     "实习后我看了四川邛崃市第一中学校的两笔公开采购。一笔是 60 套台式机，另一笔是 66 套智慧黑板及配套设备、软件。",
     "我的判断是把办公电脑换新和教室整体建设分开写：一份先把单台电脑的要求列清楚，另一份先把整间教室里要配合使用的设备和软件列清楚。",
     "交付物为教育市场竞品矩阵；上面两份方案的拆法是实习后的个人复盘，不是当时已交付的方案。"]);}}
});
CHATS.forEach(function(c){
  DETAILS["chat-"+c.id]={title:c.name,sub:chatLabel(c),chat:true,html:function(){return chatHTML(c)}};
});
