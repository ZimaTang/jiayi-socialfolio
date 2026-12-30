"use strict";
function projectLinks(){return PROJECTS.map(function(p){return linkRow(p.goOpen,p.title)}).join("")}
function marketLinks(){return MARKET.map(function(m){return linkRow(m.id,m.src,facts[m.id][0])}).join("")}
function chatLinks(){return CHATS.map(function(c){return linkRow("chat-"+c.id,c.name,chatMeta[c.id][0])}).join("")}
DETAILS.directory={title:"项目目录",html:function(){
  return '<div class="directory"><h3>创意策划</h3>'+projectLinks()
    +'<h3>商业实践</h3>'+marketLinks()
    +'<h3>AI 与业务实践</h3>'+chatLinks()
    +'<h3>独立创意</h3>'+(IDEAS.length?IDEAS.map(function(x){return linkRow(x.id,x.title)}).join(""):'<div class="status">暂无公开提案</div>')
    +'<h3>内容运营</h3>'+linkRow("note-FG","双账号选题复盘")
    +'<button class="link-row" data-accounts>北理汤某某 / 汤某某<span>›</span></button></div>';
}};
