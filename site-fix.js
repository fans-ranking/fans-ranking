(function(){'use strict';
if(window.__fx20261227)return;window.__fx20261227=1;
var path=location.pathname;
var cm=path.match(/creator-([a-g])(?:\.html)?\/?$/);
var pageId=cm?cm[1]:null;
var isCreators=/\/creators(?:\.html)?\/?$/.test(path);
var isTop=path==='/'||/\/index(?:\.html)?\/?$/.test(path);
if(!pageId&&!isCreators&&!isTop)return;
var COUNTS={a:12,b:3,c:1,d:1,e:1,f:15,g:8};
var NAMES={a:'【獣会】素人『アオハル』ガチ堕ちch',b:'宮田富本',c:'朝日屋あさひ☀️🌱',d:'ジョン・ウィッグ',e:'花',f:'Kaito【美女と巨乳】',g:'いぶ'};
var realTimeout=window.setTimeout.bind(window);
var realClearTimeout=window.clearTimeout.bind(window);
var realClearInterval=window.clearInterval.bind(window);
window.setInterval=function(){return 0;};
window.clearInterval=function(){};
window.MutationObserver=function(){this.observe=function(){};this.disconnect=function(){};this.takeRecords=function(){return[];};};
function stop(e){e.stopImmediatePropagation();}
window.addEventListener('scroll',stop,true);
window.addEventListener('resize',stop,true);
var style=document.createElement('style');
style.textContent='html,body{visibility:visible!important;opacity:1!important;scroll-behavior:auto!important}'
+'main{visibility:hidden!important}'
+'html.fx-ready main{visibility:visible!important;opacity:1!important}'
+'*{animation:none!important;transition:none!important}'
+'.fx-wrap{max-width:920px;margin:0 auto;padding:16px 12px 40px;box-sizing:border-box}'
+'.fx-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px}'
+'.fx-card{background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 1px 5px rgba(0,0,0,.12);display:flex;flex-direction:column}'
+'.fx-card a{color:inherit;text-decoration:none}'
+'.fx-thumb{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:#eee}'
+'.fx-title{font-size:14px;line-height:1.4;margin:8px 10px 4px;text-align:left;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:39px;font-weight:700}'
+'.fx-creator{font-size:12px;color:#888;margin:0 10px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left}'
+'.fx-pr{display:block;margin:auto 10px 10px;background:#e91e63;color:#fff!important;text-align:center;padding:9px 6px;border-radius:999px;font-weight:700;font-size:14px;white-space:nowrap}'
+'.fx-head{text-align:center;margin:8px 0 18px}.fx-avatar{width:96px;height:96px;border-radius:50%;object-fit:cover;aspect-ratio:1/1;background:#eee}'
+'.fx-count{color:#666}.fx-bio{white-space:pre-wrap;text-align:left;max-width:640px;margin:10px auto;line-height:1.7}'
+'.fx-single{max-width:760px;margin:0 auto}.fx-single h1{font-size:20px;line-height:1.5;text-align:left}'
+'.fx-single img,.fx-single video{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:#000;border-radius:8px}'
+'.fx-desc{white-space:pre-wrap;line-height:1.8;text-align:left;margin:16px 0}'
+'.fx-back{display:inline-block;margin:4px 0 14px;color:#e91e63;font-weight:700;text-decoration:none}'
+'.fx-buy{display:block;background:#e91e63;color:#fff;text-align:center;padding:14px;border-radius:999px;font-weight:700;text-decoration:none;margin:18px 0}'
+'.fx-creators{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px}'
+'@media(min-width:700px){.fx-creators{grid-template-columns:repeat(4,1fr)}}'
+'.fx-ccard{background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 1px 5px rgba(0,0,0,.12);text-align:center;padding-bottom:12px}'
+'.fx-ccard a{color:inherit;text-decoration:none}.fx-ccard img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;background:#eee}'
+'.fx-ccard .fx-cname{font-weight:700;margin:10px 6px 4px;font-size:14px}.fx-ccard .fx-ccount{color:#888;font-size:12px}';
(document.head||document.documentElement).appendChild(style);
realTimeout(function(){document.documentElement.classList.add('fx-ready');},4000);
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function str(){for(var i=0;i<arguments.length;i++){var v=arguments[i];if(typeof v==='string'&&v.trim())return v.trim();}return '';}
function norm(w,id,i){
 if(Array.isArray(w)){w={title:w[2]||w[1]||'',image:w[3]||'',description:w[4]||'',video:w[5]||'',link:w[6]||''};}
 if(!w||typeof w!=='object')return null;
 var o={id:id,index:i,title:str(w.title,w.name,w.heading,w.captionTitle,w.t),desc:str(w.description,w.desc,w.intro,w.text,w.body,w.caption,w.summary,w.d),image:str(w.image,w.img,w.thumbnail,w.thumb,w.poster,w.photo,w.src),video:str(w.video,w.sample,w.movie,w.preview,w.sampleUrl,w.videoUrl,w.v),link:str(w.link,w.affiliate,w.url,w.href,w.pr,w.productUrl,w.u)};
 if(id==='f'&&/Gカップスレンダー/.test(o.title))o.image='kaito-work1.jpg';
 if(id==='f'&&/Gカップ金髪/.test(o.title))o.image='kaito-work2.jpg';
 if(!o.image&&id==='g')o.image='ibu-work'+(i+1)+'.jpg';
 if(!o.image&&o.video)o.image=o.video.replace(/\.mp4(\?.*)?$/,'.jpg');
 return o.title?o:null;
}
var DATA=null;
function mergeWork(list,w){
 if(!w)return;
 var found=null;
 for(var i=0;i<list.length;i++){if(list[i].title===w.title){found=list[i];break;}}
 if(!found){list.push(w);return;}
 if(w.desc.length>found.desc.length)found.desc=w.desc;
 if(!found.image&&w.image)found.image=w.image;
 if(!found.video&&w.video)found.video=w.video;
 if(!found.link&&w.link)found.link=w.link;
}
function collect(){
 if(DATA)return DATA;
 var src=null;
 try{src=(typeof creators!=='undefined')?creators:null;}catch(e){}
 if(!src&&window.creators)src=window.creators;
 var d={};
 Object.keys(COUNTS).forEach(function(id){
  var c=(src&&src[id])||{};
  var works=[];
  if(Array.isArray(c)){c.forEach(function(w,i){mergeWork(works,norm(w,id,i));});}
  else{Object.keys(c).forEach(function(k){var arr=c[k];if(Array.isArray(arr))arr.forEach(function(w,i){mergeWork(works,norm(w,id,i));});});}
  d[id]={id:id,name:str(c.name,c.creator,c.title)||NAMES[id],photo:str(c.image,c.img,c.avatar,c.photo,c.icon,c.profileImage),bio:str(c.bio,c.profile,c.description,c.desc,c.intro),works:works};
 });
 document.querySelectorAll('a[href*="#work-"]').forEach(function(a){
  var m=(a.getAttribute('href')||'').match(/work-([a-g])-(\d+)/);if(!m)return;
  var img=a.querySelector('img');
  var title=img?str(img.getAttribute('alt')):'';
  if(!title){var h=a.querySelector('h1,h2,h3,.title,[class*=title]');title=h?h.textContent.trim():'';}
  var link='';
  Object.keys(a.dataset||{}).forEach(function(k){if(/^https?:/.test(a.dataset[k]))link=a.dataset[k];});
  a.querySelectorAll('[data-link],[data-url],[data-href]').forEach(function(x){link=link||x.getAttribute('data-link')||x.getAttribute('data-url')||x.getAttribute('data-href')||'';});
  mergeWork(d[m[1]].works,norm({title:title,image:img?(img.getAttribute('src')||''):'' ,link:link},m[1],+m[2]));
 });
 var arts=document.querySelectorAll('main article,main .work,main .work-card,main .detail,#detail .work,main [data-work],main [class*=work-card]');
 var seen=[];
 arts.forEach(function(a){
  if(seen.indexOf(a)>-1)return;seen.push(a);
  var img=a.querySelector('img');
  var h=a.querySelector('h1,h2,h3,[class*=title]');
  var title=h?h.textContent.trim():(img?str(img.getAttribute('alt')):'');
  if(!title||/作品一覧|クリエイター一覧/.test(title))return;
  var id=pageId;
  var wl=a.querySelector('a[href*="#work-"]');
  if(wl){var mm=(wl.getAttribute('href')||'').match(/work-([a-g])-(\d+)/);if(mm)id=mm[1];}
  if(!id){Object.keys(COUNTS).forEach(function(k){d[k].works.forEach(function(w){if(w.title===title)id=k;});});}
  if(!id||title===d[id].name)return;
  var v=a.querySelector('video');
  var vsrc=v?(v.getAttribute('src')||(v.querySelector('source')?v.querySelector('source').getAttribute('src'):'')||''):'';
  var desc='';a.querySelectorAll('p').forEach(function(p){var t=p.textContent.trim();if(t.length>desc.length&&!/作品数|全\d+作品/.test(t))desc=t;});
  var link='';a.querySelectorAll('a[href^="http"]').forEach(function(x){if(x.hostname!==location.hostname&&/PR|本編|詳細|見る/.test(x.textContent))link=x.href;});
  mergeWork(d[id].works,norm({title:title,description:desc,image:img?(img.getAttribute('src')||''):'',video:vsrc,link:link},id,d[id].works.length));
 });
 if(pageId&&!d[pageId].photo){var av=document.querySelector('main img');if(av)d[pageId].photo=av.getAttribute('src')||'';}
 document.querySelectorAll('a[href*="creator-"]').forEach(function(a){
  var m=(a.getAttribute('href')||'').match(/creator-([a-g])/);if(!m)return;
  var img=a.querySelector('img');
  if(img&&!d[m[1]].photo)d[m[1]].photo=img.getAttribute('src')||'';
 });
 Object.keys(COUNTS).forEach(function(id){d[id].works=d[id].works.slice(0,COUNTS[id]);d[id].works.forEach(function(w,i){w.index=i;w.id=id;});});
 DATA=d;return d;
}
function cardHTML(w,creatorName){
 var href='/creator-'+w.id+'#work-'+w.id+'-'+w.index;
 return '<article class="fx-card"><a class="fx-cardlink" href="'+href+'">'
 +(w.image?'<img class="fx-thumb" src="'+esc(w.image)+'" alt="'+esc(w.title)+'" loading="lazy" decoding="async">':'<div class="fx-thumb"></div>')
 +'<div class="fx-title">'+esc(w.title)+'</div><div class="fx-creator">'+esc(creatorName)+'</div></a>'
 +(w.link?'<a class="fx-pr" href="'+esc(w.link)+'" target="_blank" rel="sponsored noopener">本編はこちら（PR）</a>':'<a class="fx-pr fx-cardlink" href="'+href+'">本編はこちら（PR）</a>')
 +'</article>';
}
function mainEl(){return document.querySelector('main');}
function setMain(html){
 var m=mainEl();if(!m)return false;
 m.innerHTML='<div class="fx-wrap">'+html+'</div>';
 document.documentElement.classList.add('fx-ready');
 return true;
}
function renderTop(){
 var d=collect();var all=[];
 Object.keys(COUNTS).forEach(function(id){d[id].works.forEach(function(w){all.push({w:w,name:d[id].name});});});
 var rest=all.filter(function(x){return x.w.id!=='c';});
 var last=all.filter(function(x){return x.w.id==='c';});
 for(var i=rest.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=rest[i];rest[i]=rest[j];rest[j]=t;}
 var list=rest.concat(last);
 setMain('<div class="fx-head"><h1>作品一覧</h1><p class="fx-count">全'+list.length+'作品</p><p><a class="fx-back" href="/creators">クリエイター一覧</a></p></div><div class="fx-grid">'+list.map(function(x){return cardHTML(x.w,x.name);}).join('')+'</div>');
}
function renderCreators(){
 var d=collect();
 var html=Object.keys(COUNTS).map(function(id){var c=d[id];
  return '<div class="fx-ccard"><a href="/creator-'+id+'">'+(c.photo?'<img src="'+esc(c.photo)+'" alt="'+esc(c.name)+'" loading="lazy" decoding="async">':'<div class="fx-thumb"></div>')+'<div class="fx-cname">'+esc(c.name)+'</div><div class="fx-ccount">'+COUNTS[id]+'本</div></a></div>';
 }).join('');
 setMain('<div class="fx-head"><h1>クリエイター一覧</h1></div><div class="fx-creators">'+html+'</div>');
}
function renderCreator(){
 var d=collect();var c=d[pageId];
 var m=location.hash.match(/work-([a-g])-(\d+)/);
 if(m&&m[1]===pageId&&c.works[+m[2]]){
  var w=c.works[+m[2]];
  setMain('<div class="fx-single"><a class="fx-back" href="/creator-'+pageId+'">← 作品一覧へ戻る</a>'
  +'<h1>'+esc(w.title)+'</h1>'
  +(w.image?'<img src="'+esc(w.image)+'" alt="'+esc(w.title)+'">':'')
  +(w.desc?'<div class="fx-desc">'+esc(w.desc)+'</div>':'')
  +(w.video?'<video controls preload="metadata" playsinline poster="'+esc(w.image)+'" src="'+esc(w.video)+'"></video>':'')
  +(w.link?'<a class="fx-buy" href="'+esc(w.link)+'" target="_blank" rel="sponsored noopener">本編はこちら（PR）</a>':'')
  +'</div>');
  return;
 }
 setMain('<div class="fx-head">'+(c.photo?'<img class="fx-avatar" src="'+esc(c.photo)+'" alt="'+esc(c.name)+'">':'')+'<h1>'+esc(c.name)+'</h1><p class="fx-count">全'+c.works.length+'作品</p>'
 +(c.bio?'<div class="fx-bio">'+esc(c.bio)+'</div>':'')+'</div>'
 +'<div class="fx-grid">'+c.works.map(function(w){return cardHTML(w,c.name);}).join('')+'</div>');
}
function hideAge(){
 try{if(localStorage.getItem('ageVerified')){document.querySelectorAll('#ageGate,[id*=age i],[class*=age i]').forEach(function(x){x.style.display='none';});}}catch(e){}
}
var rendered=false;
function render(){
 if(rendered)return;rendered=true;
 try{
  if(isTop)renderTop();else if(isCreators)renderCreators();else renderCreator();
  hideAge();
  for(var i=1;i<10000;i++){realClearTimeout(i);realClearInterval(i);}
  window.setTimeout=function(){return 0;};
  window.clearTimeout=function(){};
 }catch(e){document.documentElement.classList.add('fx-ready');}
}
document.addEventListener('click',function(e){
 var btn=e.target.closest?e.target.closest('button,a'):null;
 if(btn&&/18歳以上/.test(btn.textContent||'')){
  try{localStorage.setItem('ageVerified','1');}catch(err){}
  var gate=btn.closest('#ageGate,[id*=age i],[class*=age i],dialog')||document.querySelector('#ageGate');
  if(gate)gate.style.display='none';
 }
 var a=e.target.closest?e.target.closest('a'):null;if(!a)return;
 if(a.classList.contains('fx-back')&&pageId&&a.getAttribute('href')==='/creator-'+pageId){
  e.preventDefault();e.stopImmediatePropagation();history.pushState(null,'','/creator-'+pageId);renderCreator();window.scrollTo(0,0);return;
 }
 if(pageId&&a.classList.contains('fx-cardlink')){
  var href=a.getAttribute('href')||'';
  if(href.indexOf('/creator-'+pageId+'#work-')===0){
   e.preventDefault();e.stopImmediatePropagation();history.pushState(null,'',href);renderCreator();window.scrollTo(0,0);
  }
 }
},true);
window.addEventListener('hashchange',function(e){e.stopImmediatePropagation();if(pageId&&DATA){renderCreator();window.scrollTo(0,0);}},true);
window.addEventListener('popstate',function(e){e.stopImmediatePropagation();if(pageId&&DATA){renderCreator();window.scrollTo(0,0);}},true);
if(document.readyState==='loading'){
 document.addEventListener('DOMContentLoaded',function(){realTimeout(render,900);});
}else{realTimeout(render,900);}
window.addEventListener('load',function(){realTimeout(render,300);});
})();
;(function(){'use strict';
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var pid=m[1];
var rt=window.setTimeout.bind(window);
document.documentElement.classList.remove('fx-ready');
function extractObj(text,start){var i=text.indexOf('{',start);if(i<0)return null;var depth=0,q=null;for(var j=i;j<text.length;j++){var ch=text[j];if(q){if(ch==='\\'){j++;}else if(ch===q){q=null;}}else if(ch==='"'||ch==="'"||ch==='`'){q=ch;}else if(ch==='{'){depth++;}else if(ch==='}'){depth--;if(depth===0)return text.slice(i,j+1);}}return null;}
function parseSource(html){
 var doc=new DOMParser().parseFromString(html,'text/html');var scripts='';
 doc.querySelectorAll('script').forEach(function(s){scripts+=s.textContent+'\n';});
 var out={};var idx=scripts.indexOf('const creators');
 if(idx>=0){var obj=extractObj(scripts,idx);if(obj){try{out=Function('return ('+obj+')')()||{};}catch(e){}}}
 var re=/creators\.([a-g])\s*=\s*\{/g;var mm;
 while((mm=re.exec(scripts))){var o2=extractObj(scripts,mm.index);if(o2){try{out[mm[1]]=Function('return ('+o2+')')();}catch(e){}}}
 return out;
}
function normSrc(w){if(!w||typeof w!=='object')return null;return{title:w.title||w.name||'',desc:w.description||w.desc||w.intro||w.text||w.body||'',image:w.image||w.img||w.thumbnail||w.thumb||'',video:w.video||w.sample||w.movie||w.preview||w.v||'',link:w.link||w.affiliate||w.url||w.href||w.pr||w.l||w.u||''};}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function apply(src){
 var c=src[pid];if(!c)return;
 var arr=Array.isArray(c)?c:(c.works||c.items||c.list||c.videos||[]);
 if(!Array.isArray(arr)||!arr.length){Object.keys(c).forEach(function(k){if(Array.isArray(c[k])&&c[k].length)arr=c[k];});}
 var works=arr.map(normSrc).filter(Boolean);
 var hash=location.hash.match(/work-[a-g]-(\d+)/);
 if(hash&&works[+hash[1]]){
  var w=works[+hash[1]];var single=document.querySelector('.fx-single');
  if(single){
   var h=single.querySelector('h1');if(h&&w.title)h.textContent=w.title;
   var img=single.querySelector('img');if(img&&w.image){img.src=w.image;img.alt=w.title;}
   var desc=single.querySelector('.fx-desc');
   if(w.desc){if(!desc){desc=document.createElement('div');desc.className='fx-desc';single.insertBefore(desc,single.querySelector('video')||single.querySelector('.fx-buy'));}desc.textContent=w.desc;}
   var video=single.querySelector('video');
   if(w.video){if(!video){video=document.createElement('video');video.controls=true;video.preload='metadata';video.setAttribute('playsinline','');single.insertBefore(video,single.querySelector('.fx-buy'));}video.src=w.video;video.poster=w.image||'';}
   var buy=single.querySelector('.fx-buy');
   if(w.link){if(!buy){buy=document.createElement('a');buy.className='fx-buy';buy.textContent='本編はこちら（PR）';single.appendChild(buy);}buy.href=w.link;buy.target='_blank';buy.rel='sponsored noopener';}
  }
 }else{
  document.querySelectorAll('.fx-card').forEach(function(card,i){
   var w=works[i];if(!w)return;
   var t=card.querySelector('.fx-title');if(t&&w.title)t.textContent=w.title;
   var img=card.querySelector('img');if(img&&w.image){img.src=w.image;img.alt=w.title;}
   var pr=card.querySelector('.fx-pr');if(pr&&w.link){pr.href=w.link;pr.target='_blank';pr.rel='sponsored noopener';pr.classList.remove('fx-cardlink');}
  });
 }
}
var tries=0;
function waitRender(){
 document.documentElement.classList.remove('fx-ready');
 if(document.querySelector('.fx-wrap')){
  fetch(location.pathname,{cache:'force-cache'}).then(function(r){return r.text();}).then(function(html){try{apply(parseSource(html));}catch(e){}document.documentElement.classList.add('fx-ready');}).catch(function(){document.documentElement.classList.add('fx-ready');});
  return;
 }
 if(++tries>200){document.documentElement.classList.add('fx-ready');return;}
 rt(waitRender,30);
}
rt(waitRender,30);
})();
;(function(){'use strict';
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var pid=m[1];var rt=window.setTimeout.bind(window);var cache=null;
function extractObj(text,start){var i=text.indexOf('{',start);if(i<0)return null;var depth=0,q=null;for(var j=i;j<text.length;j++){var ch=text[j];if(q){if(ch==='\\'){j++;}else if(ch===q){q=null;}}else if(ch==='"'||ch==="'"||ch==='`'){q=ch;}else if(ch==='{'){depth++;}else if(ch==='}'){depth--;if(depth===0)return text.slice(i,j+1);}}return null;}
function load(){if(cache)return Promise.resolve(cache);return fetch(location.pathname,{cache:'force-cache'}).then(function(r){return r.text();}).then(function(html){var doc=new DOMParser().parseFromString(html,'text/html');var scripts='';doc.querySelectorAll('script').forEach(function(s){scripts+=s.textContent+'\n';});var out={};var idx=scripts.indexOf('const creators');if(idx>=0){var obj=extractObj(scripts,idx);if(obj){try{out=Function('return ('+obj+')')()||{};}catch(e){}}}var re=/creators\.([a-g])\s*=\s*\{/g;var mm;while((mm=re.exec(scripts))){var o2=extractObj(scripts,mm.index);if(o2){try{out[mm[1]]=Function('return ('+o2+')')();}catch(e){}}}cache=out;return out;});}
function apply(){
 load().then(function(src){
  var c=src[pid];if(!c)return;var arr=Array.isArray(c)?c:(c.works||c.items||c.list||c.videos||[]);
  if(!Array.isArray(arr)||!arr.length){Object.keys(c).forEach(function(k){if(Array.isArray(c[k])&&c[k].length)arr=c[k];});}
  var hash=location.hash.match(/work-[a-g]-(\d+)/);if(!hash)return;var raw=arr[+hash[1]];if(!raw)return;
  var w={title:raw.title||raw.name||'',desc:raw.description||raw.desc||raw.intro||raw.text||raw.body||'',image:raw.image||raw.img||raw.thumbnail||raw.thumb||'',video:raw.video||raw.sample||raw.movie||raw.preview||raw.v||'',link:raw.link||raw.affiliate||raw.url||raw.href||raw.pr||raw.l||raw.u||''};
  var single=document.querySelector('.fx-single');if(!single)return;
  var h=single.querySelector('h1');if(h&&w.title)h.textContent=w.title;
  var img=single.querySelector('img');if(img&&w.image){img.src=w.image;img.alt=w.title;}
  var desc=single.querySelector('.fx-desc');if(w.desc){if(!desc){desc=document.createElement('div');desc.className='fx-desc';single.insertBefore(desc,single.querySelector('video')||single.querySelector('.fx-buy'));}desc.textContent=w.desc;}
  var video=single.querySelector('video');if(w.video){if(!video){video=document.createElement('video');video.controls=true;video.preload='metadata';video.setAttribute('playsinline','');single.insertBefore(video,single.querySelector('.fx-buy'));}video.src=w.video;video.poster=w.image||'';}
  var buy=single.querySelector('.fx-buy');if(w.link){if(!buy){buy=document.createElement('a');buy.className='fx-buy';buy.textContent='本編はこちら（PR）';single.appendChild(buy);}buy.href=w.link;buy.target='_blank';buy.rel='sponsored noopener';}
 }).catch(function(){});
}
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a.fx-cardlink'):null;if(a)rt(apply,80);},false);
window.addEventListener('hashchange',function(){rt(apply,80);});
window.addEventListener('popstate',function(){rt(apply,80);});
})();
;(function(){'use strict';
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var pid=m[1];var rt=window.setTimeout.bind(window);var cache=null;
function load(){if(cache)return Promise.resolve(cache);return fetch(location.pathname,{cache:'force-cache'}).then(function(r){return r.text();}).then(function(html){
 var doc=new DOMParser().parseFromString(html,'text/html');var works={a:[],b:[],c:[],d:[],e:[],f:[],g:[]};var cur=null;
 doc.querySelectorAll('script').forEach(function(s){
  s.textContent.split('\n').forEach(function(line){
   var cm=line.match(/^\s*([a-g]):\{name:/)||line.match(/creators\.([a-g])\s*=\s*\{name:/);
   if(cm)cur=cm[1];
   var t=line.trim();
   if(cur&&t.indexOf('{title:')===0){
    var objText=t.replace(/,?\]?\}?;?$/,function(x){return x.indexOf('}')>=0?'}':'';});
    if(objText.slice(-1)!=='}')objText+='}';
    try{var w=Function('return ('+objText+')')();if(w&&w.title)works[cur].push(w);}catch(e){}
   }
  });
 });
 cache=works;return works;
});}
function apply(){
 return load().then(function(works){
  var arr=works[pid]||[];
  var hash=location.hash.match(/work-[a-g]-(\d+)/);
  if(hash&&arr[+hash[1]]){
   var raw=arr[+hash[1]];var single=document.querySelector('.fx-single');if(!single)return;
   var h=single.querySelector('h1');if(h&&raw.title)h.textContent=raw.title;
   var img=single.querySelector('img');if(img&&raw.image){img.src=raw.image;img.alt=raw.title;}
   var descText=raw.description||raw.desc||raw.intro||raw.text||'';
   var desc=single.querySelector('.fx-desc');if(descText){if(!desc){desc=document.createElement('div');desc.className='fx-desc';single.insertBefore(desc,single.querySelector('video')||single.querySelector('.fx-buy'));}desc.textContent=descText;}
   var video=single.querySelector('video');if(raw.video){if(!video){video=document.createElement('video');video.controls=true;video.preload='metadata';video.setAttribute('playsinline','');single.insertBefore(video,single.querySelector('.fx-buy'));}video.src=raw.video;video.poster=raw.image||'';}
   var link=raw.affiliate||raw.link||raw.url||'';var buy=single.querySelector('.fx-buy');
   if(link){if(!buy){buy=document.createElement('a');buy.className='fx-buy';buy.textContent='本編はこちら（PR）';single.appendChild(buy);}buy.href=link;buy.target='_blank';buy.rel='sponsored noopener';}
  }else{
   document.querySelectorAll('.fx-card').forEach(function(card,i){var raw=arr[i];if(!raw)return;var t=card.querySelector('.fx-title');if(t&&raw.title)t.textContent=raw.title;var img=card.querySelector('img');if(img&&raw.image){img.src=raw.image;img.alt=raw.title;}var pr=card.querySelector('.fx-pr');var link=raw.affiliate||raw.link||raw.url||'';if(pr&&link){pr.href=link;pr.target='_blank';pr.rel='sponsored noopener';pr.classList.remove('fx-cardlink');}});
  }
 }).catch(function(){});
}
var tries=0;
function waitRender(){document.documentElement.classList.remove('fx-ready');if(document.querySelector('.fx-wrap')){apply().then(function(){document.documentElement.classList.add('fx-ready');});return;}if(++tries>300){document.documentElement.classList.add('fx-ready');return;}rt(waitRender,30);}
rt(waitRender,30);
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a.fx-cardlink'):null;if(a)rt(apply,80);},false);
window.addEventListener('hashchange',function(){rt(apply,80);});
window.addEventListener('popstate',function(){rt(apply,80);});
})();
;(function(){'use strict';
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var pid=m[1];var rt=window.setTimeout.bind(window);var cache=null;
var COUNTS={a:12,b:3,c:1,d:1,e:1,f:15,g:8};
function extractAt(text,i){var depth=0,q=null;for(var j=i;j<text.length;j++){var ch=text[j];if(q){if(ch==='\\'){j++;}else if(ch===q){q=null;}}else if(ch==='"'||ch==="'"||ch==='`'){q=ch;}else if(ch==='{'){depth++;}else if(ch==='}'){depth--;if(depth===0)return text.slice(i,j+1);}}return null;}
function load(){if(cache)return Promise.resolve(cache);return fetch(location.pathname,{cache:'force-cache'}).then(function(r){return r.text();}).then(function(html){
 var doc=new DOMParser().parseFromString(html,'text/html');var all=[];var seen={};
 doc.querySelectorAll('script').forEach(function(s){
  var text=s.textContent;var idx=0;
  while(true){idx=text.indexOf('{title:',idx);if(idx<0)break;var obj=extractAt(text,idx);idx+=8;if(!obj)continue;try{var w=Function('return ('+obj+')')();if(w&&w.title&&!seen[w.title]){seen[w.title]=1;all.push(w);}}catch(e){}}
 });
 var works={};var pos=0;
 Object.keys(COUNTS).forEach(function(id){works[id]=all.slice(pos,pos+COUNTS[id]);pos+=COUNTS[id];});
 cache=works;return works;
});}
function apply(){
 return load().then(function(works){
  var arr=works[pid]||[];var hash=location.hash.match(/work-[a-g]-(\d+)/);
  if(hash&&arr[+hash[1]]){
   var raw=arr[+hash[1]];var single=document.querySelector('.fx-single');if(!single)return;
   var h=single.querySelector('h1');if(h&&raw.title)h.textContent=raw.title;
   var img=single.querySelector('img');if(img&&raw.image){img.src=raw.image;img.alt=raw.title;}
   var descText=raw.description||raw.desc||raw.intro||raw.text||'';var desc=single.querySelector('.fx-desc');
   if(descText){if(!desc){desc=document.createElement('div');desc.className='fx-desc';single.insertBefore(desc,single.querySelector('video')||single.querySelector('.fx-buy'));}desc.textContent=descText;}
   var video=single.querySelector('video');if(raw.video){if(!video){video=document.createElement('video');video.controls=true;video.preload='metadata';video.setAttribute('playsinline','');single.insertBefore(video,single.querySelector('.fx-buy'));}video.src=raw.video;video.poster=raw.image||'';}
   var link=raw.affiliate||raw.link||raw.url||'';var buy=single.querySelector('.fx-buy');
   if(link){if(!buy){buy=document.createElement('a');buy.className='fx-buy';buy.textContent='本編はこちら（PR）';single.appendChild(buy);}buy.href=link;buy.target='_blank';buy.rel='sponsored noopener';}
  }else{
   document.querySelectorAll('.fx-card').forEach(function(card,i){var raw=arr[i];if(!raw)return;var t=card.querySelector('.fx-title');if(t&&raw.title)t.textContent=raw.title;var img=card.querySelector('img');if(img&&raw.image){img.src=raw.image;img.alt=raw.title;}var pr=card.querySelector('.fx-pr');var link=raw.affiliate||raw.link||raw.url||'';if(pr&&link){pr.href=link;pr.target='_blank';pr.rel='sponsored noopener';pr.classList.remove('fx-cardlink');}});
  }
 }).catch(function(){});
}
var tries=0;
function waitRender(){document.documentElement.classList.remove('fx-ready');if(document.querySelector('.fx-wrap')){apply().then(function(){document.documentElement.classList.add('fx-ready');});return;}if(++tries>300){document.documentElement.classList.add('fx-ready');return;}rt(waitRender,30);}
rt(waitRender,30);
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a.fx-cardlink'):null;if(a)rt(apply,80);},false);
window.addEventListener('hashchange',function(){rt(apply,80);});
window.addEventListener('popstate',function(){rt(apply,80);});
})();
;(function(){'use strict';
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var pid=m[1];var rt=window.setTimeout.bind(window);var cache=null;
function extractAt(text,i){var depth=0,q=null;for(var j=i;j<text.length;j++){var ch=text[j];if(q){if(ch==='\\'){j++;}else if(ch===q){q=null;}}else if(ch==='"'||ch==="'"||ch==='`'){q=ch;}else if(ch==='{'){depth++;}else if(ch==='}'){depth--;if(depth===0)return text.slice(i,j+1);}}return null;}
function load(){if(cache)return Promise.resolve(cache);return fetch(location.pathname,{cache:'force-cache'}).then(function(r){return r.text();}).then(function(html){
 var doc=new DOMParser().parseFromString(html,'text/html');var works={a:[],b:[],c:[],d:[],e:[],f:[],g:[]};var seen={};
 doc.querySelectorAll('script').forEach(function(s){
  var text=s.textContent;var re=/(?:^|[,{;]\s*)([a-g]):\{name:|creators\.([a-g])\s*=\s*\{name:|\{title:/g;var cur=null;var mm;
  while((mm=re.exec(text))){
   if(mm[1]||mm[2]){cur=mm[1]||mm[2];continue;}
   if(!cur)continue;
   var obj=extractAt(text,mm.index);if(!obj)continue;
   try{var w=Function('return ('+obj+')')();var key=cur+':'+w.title;if(w&&w.title&&!seen[key]){seen[key]=1;works[cur].push(w);}}catch(e){}
  }
 });
 cache=works;return works;
});}
function apply(){
 return load().then(function(works){
  var arr=works[pid]||[];var hash=location.hash.match(/work-[a-g]-(\d+)/);
  if(hash&&arr[+hash[1]]){
   var raw=arr[+hash[1]];var single=document.querySelector('.fx-single');if(!single)return;
   var h=single.querySelector('h1');if(h&&raw.title)h.textContent=raw.title;
   var img=single.querySelector('img');if(img&&raw.image){img.src=raw.image;img.alt=raw.title;}
   var descText=raw.description||raw.desc||raw.intro||raw.text||'';var desc=single.querySelector('.fx-desc');
   if(descText){if(!desc){desc=document.createElement('div');desc.className='fx-desc';single.insertBefore(desc,single.querySelector('video')||single.querySelector('.fx-buy'));}desc.textContent=descText;}
   var video=single.querySelector('video');if(raw.video){if(!video){video=document.createElement('video');video.controls=true;video.preload='metadata';video.setAttribute('playsinline','');single.insertBefore(video,single.querySelector('.fx-buy'));}video.src=raw.video;video.poster=raw.image||'';}
   var link=raw.affiliate||raw.link||raw.url||'';var buy=single.querySelector('.fx-buy');
   if(link){if(!buy){buy=document.createElement('a');buy.className='fx-buy';buy.textContent='本編はこちら（PR）';single.appendChild(buy);}buy.href=link;buy.target='_blank';buy.rel='sponsored noopener';}
  }else{
   document.querySelectorAll('.fx-card').forEach(function(card,i){var raw=arr[i];if(!raw)return;var t=card.querySelector('.fx-title');if(t&&raw.title)t.textContent=raw.title;var img=card.querySelector('img');if(img&&raw.image){img.src=raw.image;img.alt=raw.title;}var pr=card.querySelector('.fx-pr');var link=raw.affiliate||raw.link||raw.url||'';if(pr&&link){pr.href=link;pr.target='_blank';pr.rel='sponsored noopener';pr.classList.remove('fx-cardlink');}});
  }
 }).catch(function(){});
}
var tries=0;
function waitRender(){document.documentElement.classList.remove('fx-ready');if(document.querySelector('.fx-wrap')){apply().then(function(){document.documentElement.classList.add('fx-ready');});return;}if(++tries>300){document.documentElement.classList.add('fx-ready');return;}rt(waitRender,30);}
rt(waitRender,30);
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a.fx-cardlink'):null;if(a)rt(apply,80);},false);
window.addEventListener('hashchange',function(){rt(apply,80);});
window.addEventListener('popstate',function(){rt(apply,80);});
})();
;(function(){'use strict';
var m=location.pathname.match(/creator-([a-g])(?:\.html)?\/?$/);if(!m)return;var pid=m[1];var rt=window.setTimeout.bind(window);var cache=null;
function extractAt(text,i){var depth=0,q=null;for(var j=i;j<text.length;j++){var ch=text[j];if(q){if(ch==='\\'){j++;}else if(ch===q){q=null;}}else if(ch==='"'||ch==="'"||ch==='`'){q=ch;}else if(ch==='{'){depth++;}else if(ch==='}'){depth--;if(depth===0)return text.slice(i,j+1);}}return null;}
function field(obj,key){
 var re=new RegExp('(?:^|[,{])\\s*'+key+'\\s*:\\s*("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')');
 var mm=obj.match(re);if(!mm)return '';
 var s=mm[1].slice(1,-1);
 return s.replace(/\\n/g,'\n').replace(/\\r/g,'').replace(/\\t/g,' ').replace(/\\"/g,'"').replace(/\\'/g,"'").replace(/\\\\/g,'\\');
}
function load(){if(cache)return Promise.resolve(cache);return fetch(location.pathname,{cache:'force-cache'}).then(function(r){return r.text();}).then(function(html){
 var doc=new DOMParser().parseFromString(html,'text/html');var works={a:[],b:[],c:[],d:[],e:[],f:[],g:[]};var seen={};
 doc.querySelectorAll('script').forEach(function(s){
  var text=s.textContent;var re=/(?:^|[,{;]\s*)([a-g]):\{name:|creators\.([a-g])\s*=\s*\{name:|\{title:/g;var cur=null;var mm;
  while((mm=re.exec(text))){
   if(mm[1]||mm[2]){cur=mm[1]||mm[2];continue;}
   if(!cur)continue;
   var obj=extractAt(text,mm.index);if(!obj)continue;
   var w={title:field(obj,'title'),description:field(obj,'description')||field(obj,'desc')||field(obj,'intro')||field(obj,'text'),image:field(obj,'image')||field(obj,'img')||field(obj,'thumbnail'),video:field(obj,'video')||field(obj,'sample')||field(obj,'movie'),affiliate:field(obj,'affiliate')||field(obj,'link')||field(obj,'url')};
   var key=cur+':'+w.title;if(w.title&&!seen[key]){seen[key]=1;works[cur].push(w);}
  }
 });
 cache=works;return works;
});}
function apply(){
 return load().then(function(works){
  var arr=works[pid]||[];var hash=location.hash.match(/work-[a-g]-(\d+)/);
  if(hash&&arr[+hash[1]]){
   var raw=arr[+hash[1]];var single=document.querySelector('.fx-single');if(!single)return;
   var h=single.querySelector('h1');if(h&&raw.title)h.textContent=raw.title;
   var img=single.querySelector('img');if(img&&raw.image){img.src=raw.image;img.alt=raw.title;}
   var desc=single.querySelector('.fx-desc');if(raw.description){if(!desc){desc=document.createElement('div');desc.className='fx-desc';single.insertBefore(desc,single.querySelector('video')||single.querySelector('.fx-buy'));}desc.textContent=raw.description;}
   var video=single.querySelector('video');if(raw.video){if(!video){video=document.createElement('video');video.controls=true;video.preload='metadata';video.setAttribute('playsinline','');single.insertBefore(video,single.querySelector('.fx-buy'));}video.src=raw.video;video.poster=raw.image||'';}
   var buy=single.querySelector('.fx-buy');if(raw.affiliate){if(!buy){buy=document.createElement('a');buy.className='fx-buy';buy.textContent='本編はこちら（PR）';single.appendChild(buy);}buy.href=raw.affiliate;buy.target='_blank';buy.rel='sponsored noopener';}
  }else{
   document.querySelectorAll('.fx-card').forEach(function(card,i){var raw=arr[i];if(!raw)return;var t=card.querySelector('.fx-title');if(t&&raw.title)t.textContent=raw.title;var img=card.querySelector('img');if(img&&raw.image){img.src=raw.image;img.alt=raw.title;}var pr=card.querySelector('.fx-pr');if(pr&&raw.affiliate){pr.href=raw.affiliate;pr.target='_blank';pr.rel='sponsored noopener';pr.classList.remove('fx-cardlink');}});
  }
 }).catch(function(){});
}
var tries=0;
function waitRender(){document.documentElement.classList.remove('fx-ready');if(document.querySelector('.fx-wrap')){apply().then(function(){document.documentElement.classList.add('fx-ready');});return;}if(++tries>300){document.documentElement.classList.add('fx-ready');return;}rt(waitRender,30);}
rt(waitRender,30);
document.addEventListener('click',function(e){var a=e.target.closest?e.target.closest('a.fx-cardlink'):null;if(a)rt(apply,80);},false);
window.addEventListener('hashchange',function(){rt(apply,80);});
window.addEventListener('popstate',function(){rt(apply,80);});
})();
