"use strict";
/* 独立提案使用各自的详情 id，无成稿时只保留栏目。 */
var IDEAS=[];
$("#if-page").innerHTML='<div class="if-head"><h1 class="serif">如果……</h1>'
  +'<p class="status">个人创意提案 · 尚未落地</p>'
  +(IDEAS.length?IDEAS.map(function(x){return linkRow(x.id,x.title)}).join(""):'<p class="empty">暂无公开提案</p>')+'</div>';
