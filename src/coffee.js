"use strict";
/* 一张街拍、四种点单。所有入口共用一组样片和对应的热敏小票。 */
var COFFEE=[
  ["coffee-original.webp","原片","ORIGINAL"],
  ["coffee-americano.webp","冰美式","ORDER #001"],
  ["coffee-latte.webp","冰拿铁","ORDER #002"],
  ["coffee-matcha.webp","抹茶拿铁","ORDER #003"],
  ["coffee-orange.webp","橙C美式","ORDER #004"]
];
function coffeeCaption(i){
  return i ? "大杯"+COFFEE[i][1]+"，多冰，打包。" : "门口拍的那张照片";
}
function coffeeAlt(i){
  return i ? "打卡照里的店铺变成整杯"+COFFEE[i][1]+"，透明袋右侧贴着黑白人像小票" : "蓝衬衫女孩站在咖啡店门口，举起纸袋挡住脸";
}
function coffeePhoto(i,detail){
  return '<img src="'+resolveImage(COFFEE[i][0])+'" alt="'+(detail?COFFEE[i][1]+"人像小票特写":coffeeAlt(i))+'">';
}
function coffeePair(a,b,back){
  function frame(i){return '<span class="coffee-frame">'+coffeePhoto(i)+'<small>'+COFFEE[i][1]+'</small></span>'}
  return '<span class="coffee-pair '+(back?'face-b':'face-a')+'"'+(back?' id="face-b"':'')+'>'+frame(a)+frame(b)+'</span>';
}
function coffeeMenu(selected){
  return '<div class="coffee-order" role="group" aria-label="点单切换样片">'
    +COFFEE.map(function(c,i){return '<button data-drink="'+i+'" aria-pressed="'+(i===selected)+'">'+c[1]+'</button>'}).join("")
    +'</div><figure class="coffee-demo">'+coffeePhoto(selected)
    +'<figcaption aria-live="polite"><span>'+coffeeCaption(selected)+'</span><code>'+COFFEE[selected][2]+'</code></figcaption></figure>';
}
function showDrink(i){
  var demo=$(".coffee-demo");
  if(!demo||!COFFEE[i])return;
  $$(".coffee-order button").forEach(function(b){b.setAttribute("aria-pressed",String(Number(b.dataset.drink)===i))});
  $("img",demo).src=resolveImage(COFFEE[i][0]);
  $("img",demo).alt=coffeeAlt(i);
  $("figcaption span",demo).textContent=coffeeCaption(i);
  $("code",demo).textContent=COFFEE[i][2];
}
