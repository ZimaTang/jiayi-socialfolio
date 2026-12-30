"use strict";
/* ===== 详情 ===== */
function virtualPost(p){
  var slides=p.imgs.map(function(im){
    return '<figure'+(im[2]?' class="ticket"':'')+'><img src="'+resolveImage(im[0])+'" alt="'+esc(im[1])+'"></figure>';}).join("");
  var dots=p.imgs.length>1?'<div class="car-dots" aria-label="切换图片">'
    +p.imgs.map(function(_,i){return '<button data-slide="'+i+'" aria-label="第 '+(i+1)+' 张图"><i class="'+(i===0?"on":"")+'"></i></button>'}).join("")+"</div>":"";
  var comments=p.comments.map(function(c){
    return '<div class="comment"><span class="ava" aria-hidden="true">'+esc(c.name.charAt(0))+"</span>"
      +'<span><span class="cn">'+esc(c.name)+"</span>"
      +'<span class="ct" style="display:block">'+esc(c.text)+"</span>"
      +(c.reply?'<span class="reply-line" style="display:block">↳ '+esc(c.reply)+"</span>":"")
      +"</span></div>";}).join("");
  return '<div class="post-author"><span class="ava" aria-hidden="true">'+esc(p.author.charAt(0))+"</span>"
    +'<span><span class="nm" style="display:block">'+esc(p.author)+'</span><span class="sub">'+esc(p.authorSub)+"</span></span>"
    +'<span class="vbadge">模拟</span></div>'
    +'<div class="carousel" data-carousel>'+slides+"</div>"+dots
    +"<h2>"+esc(p.title)+"</h2>"
    +paras(p.body)
    +'<div class="post-tags">'+esc(p.tags)+"</div>"
    +(p.drink?'<button class="coffee-order-link" data-same="'+p.drink+'"><span>'+coffeeCaption(p.drink)+'</span><b>点同款 →</b></button>':"")
    +'<div class="comments"><div class="c-head">模拟评论</div>'+comments+"</div>";
}
