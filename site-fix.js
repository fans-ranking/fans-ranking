(function(){
'use strict';
var COUNTS={a:12,b:3,c:1,d:1,e:1,f:15,g:8};
var path=location.pathname;
var cm=path.match(/creator-([a-g])(?:\.html)?\/?$/);
var pageId=cm?cm[1]:null;
var isCreators=/\/creators(?:\.html)?\/?$/.test(path);
var isTop=!pageId&&!isCreators;
var style=document.createElement('style');
style.textContent='[hidden]{display:none!important}.age-gate[hidden]{display:none!important}'
+'.work-card{display:flex!important;flex-direction:column!important;text-align:left!important;overflow:hidden}'
+'.work-card>img{order:1;width:100%;aspect-ratio:16/10;object-fit:cover;display:block;background:#eee}'
+'.work-card>h3{order:2;font-size:14px!important;line-height:1.4!important;font-weight:700;text-align:left!important;margin:8px 10px 4px!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.8em}'
+'.work-card>.creator-name{order:3;font-size:12px!important;color:#888!important;text-align:left!important;margin:0 10px 8px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4}'
+'.work-card>.btn{order:4;margin:auto 10px 10px!important;display:block;text-align:center;white-space:nowrap!important;word-break:keep-all;background:#e91e63;color:#fff;border-radius:999px;padding:8px 10px;font-size:13px;font-weight:700;line-height:1.2}'
+'.work-card .play,.work-card .play-icon,.work-card .play-btn,.work-card .video-play{display:none!important}'
+'.fix-article img{max-width:100%;height:auto;display:block}.fix-article video{max-width:100%;width:100%;background:#000}'
+'.fix-article .buy-btn{display:inline-block;white-space:nowrap;background:#e91e63;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:700;margin:12px 0}';
document.head.appendChild(style);
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function norm(w,id,i){if(!w)return null;var o={title:w.title||w.name||w.t||'',desc:w.description||w.desc||w.intro||w.text||w.d||'',image:w.image||w.img||w.thumbnail||w.thumb||'',video:w.video||w.sample||w.movie||w.v||'',link:w.link||w.affiliate||w.url||w.href||w.u||''};
 if(id==='f'&&/Gカップスレンダー/.test(o.title))o.image='kaito-work1.jpg';
 if(id==='f'&&/Gカップ金髪/.test(o.title))o.image='kaito-work2.jpg';
 if(!o.image&&id==='g')o.image='ibu-work'+(i+1)+'.jpg';
 if(!o.image&&o.video)o.image=o.video.replace(/sample/i,'work').replace(/\.mp4$/i,'.jpg');
 return o;}
var DATA=null;
function harvest(id){
 var out=[];
 document.querySelectorAll('article').forEach(function(a){var h=a.querySelector('h2,h3');if(!h)return;var img=a.querySelector('img');var v=a.querySelector('video');var link='';a.querySelectorAll('a').forEach(function(x){if(/PR|本編|詳細|見る/.test(x.textContent)&&x.href)link=x.href;});
  var desc='';a.querySelectorAll('p').forEach(function(p){if(p.textContent.trim().length>desc.length&&!/作品数/.test(p.textContent))desc=p.textContent.trim();});
  out.push(norm({title:h.textContent.trim(),description:desc,image:img?img.getAttribute('src'):'',video:v?(v.getAttribute('src')||''):'',link:link},id,out.length));});
 return out;}
function getData(){
 var src=null;try{src=(typeof creators!=='undefined')?creators:null;}catch(e){}
 if(!src&&window.creators)src=window.creators;
 var d={};
 if(src){Object.keys(COUNTS).forEach(function(id){var c=src[id];if(c)d[id]={name:c.name||c.n||'',works:(c.works||c.w||c.items||[]).map(function(w,i){return norm(w,id,i);})};});}
 Object.keys(COUNTS).forEach(function(id){if(!d[id])d[id]={name:'',works:[]};});
 if(pageId&&d[pageId].works.length<COUNTS[pageId]){harvest(pageId).forEach(function(w){if(w.title&&!d[pageId].works.some(function(x){return x.title===w.title;}))d[pageId].works.push(w);});}
 Object.keys(COUNTS).forEach(function(id){d[id].works=d[id].works.filter(function(w){return w&&w.title;}).slice(0,COUNTS[id]);});
 DATA=d;return d;}
function nameOf(id){var d=DATA||getData();if(d[id]&&d[id].name)return d[id].name;return {a:'【獣会】素人『アオハル』ガチ堕ちch',b:'宮田富本',c:'朝日屋あさひ',f:'Kaito【美女と巨乳】',g:'いぶ'}[id]||'';}
function workOf(id,i){var d=DATA||getData();return d[id]?d[id].works[i]:null;}
function findByTitle(t){var d=DATA||getData();for(var id in d){for(var i=0;i<d[id].works.length;i++){if(d[id].works[i].title===t)return{id:id,index:i,work:d[id].works[i]};}}return null;}
var KEYS=['fansAgeConfirmed','ageConfirmed','fans_age_confirmed','age_confirmed'];
function confirmed(){try{return KEYS.some(function(k){return sessionStorage.getItem(k)==='1'||sessionStorage.getItem(k)==='true';});}catch(e){return false;}}
function hideGates(){document.querySelectorAll('.age-gate,#ageGate,#age-gate').forEach(function(g){g.hidden=true;g.style.setProperty('display','none','important');});}
function ensureGate(){
 if(confirmed()){hideGates();return;}
 var g=document.querySelector('.age-gate,#ageGate,#age-gate');
 if(!g){g=document.createElement('div');g.className='age-gate';g.id='ageGate';
  g.innerHTML='<div style="background:#fff;color:#111;max-width:420px;margin:auto;padding:28px;border-radius:16px;text-align:center"><h2>年齢確認</h2><p>このサイトは18歳以上の方を対象としています。</p><p>あなたは18歳以上ですか？</p><button type="button" style="background:#e91e63;color:#fff;border:0;border-radius:999px;padding:12px 28px;font-weight:700;cursor:pointer">18歳以上です</button><p><a href="https://www.google.com/">いいえ、退出する</a></p></div>';
  g.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.85);padding:20px';
  document.body.appendChild(g);}
 else{g.hidden=false;g.style.removeProperty('display');}}
document.addEventListener('click',function(e){
 var t=e.target.closest?e.target.closest('button,a'):null;
 if(t&&/18歳以上です/.test(t.textContent)){try{KEYS.forEach(function(k){sessionStorage.setItem(k,'1');});}catch(err){}hideGates();}
},true);
function cardHTML(id,w){return '<img src="'+esc(w.image)+'" alt="'+esc(w.title)+'" loading="lazy"><h3>'+esc(w.title)+'</h3><p class="creator-name">'+esc(nameOf(id))+'</p><span class="btn">PR</span>';}
function normalizeCards(){
 var seen={};
 document.querySelectorAll('.work-card').forEach(function(card){
  var m=(card.getAttribute('href')||'').match(/work-([a-g])-(\d+)/);
  var id=m?m[1]:null,idx=m?parseInt(m[2],10):-1;
  if(!m){var h=card.querySelector('h3');var f=h?findByTitle(h.textContent.trim()):null;if(f){id=f.id;idx=f.index;card.setAttribute('href','#work-'+id+'-'+idx);}}
  if(id&&seen[id+'-'+idx]){card.remove();return;}
  if(id)seen[id+'-'+idx]=1;
  var w=id?workOf(id,idx):null;
  if(w)card.innerHTML=cardHTML(id,w);
  else card.querySelectorAll('.play,.play-icon,.play-btn').forEach(function(x){x.remove();});
 });}
function fixCounts(singleId){
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){
  var t=n.nodeValue;if(!t||!/[0-9]/.test(t))return;
  var el=n.parentElement;if(!el||el.closest('.age-gate'))return;
  var cid=pageId||singleId;
  if(isCreators){var card=el.closest('a');if(card){var mm=(card.getAttribute('href')||'').match(/creator-([a-g])/);if(mm)cid=mm[1];}}
  var nt=t;
  if(isTop&&!singleId)nt=nt.replace(/全\s*\d+\s*件/g,'全41件');
  if(cid&&COUNTS[cid]){
   nt=nt.replace(/全\s*\d+\s*作品/g,'全'+COUNTS[cid]+'作品');
   if(pageId)nt=nt.replace(/全\s*\d+\s*件/g,'全'+COUNTS[cid]+'作品');
   nt=nt.replace(/(作品数[：:\s]*)\d+(?:件\d*)+/g,'$1'+COUNTS[cid]+'件');
   nt=nt.replace(/(作品数[：:\s]*)\d+(?![0-9件])/g,'$1'+COUNTS[cid]+'件');
   if(isCreators)nt=nt.replace(/\d+\s*作品/g,COUNTS[cid]+'作品');
  }
  if(nt!==t)n.nodeValue=nt;
 });}
function fixArticles(){
 var seen={};
 document.querySelectorAll('article').forEach(function(a){
  var h=a.querySelector('h2,h3');if(!h)return;var title=h.textContent.trim();
  if(seen[title]){a.remove();return;}seen[title]=1;
  var f=findByTitle(title);var w=f?f.work:null;
  var img=a.querySelector('img');
  if(w&&w.image){if(!img){img=document.createElement('img');h.after(img);}if(img.getAttribute('src')!==w.image)img.src=w.image;img.alt=title;}
  if(w&&w.desc&&a.textContent.indexOf(w.desc.slice(0,20))<0){var p=document.createElement('p');p.textContent=w.desc;(img||h).after(p);}
  if(w&&w.link&&!a.querySelector('a.buy-btn')){var has=false;a.querySelectorAll('a').forEach(function(x){if(x.href===w.link)has=true;});
   if(!has){var link=document.createElement('a');link.className='buy-btn';link.href=w.link;link.target='_blank';link.rel='noopener sponsored';link.textContent='本編をPRで見る';a.appendChild(link);}}
  var v=a.querySelector('video');
  if(v){var poster=(img&&img.getAttribute('src'))||(w&&w.image)||'';if(poster)v.setAttribute('poster',poster);v.setAttribute('preload','metadata');if(w&&w.video&&!v.getAttribute('src'))v.setAttribute('src',w.video);}
 });
 document.querySelectorAll('video').forEach(function(v){
  if(v.getAttribute('poster'))return;
  var box=v.closest('article,section,div');var img=box?box.querySelector('img'):null;
  var src=v.getAttribute('src')||'';var d=DATA||getData();var poster=img?img.getAttribute('src'):'';
  if(!poster){for(var id in d){d[id].works.forEach(function(w){if(w.video&&src.indexOf(w.video.split('/').pop())>=0)poster=w.image;});}}
  if(poster)v.setAttribute('poster',poster);v.setAttribute('preload','metadata');});}
function articleHTML(w){
 return '<article class="fix-article"><h3>'+esc(w.title)+'</h3>'
 +(w.image?'<img src="'+esc(w.image)+'" alt="'+esc(w.title)+'">':'')
 +(w.desc?'<p>'+esc(w.desc)+'</p>':'')
 +(w.video?'<video controls preload="metadata" poster="'+esc(w.image)+'" src="'+esc(w.video)+'"></video>':'')
 +(w.link?'<p><a class="buy-btn" href="'+esc(w.link)+'" target="_blank" rel="noopener sponsored">本編をPRで見る</a></p>':'')
 +'</article>';}
function container(){return document.querySelector('main')||document.querySelector('#detail,#detailView,#creatorDetail')||document.body;}
function showEl(el){el.hidden=false;el.style.setProperty('display','block','important');}
function hideHome(){document.querySelectorAll('#home,#homeView,.home-view').forEach(function(x){x.hidden=true;x.style.setProperty('display','none','important');});}
function renderCreator(id){
 var d=DATA||getData();var works=d[id].works;
 if(!works.length)return;
 var existing=document.querySelectorAll('article').length;
 var cards=document.querySelectorAll('.work-card').length;
 if(existing>=COUNTS[id]&&!document.querySelector('.fix-works'))return;
 hideHome();
 var c=container();showEl(c);
 var html='<h2>'+esc(nameOf(id))+' の作品一覧（全'+COUNTS[id]+'作品）</h2><p>作品数：'+COUNTS[id]+'件</p>'
  +works.map(articleHTML).join('');
 var old=c.querySelector('.fix-works');
 if(old){old.innerHTML=html;showEl(old);}
 else{
  var wrap=document.createElement('section');wrap.className='fix-works';wrap.innerHTML=html;
  if(cards>0)c.insertBefore(wrap,c.firstChild);else c.appendChild(wrap);}
 c.querySelectorAll('.work-card').forEach(function(card){card.remove();});
 c.querySelectorAll('h1,h2,h3,p').forEach(function(el){if(!el.closest('.fix-works')&&/全\s*\d+\s*(件|作品)/.test(el.textContent))el.hidden=true;});
}
function renderSingle(id,idx){
 var w=workOf(id,idx);if(!w)return false;
 hideHome();
 var c=container();showEl(c);
 var html='<section class="fix-works fix-single"><p><a href="/creator-'+id+'">'+esc(nameOf(id))+' の作品一覧へ戻る</a></p>'
  +'<h2>'+esc(nameOf(id))+' の作品詳細</h2>'+articleHTML(w)+'</section>';
 var old=c.querySelector('.fix-works');
 if(old)old.outerHTML=html;else c.innerHTML=html;
 window.scrollTo(0,0);return true;}
document.addEventListener('click',function(e){
 var a=e.target.closest?e.target.closest('a.work-card'):null;if(!a)return;
 var m=(a.getAttribute('href')||'').match(/work-([a-g])-(\d+)/);if(!m)return;
 e.preventDefault();e.stopPropagation();
 history.pushState(null,'','#work-'+m[1]+'-'+m[2]);
 getData();renderSingle(m[1],parseInt(m[2],10));fixCounts(m[1]);
},true);
function shuffleTop(){
 if(!isTop)return;
 var cards=Array.prototype.slice.call(document.querySelectorAll('.work-card'));
 if(cards.length<2)return;
 var parent=cards[0].parentElement;
 cards=cards.filter(function(c){return c.parentElement===parent;});
 var asahi=cards.filter(function(c){return /朝日屋あさひ/.test(c.textContent);});
 var rest=cards.filter(function(c){return asahi.indexOf(c)<0;});
 for(var i=rest.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=rest[i];rest[i]=rest[j];rest[j]=tmp;}
 rest.concat(asahi).forEach(function(c){parent.appendChild(c);});}
var routed=false;
function route(final){
 getData();
 var m=location.hash.match(/work-([a-g])-(\d+)/);
 if(m){renderSingle(m[1],parseInt(m[2],10));fixCounts(m[1]);ensureGate();return;}
 if(pageId)renderCreator(pageId);
 normalizeCards();fixArticles();fixCounts(null);
 if(final&&isTop&&!routed){shuffleTop();routed=true;}
 ensureGate();}
function pass(){try{route(false);}catch(e){}}
[400,1000,1600].forEach(function(t){setTimeout(pass,t);});
setTimeout(function(){
 for(var i=1;i<20000;i++){clearInterval(i);clearTimeout(i);}
 try{route(true);}catch(e){}
 setInterval(function(){try{normalizeCards();fixArticles();var mm=location.hash.match(/work-([a-g])/);fixCounts(mm?mm[1]:null);ensureGate();}catch(e){}},1000);
},2000);
window.addEventListener('hashchange',function(){try{route(false);}catch(e){}});
ensureGate();
})();
(function(){
var COUNTS={a:12,b:3,c:1,d:1,e:1,f:15,g:8};
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var id=m[1];
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function works(){try{var c=creators[id];return (c.works||c.w||[]).map(function(w,i){return{title:w.title||w.t||'',desc:w.description||w.desc||w.d||'',image:w.image||w.img||(id==='g'?'ibu-work'+(i+1)+'.jpg':''),video:w.video||w.v||'',link:w.link||w.u||w.url||''};}).filter(function(w){return w.title;}).slice(0,COUNTS[id]);}catch(e){return[];}}
function name(){try{return creators[id].name||creators[id].n||'';}catch(e){return'';}}
var busy=false;
function fix(){
 if(busy)return;
 var hash=location.hash.match(/work-([a-g])-(\d+)/);
 var ws=works();if(!ws.length)return;
 var main=document.querySelector('main')||document.body;
 if(hash){
  var w=ws[parseInt(hash[2],10)];if(!w||hash[1]!==id&&false)return;
  var all=null;try{var c2=creators[hash[1]];all=(c2.works||c2.w||[])[parseInt(hash[2],10)];}catch(e){}
  if(all)w={title:all.title||all.t||'',desc:all.description||all.desc||all.d||'',image:all.image||all.img||'',video:all.video||all.v||'',link:all.link||all.u||all.url||''};
  if(document.querySelector('.fix-single')&&document.body.textContent.indexOf(w.desc.slice(0,20))>=0)return;
  busy=true;
  main.innerHTML='<section class="fix-works fix-single"><p><a href="/creator-'+hash[1]+'">作品一覧へ戻る</a></p><h2>作品詳細</h2><article class="fix-article"><h3>'+esc(w.title)+'</h3>'+(w.image?'<img src="'+esc(w.image)+'" alt="'+esc(w.title)+'">':'')+(w.desc?'<p>'+esc(w.desc)+'</p>':'')+(w.video?'<video controls preload="metadata" poster="'+esc(w.image)+'" src="'+esc(w.video)+'"></video>':'')+(w.link?'<p><a class="buy-btn" href="'+esc(w.link)+'" target="_blank" rel="noopener sponsored">本編をPRで見る</a></p>':'')+'</article></section>';
  main.style.setProperty('display','block','important');busy=false;return;}
 var visibleCards=Array.prototype.filter.call(document.querySelectorAll('.work-card'),function(c){return c.offsetParent!==null;});
 var visibleArts=Array.prototype.filter.call(document.querySelectorAll('article'),function(a){return a.offsetParent!==null;});
 if(!visibleCards.length&&visibleArts.length>=COUNTS[id])return;
 if(document.querySelector('.fix-works')&&!visibleCards.length)return;
 busy=true;
 var html='<section class="fix-works"><h2>'+esc(name())+' の作品一覧（全'+COUNTS[id]+'作品）</h2><p>作品数：'+COUNTS[id]+'件</p>'+ws.map(function(w){return '<article class="fix-article"><h3>'+esc(w.title)+'</h3>'+(w.image?'<img src="'+esc(w.image)+'" alt="'+esc(w.title)+'">':'')+(w.desc?'<p>'+esc(w.desc)+'</p>':'')+(w.video?'<video controls preload="metadata" poster="'+esc(w.image)+'" src="'+esc(w.video)+'"></video>':'')+(w.link?'<p><a class="buy-btn" href="'+esc(w.link)+'" target="_blank" rel="noopener sponsored">本編をPRで見る</a></p>':'')+'</article>';}).join('')+'</section>';
 var old=main.querySelector('.fix-works');
 if(old)old.outerHTML=html;else main.insertAdjacentHTML('afterbegin',html);
 main.querySelectorAll('.work-card').forEach(function(c){c.remove();});
 main.querySelectorAll('h1,h2,h3,p').forEach(function(el){if(!el.closest('.fix-works')&&/全\s*\d+\s*(件|作品)/.test(el.textContent))el.hidden=true;});
 main.style.setProperty('display','block','important');
 busy=false;}
[300,900,1700,2600,4000].forEach(function(t){setTimeout(function(){try{fix();}catch(e){}},t);});
new MutationObserver(function(){setTimeout(function(){try{fix();}catch(e){}},50);}).observe(document.body,{childList:true,subtree:true});
})();
(function(){
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var id=m[1];
var COUNTS={a:12,b:3,c:1,d:1,e:1,f:15,g:8};
function fix(){
 if(location.hash.match(/work-[a-g]-\d+/))return;
 var detail=document.getElementById('detail');
 var home=document.getElementById('home');
 var visibleCards=Array.prototype.filter.call(document.querySelectorAll('.work-card'),function(c){return c.offsetParent!==null;});
 if(!visibleCards.length)return;
 try{if(typeof showCreator==='function')showCreator(id);}catch(e){}
 try{if(typeof show==='function')show(id);}catch(e){}
 detail=document.getElementById('detail');home=document.getElementById('home');
 if(detail&&detail.textContent.trim().length>20){
  if(home){home.hidden=true;home.style.setProperty('display','none','important');}
  detail.hidden=false;detail.style.setProperty('display','block','important');
  detail.querySelectorAll('video').forEach(function(v){var box=v.closest('.work,article,div');var img=box?box.querySelector('img'):null;if(img&&!v.getAttribute('poster'))v.setAttribute('poster',img.getAttribute('src'));});
  var walker=document.createTreeWalker(detail,NodeFilter.SHOW_TEXT);var n;
  while(n=walker.nextNode()){n.nodeValue=n.nodeValue.replace(/全\s*\d+\s*(件|作品)/g,'全'+COUNTS[id]+'作品').replace(/(作品数[：:\s]*)\d+(?:件\d*)+/g,'$1'+COUNTS[id]+'件');}
 }
}
[350,950,1750,2700,4200,6000].forEach(function(t){setTimeout(function(){try{fix();}catch(e){}},t);});
new MutationObserver(function(){setTimeout(function(){try{fix();}catch(e){}},80);}).observe(document.body,{childList:true,subtree:true});
})();
(function(){
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var id=m[1];
var COUNTS={a:12,b:3,c:1,d:1,e:1,f:15,g:8};
var NAMES={a:'【獣会】素人『アオハル』ガチ堕ちch',b:'宮田富本',c:'朝日屋あさひ',f:'Kaito【美女と巨乳】',g:'いぶ'};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
var saved={};
function harvest(){
 document.querySelectorAll('.work-card').forEach(function(c){var mm=(c.getAttribute('href')||'').match(/work-([a-g])-(\d+)/);if(!mm||mm[1]!==id)return;var img=c.querySelector('img');var h=c.querySelector('h3');var title=h?h.textContent.trim():(img?img.alt:'');if(title)saved[mm[2]]={title:title,image:img?img.getAttribute('src'):''};});
 document.querySelectorAll('#detail .work,#detail article,.work').forEach(function(a){var h=a.querySelector('h2,h3');if(!h)return;var title=h.textContent.trim();Object.keys(saved).forEach(function(k){if(saved[k].title===title){var img=a.querySelector('img');var v=a.querySelector('video');var desc='';a.querySelectorAll('p').forEach(function(p){if(p.textContent.trim().length>desc.length)desc=p.textContent.trim();});var link='';a.querySelectorAll('a').forEach(function(x){if(/PR|本編/.test(x.textContent))link=x.href;});saved[k].desc=desc;saved[k].video=v?(v.getAttribute('src')||''):'';saved[k].link=link;if(img)saved[k].image=img.getAttribute('src');}});});
 try{var c=creators[id];(c.works||c.w||[]).forEach(function(w,i){saved[i]={title:w.title||w.t||'',desc:w.description||w.desc||w.d||'',image:w.image||w.img||'',video:w.video||w.v||'',link:w.link||w.affiliate||w.u||w.url||''};});}catch(e){}
}
function article(w){return '<article class="fix-article"><h3>'+esc(w.title)+'</h3>'+(w.image?'<img src="'+esc(w.image)+'" alt="'+esc(w.title)+'">':'')+(w.desc?'<p>'+esc(w.desc)+'</p>':'')+(w.video?'<video controls preload="metadata" poster="'+esc(w.image)+'" src="'+esc(w.video)+'"></video>':'')+(w.link?'<p><a class="buy-btn" href="'+esc(w.link)+'" target="_blank" rel="noopener sponsored">本編をPRで見る</a></p>':'')+'</article>';}
function fix(){
 harvest();
 var keys=Object.keys(saved).sort(function(a,b){return a-b;});
 if(keys.length<COUNTS[id])return;
 var main=document.querySelector('main')||document.body;
 var hash=location.hash.match(/work-([a-g])-(\d+)/);
 if(hash&&hash[1]===id){
  var w=saved[hash[2]];if(!w)return;
  if(main.querySelector('.fix-single')&&main.textContent.indexOf(w.title)>=0&&(!w.desc||main.textContent.indexOf(w.desc.slice(0,20))>=0))return;
  main.innerHTML='<section class="fix-works fix-single"><p><a href="/creator-'+id+'">'+esc(NAMES[id]||'')+' の作品一覧へ戻る</a></p><h2>'+esc(NAMES[id]||'')+' の作品詳細</h2>'+article(w)+'</section>';
  main.style.setProperty('display','block','important');return;}
 if(hash)return;
 var visibleCards=Array.prototype.filter.call(document.querySelectorAll('.work-card'),function(c){return c.offsetParent!==null;});
 var other=visibleCards.some(function(c){var mm=(c.getAttribute('href')||'').match(/work-([a-g])-/);return mm&&mm[1]!==id;});
 var visibleArts=Array.prototype.filter.call(document.querySelectorAll('article'),function(a){return a.offsetParent!==null;});
 if(!other&&visibleArts.length>=COUNTS[id])return;
 if(!other&&main.querySelector('.fix-works'))return;
 main.innerHTML='<section class="fix-works"><h2>'+esc(NAMES[id]||'')+' の作品一覧（全'+COUNTS[id]+'作品）</h2><p>作品数：'+COUNTS[id]+'件</p>'+keys.slice(0,COUNTS[id]).map(function(k){return article(saved[k]);}).join('')+'</section>';
 main.style.setProperty('display','block','important');
}
[400,1000,1800,2800,4500,6500].forEach(function(t){setTimeout(function(){try{fix();}catch(e){}},t);});
new MutationObserver(function(){setTimeout(function(){try{fix();}catch(e){}},60);}).observe(document.body,{childList:true,subtree:true});
})();
(function(){
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var id=m[1];
function fix(){
 if(location.hash.match(/work-[a-g]-\d+/))return;
 var cards=Array.prototype.slice.call(document.querySelectorAll('.work-card'));
 var other=cards.filter(function(c){var mm=(c.getAttribute('href')||'').match(/work-([a-g])-/);return mm&&mm[1]!==id&&c.offsetParent!==null;});
 if(!other.length)return;
 var fw=document.querySelector('.fix-works');
 if(fw){var main=document.querySelector('main');if(main&&fw.parentElement!==main)main.insertBefore(fw,main.firstChild);fw.style.setProperty('display','block','important');}
 other.forEach(function(c){c.remove();});
 document.querySelectorAll('.work-card').forEach(function(c){var mm=(c.getAttribute('href')||'').match(/work-([a-g])-/);if(mm&&mm[1]!==id)c.remove();});
 var home=document.getElementById('home');if(home&&fw){home.hidden=true;home.style.setProperty('display','none','important');}
}
[500,1100,1900,3000,5000,7500].forEach(function(t){setTimeout(function(){try{fix();}catch(e){}},t);});
new MutationObserver(function(){setTimeout(function(){try{fix();}catch(e){}},70);}).observe(document.body,{childList:true,subtree:true});
})();
(function(){
var NAMES={a:'【獣会】素人『アオハル』ガチ堕ちch',b:'宮田富本',c:'朝日屋あさひ',f:'Kaito【美女と巨乳】',g:'いぶ'};
function fix(){
 document.querySelectorAll('.work-card').forEach(function(c){
  var mm=(c.getAttribute('href')||'').match(/work-([a-g])-/);var id=mm?mm[1]:(location.pathname.match(/creator-([a-g])/)||[])[1];
  c.querySelectorAll('*').forEach(function(x){if(/^[▶►\s]+$/.test(x.textContent)&&!x.querySelector('img'))x.remove();});
  var img=c.querySelector('img');var h=c.querySelector('h3');if(!img||!h)return;
  if(img.alt&&h.textContent.trim()!==img.alt&&id==='f')h.textContent=img.alt;
  var name=c.querySelector('.creator-name');
  if(!name){name=document.createElement('p');name.className='creator-name';name.textContent=NAMES[id]||'';c.appendChild(name);}
  else if(!name.textContent.trim())name.textContent=NAMES[id]||'';
  var btn=c.querySelector('.btn');
  if(!btn){btn=document.createElement('span');btn.className='btn';btn.textContent='PR';c.appendChild(btn);}
  btn.textContent='PR';
 });
 document.querySelectorAll('video').forEach(function(v){if(v.getAttribute('poster'))return;var box=v.closest('article,.work,section,div');var img=box?box.querySelector('img'):null;if(img)v.setAttribute('poster',img.getAttribute('src'));});
}
[600,1200,2000,3200,5200,8000].forEach(function(t){setTimeout(function(){try{fix();}catch(e){}},t);});
new MutationObserver(function(){setTimeout(function(){try{fix();}catch(e){}},90);}).observe(document.body,{childList:true,subtree:true});
})();
(function(){
if(!/creator-b(?:\.html)?\/?$/.test(location.pathname))return;
var saved={};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function harvest(){
 document.querySelectorAll('.work-card').forEach(function(c){
  var name=c.querySelector('.creator-name');var img=c.querySelector('img');var h=c.querySelector('h3');
  var title=h?h.textContent.trim():(img?img.alt:'');
  if(name&&/宮田富本/.test(name.textContent)&&title)saved[title]={title:title,image:img?img.getAttribute('src'):'',href:c.getAttribute('href')||''};
 });
 try{creators.b.works.forEach(function(w){var t=w.title||w.t;if(t)saved[t]={title:t,desc:w.description||w.desc||w.d||'',image:w.image||w.img||'',video:w.video||w.v||'',link:w.link||w.affiliate||w.u||''};});}catch(e){}
}
function fix(){
 harvest();
 var list=Object.keys(saved).map(function(k){return saved[k];}).slice(0,3);
 if(list.length<3)return;
 var visible=Array.prototype.filter.call(document.querySelectorAll('.work-card,article'),function(x){return x.offsetParent!==null;});
 var hash=location.hash.match(/work-b-(\d+)/);
 var main=document.querySelector('main')||document.body;
 if(hash){
  var w=list[parseInt(hash[1],10)]||list[0];
  if(main.querySelector('.fix-single'))return;
  main.innerHTML='<section class="fix-works fix-single"><p><a href="/creator-b">宮田富本 の作品一覧へ戻る</a></p><h2>宮田富本 の作品詳細</h2><article class="fix-article"><h3>'+esc(w.title)+'</h3>'+(w.image?'<img src="'+esc(w.image)+'" alt="'+esc(w.title)+'">':'')+(w.desc?'<p>'+esc(w.desc)+'</p>':'')+(w.video?'<video controls preload="metadata" poster="'+esc(w.image)+'" src="'+esc(w.video)+'"></video>':'')+(w.link?'<p><a class="buy-btn" href="'+esc(w.link)+'" target="_blank" rel="noopener sponsored">本編をPRで見る</a></p>':'')+'</article></section>';
  main.style.setProperty('display','block','important');return;}
 if(visible.length>=3&&visible.length<=4)return;
 if(main.querySelector('.fix-works')&&visible.length>=3)return;
 main.innerHTML='<section class="fix-works"><h2>宮田富本 の作品一覧（全3作品）</h2><p>作品数：3件</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'+list.map(function(w,i){return '<a class="work-card" href="#work-b-'+i+'"><img src="'+esc(w.image)+'" alt="'+esc(w.title)+'"><h3>'+esc(w.title)+'</h3><p class="creator-name">宮田富本</p><span class="btn">PR</span></a>';}).join('')+'</div></section>';
 main.style.setProperty('display','block','important');
 document.querySelectorAll('.work-card').forEach(function(c){if(!c.closest('.fix-works'))c.remove();});
}
[300,800,1500,2500,4000,6500,9000].forEach(function(t){setTimeout(function(){try{fix();}catch(e){}},t);});
new MutationObserver(function(){setTimeout(function(){try{fix();}catch(e){}},60);}).observe(document.body,{childList:true,subtree:true});
})();
(function(){
if(!/creator-b(?:\.html)?\/?$/.test(location.pathname))return;
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
var done=false;
function render(list){
 if(done||list.length<3)return;done=true;
 var main=document.querySelector('main')||document.body;
 var hash=location.hash.match(/work-b-(\d+)/);
 if(hash){var w=list[parseInt(hash[1],10)]||list[0];
  main.innerHTML='<section class="fix-works fix-single"><p><a href="/creator-b">宮田富本 の作品一覧へ戻る</a></p><h2>宮田富本 の作品詳細</h2><article class="fix-article"><h3>'+esc(w.title)+'</h3><img src="'+esc(w.image)+'" alt="'+esc(w.title)+'"></article></section>';}
 else{
  main.innerHTML='<section class="fix-works"><h2>宮田富本 の作品一覧（全3作品）</h2><p>作品数：3件</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'+list.slice(0,3).map(function(w,i){return '<a class="work-card" href="#work-b-'+i+'"><img src="'+esc(w.image)+'" alt="'+esc(w.title)+'"><h3>'+esc(w.title)+'</h3><p class="creator-name">宮田富本</p><span class="btn">PR</span></a>';}).join('')+'</div></section>';}
 main.style.setProperty('display','block','important');
 document.querySelectorAll('.work-card').forEach(function(c){if(!c.closest('.fix-works'))c.remove();});
}
function harvestDoc(doc){
 var out=[];var seen={};
 doc.querySelectorAll('.work-card').forEach(function(c){var name=c.querySelector('.creator-name');var img=c.querySelector('img');var h=c.querySelector('h3');var title=h?h.textContent.trim():(img?img.alt:'');
  if(name&&/宮田富本/.test(name.textContent)&&title&&!seen[title]){seen[title]=1;out.push({title:title,image:img?img.getAttribute('src'):''});}});
 return out;}
function start(){
 var local=harvestDoc(document);if(local.length>=3){render(local);return;}
 var f=document.createElement('iframe');f.src='/?from=creator-b';f.style.display='none';document.body.appendChild(f);
 var tries=0;var iv=setInterval(function(){tries++;try{var list=harvestDoc(f.contentDocument);if(list.length>=3){clearInterval(iv);render(list);f.remove();}}catch(e){}if(tries>20)clearInterval(iv);},500);}
setTimeout(start,600);
})();
/* fx-freeze: settle once, then stop repeated DOM rewrites */
;(function(){
if(window.__fxFreeze)return;window.__fxFreeze=1;
function sync(){
  var fix=document.querySelector('.fix-article,.fix-works');
  var ids=['home','detail','work','hero'];
  if(fix){
    ids.forEach(function(id){var el=document.getElementById(id);if(el&&!fix.contains(el))el.hidden=true;});
    document.querySelectorAll('.hero').forEach(function(el){if(!fix.contains(el))el.hidden=true;});
  }else{
    var secs=ids.map(function(id){return document.getElementById(id);}).filter(Boolean);
    var vis=secs.filter(function(el){return !el.hidden;});
    if(vis.length>1){
      var keep=null,p=location.pathname,h=location.hash;
      var work=document.getElementById('work'),detail=document.getElementById('detail'),home=document.getElementById('home');
      if(work&&!work.hidden&&/work/.test(h))keep=work;
      else if(detail&&!detail.hidden&&(/creator-[a-g]/.test(p)||h))keep=detail;
      else if(home&&!home.hidden)keep=home;
      else keep=vis[vis.length-1];
      secs.forEach(function(el){if(el!==keep)el.hidden=true;});
    }
  }
  var seen={};
  document.querySelectorAll('.count,h2').forEach(function(el){
    var t=(el.textContent||'').trim();if(!t||!el.parentNode)return;
    var k=el.tagName+'|'+t+'|'+(el.parentNode.id||el.parentNode.className||'');
    if(seen[k]&&seen[k]!==el.parentNode){/* different parents: keep */}
    else if(seen[k]){el.remove();}
    else seen[k]=el.parentNode;
  });
}
function freeze(){
  var max=setTimeout(function(){},0);
  for(var i=1;i<=max;i++){clearTimeout(i);clearInterval(i);}
  (window.__fxObs||[]).forEach(function(o){try{o.disconnect();}catch(e){}});
  sync();
  document.documentElement.classList.remove('fx-loading');
  document.addEventListener('click',function(){setTimeout(sync,0);setTimeout(sync,120);},true);
  window.addEventListener('hashchange',function(){setTimeout(sync,0);setTimeout(sync,120);});
}
setTimeout(freeze,3300);
})();
/* fx-reveal: remove the hide-until-settled style after freeze */
;(function(){document.documentElement.classList.add('fx-loading');function r(){if(document.documentElement.classList.contains('fx-loading')){requestAnimationFrame(r);return;}var s=document.querySelector('style');if(s&&/visibility:hidden/.test(s.textContent))s.remove();}requestAnimationFrame(r);})();
/* fx-reveal2: unconditional reveal */
;(function(){var t0=performance.now();function r(){if(performance.now()-t0<3300){requestAnimationFrame(r);return;}document.querySelectorAll('style').forEach(function(s){if(/body\{visibility:hidden/.test(s.textContent))s.remove();});}requestAnimationFrame(r);})();
/* fx-route: hash navigation re-renders once via reload */
;(function(){var t0=performance.now();window.addEventListener('hashchange',function(){if(performance.now()-t0>3600)location.reload();});})();
;(function(){var t0=performance.now();window.addEventListener('hashchange',function(){if(performance.now()-t0>3460)location.reload();});})();;
/* fx-card: creator work cards open single view */
;(function(){document.addEventListener('click',function(e){var m=location.pathname.match(/creator-([a-g])/);if(!m)return;var a=e.target.closest&&e.target.closest('.fix-works article');if(!a||e.target.closest('a'))return;var list=[].slice.call(document.querySelectorAll('.fix-works article'));var i=list.indexOf(a);if(i>=0)location.hash='work-'+m[1]+'-'+i;});})();
