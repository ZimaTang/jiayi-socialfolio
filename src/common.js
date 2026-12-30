"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function paras(a){return a.map(function(p){return "<p>"+esc(p)+"</p>"}).join("")}
function fig(src,alt,cap,cls){return '<figure'+(cls?' class="'+cls+'"':"")+'><img src="'+resolveImage(src)+'" alt="'+esc(alt)+'">'+(cap?"<figcaption>"+esc(cap)+"</figcaption>":"")+"</figure>"}
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function linkRow(id,label,sub){
  return '<button class="link-row" data-open="'+id+'"><span aria-hidden="true">›</span>'+esc(label)
    +(sub?'<small>'+esc(sub)+'</small>':"")+'</button>';
}
var DETAILS={};
