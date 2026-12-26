(function(){'use strict';
if(window.__fx20261227b)return;window.__fx20261227b=1;
var path=location.pathname;
var cm=path.match(/creator-([a-g])(?:\.html)?\/?$/);
var pageId=cm?cm[1]:null;
var isCreators=/\/creators(?:\.html)?\/?$/.test(path);
var isTop=path==='/'||/\/index(?:\.html)?\/?$/.test(path);
if(!pageId&&!isCreators&&!isTop)return;
var COUNTS={a:12,b:3,c:1,d:1,e:1,f:15,g:8};
var NAMES={a:'アオハルch',b:'宮田富本',c:'朝日屋あさひ☀️☀️',d:'ジョン・ウィッグ',e:'花@個別指導はな先生',f:'Kaito',g:'いぶ'};
var KEYS=['a','b','c','d','e','f','g'];
/* 後追い書き換え（チラつきの原因）を最初の描画前に止める */
var realTimeout=window.setTimeout.bind(window);
window.setInterval=function(){return 0;};
window.setTimeout=function(){return 0;};
window.clearInterval=function(){};
window.clearTimeout=function(){};
window.MutationObserver=function(){this.observe=function(){};this.disconnect=function(){};this.takeRecords=function(){return[];};};
function stop(e){e.stopImmediatePropagation();}
window.addEventListener('scroll',stop,true);
window.addEventListener('resize',stop,true);
window.addEventListener('hashchange',function(e){e.stopImmediatePropagation();if(rendered)render();},true);
window.addEventListener('popstate',function(e){e.stopImmediatePropagation();if(rendered)render();},true);
var origAdd=window.addEventListener.bind(window);
window.addEventListener=function(type,fn,opt){if(type==='load'||type==='hashchange'||type==='popstate')return;return origAdd(type,fn,opt);};
/* 年齢確認済みなら最初から出さない */
function ageOk(){try{return !!(sessionStorage.getItem('ageVerified')||sessionStorage.getItem('ageConfirmed')||localStorage.getItem('ageVerified')||localStorage.getItem('ageConfirmed'));}catch(e){return false;}}
if(ageOk())document.documentElement.classList.add('fx-age-ok');
var AGE='#ageGate,.age-gate,#ageModal,.age-modal,#ageCheck,.age-check,.age-overlay';
var style=document.createElement('style');
style.textContent='html{background:#fff5f8}body{visibility:hidden!important}html.fx-ready body{visibility:visible!important}'
+'*{animation:none!important;transition:none!important}'
+'html.fx-age-ok '+AGE.split(',').join(',html.fx-age-ok ')+'{display:none!important}'
+'html:not(.fx-age-ok) '+AGE.split(',').join(',html:not(.fx-age-ok) ')+'{position:fixed!important;inset:0!important;z-index:99999!important;display:flex!important;align-items:center!important;justify-content:center!important;overflow-y:auto!important;padding:16px!important;box-sizing:border-box!important}'
+AGE.split(',').map(function(s){return s+'>div';}).join(',')+'{width:min(92vw,430px)!important;max-width:min(92vw,430px)!important;max-height:92dvh!important;overflow-y:auto!important;margin:auto!important;box-sizing:border-box!important}'
+AGE.split(',').map(function(s){return s+' button';}).join(',')+'{display:block!important;width:100%!important;min-height:52px!important;margin:12px 0!important;font-size:16px!important;visibility:visible!important;opacity:1!important}'
+AGE.split(',').map(function(s){return s+' a';}).join(',')+'{display:block!important;text-align:center!important;padding:10px!important;visibility:visible!important;opacity:1!important}'
+'.fx-wrap{max-width:920px;margin:0 auto;padding:16px 12px 40px;box-sizing:border-box}'
+'.fx-h{font-size:22px;margin:8px 0 14px}.fx-sub{color:#666;font-size:14px;margin:0 0 14px}'
+'.fx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 10px}'
+'.fx-card{background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.12);display:flex;flex-direction:column}'
+'.fx-card a{text-decoration:none;color:inherit}'
+'.fx-thumb{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#eee}'
+'.fx-title{font-size:14px;line-height:1.45;margin:8px 8px 4px;text-align:left;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.9em}'
+'.fx-name{font-size:12px;color:#888;margin:0 8px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'.fx-pr{display:block;margin:auto 8px 10px;background:#ff4d8d;color:#fff!important;text-align:center;padding:9px 4px;border-radius:6px;font-size:13px;font-weight:700}'
+'.fx-creators-link{display:block;text-align:center;margin:22px auto 0;max-width:420px;background:#fff;border:2px solid #ff4d8d;color:#ff4d8d!important;padding:12px;border-radius:8px;font-weight:700;text-decoration:none}'
+'.fx-creator-card{text-align:center;padding-bottom:14px}'
+'.fx-avatar{display:block;width:112px;height:112px;border-radius:50%;object-fit:cover;margin:18px auto 10px;background:#eee}'
+'.fx-creator-name{font-size:16px;margin:0 8px 6px;line-height:1.4;overflow-wrap:anywhere}'
+'.fx-count{color:#888;font-size:13px;margin:0}'
+'.fx-profile{text-align:center;margin-bottom:18px}.fx-bio{color:#555;font-size:14px;line-height:1.7;white-space:pre-wrap;text-align:left}'
+'.fx-detail{max-width:760px;margin:0 auto}.fx-detail h1{font-size:20px;line-height:1.5}'
+'.fx-detail-img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#eee;border-radius:10px}'
+'.fx-desc{white-space:pre-wrap;line-height:1.8;font-size:15px}'
+'.fx-video{display:block;width:100%;aspect-ratio:16/9;background:#000;border-radius:10px;margin:16px 0}'
+'.fx-detail .fx-pr{margin:16px 0;padding:14px;font-size:16px}'
+'.fx-back{display:inline-block;margin:10px 0;color:#ff4d8d;font-weight:700;text-decoration:none}';
(document.head||document.documentElement).appendChild(style);
document.addEventListener('click',function(e){
var t=e.target.closest?e.target.closest('button,a'):null;
if(t&&/18歳以上|はい.*入場|入場する/.test(t.textContent||'')){
try{sessionStorage.setItem('ageVerified','1');localStorage.setItem('ageVerified','1');localStorage.setItem('ageConfirmed','1');}catch(err){}
document.documentElement.classList.add('fx-age-ok');
document.querySelectorAll(AGE).forEach(function(g){g.style.setProperty('display','none','important');});
}
},true);
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function norm(w){w=w||{};return{title:w.title||w.name||'',image:w.image||w.thumbnail||w.thumb||w.img||w.poster||'',desc:w.desc||w.description||w.text||'',video:w.video||w.sampleVideo||w.videoUrl||w.sample||'',link:w.link||w.affiliate||w.url||w.purchaseUrl||w.affiliateUrl||''};}
function sameTitle(a,b){a=String(a||'').trim();b=String(b||'').trim();if(!a||!b)return false;return a===b||a.indexOf(b)===0||b.indexOf(a)===0;}
function mergeWork(list,w){if(!w.title)return;for(var i=0;i<list.length;i++){if(sameTitle(list[i].title,w.title)){var o=list[i];if(w.title.length>o.title.length)o.title=w.title;if(!o.image)o.image=w.image;if((w.desc||'').length>(o.desc||'').length)o.desc=w.desc;if(!o.video)o.video=w.video;if(!o.link)o.link=w.link;return;}}list.push(w);}
function field(obj,name){var m=obj.match(new RegExp(name+'\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"'));if(!m)return '';try{return JSON.parse('"'+m[1]+'"');}catch(e){return m[1];}}
function extractAt(text,start){var depth=0,inStr=false,escCh=false;for(var i=start;i<text.length;i++){var c=text[i];if(inStr){if(escCh)escCh=false;else if(c==='\\')escCh=true;else if(c==='"')inStr=false;continue;}if(c==='"')inStr=true;else if(c==='{')depth++;else if(c==='}'){depth--;if(depth===0)return text.slice(start,i+1);}}return text.slice(start,start+3000);}
/* 元データ（ページ内スクリプト）から動画・リンク等を描画前に補完する。通信・後追い描画はしない */
function parseScriptWorks(){
var text='';document.querySelectorAll('script').forEach(function(s){text+=s.textContent+'\n';});
var markers=[],m,re=/(?:([a-g])\s*:\s*\{\s*name\s*:|creators\.([a-g])\s*=)/g;
while((m=re.exec(text)))markers.push({idx:m.index,k:m[1]||m[2]});
var out=[],re2=/\{\s*title\s*:/g;
while((m=re2.exec(text))){
var obj=extractAt(text,m.index);
var w=norm({title:field(obj,'title'),image:field(obj,'image'),desc:field(obj,'desc')||field(obj,'description'),video:field(obj,'video')||field(obj,'sampleVideo')||field(obj,'videoUrl'),link:field(obj,'affiliate')||field(obj,'link')||field(obj,'url')});
if(!w.title)continue;
var cur=null;for(var i=0;i<markers.length;i++){if(markers[i].idx<m.index)cur=markers[i].k;else break;}
w._k=cur;out.push(w);
}
return out;
}
var DATA=null,TOP=null,rendered=false;
function collect(){
if(DATA)return DATA;
var root=null;try{root=window.creators||null;}catch(e){}
if(!root){try{root=(0,eval)('typeof creators!=="undefined"?creators:null');}catch(e){}}
DATA={};
KEYS.forEach(function(k){
var c=(root&&root[k])||{};
var works=[];
Object.keys(c).forEach(function(key){if(Array.isArray(c[key]))c[key].forEach(function(w){if(w&&typeof w==='object'&&(w.title||w.name))mergeWork(works,norm(w));});});
DATA[k]={name:k==='e'?NAMES.e:(c.name||NAMES[k]),photo:c.photo||c.avatar||c.profileImage||c.image||c.icon||'',bio:c.bio||c.description||c.profile||'',works:works};
});
/* 既存DOM（詳細・カード）から不足分だけ取り込む */
document.querySelectorAll('article,.work-card,.card').forEach(function(el){
var a=el.querySelector('a[href*="#work-"]');var k=pageId;
if(a){var mm=(a.getAttribute('href')||'').match(/#work-([a-g])-/);if(mm)k=mm[1];}
if(!k||!DATA[k])return;
var h=el.querySelector('h1,h2,h3');var img=el.querySelector('img');var p=el.querySelector('p');
var vid=el.querySelector('video');var pr=null;
el.querySelectorAll('a[href^="http"]').forEach(function(x){if(!pr&&/PR|本編/.test(x.textContent||''))pr=x;});
if(h)mergeWork(DATA[k].works,norm({title:h.textContent.trim(),image:img?(img.getAttribute('src')||''):'' ,desc:p?p.textContent.trim():'',video:vid?(vid.getAttribute('src')||(vid.querySelector('source')?vid.querySelector('source').getAttribute('src'):'')||''):'' ,link:pr?pr.href:''}));
});
/* スクリプト内データで全作品の動画・PRリンクを補完（宮田富本含む） */
var parsed=parseScriptWorks();
KEYS.forEach(function(k){DATA[k].works.forEach(function(w){parsed.forEach(function(p){if(sameTitle(w.title,p.title)){if(!w.image)w.image=p.image;if((p.desc||'').length>(w.desc||'').length)w.desc=p.desc;if(!w.video)w.video=p.video;if(!w.link)w.link=p.link;}});});});
parsed.forEach(function(p){if(p._k&&DATA[p._k]&&DATA[p._k].works.length<COUNTS[p._k]){
var exists=KEYS.some(function(k){return DATA[k].works.some(function(w){return sameTitle(w.title,p.title);});});
if(!exists)mergeWork(DATA[p._k].works,p);
}});
KEYS.forEach(function(k){DATA[k].works=DATA[k].works.slice(0,COUNTS[k]);if(!DATA[k].photo&&DATA[k].works[0])DATA[k].photo=DATA[k].works[0].image;});
var rest=[];KEYS.forEach(function(k){if(k!=='c')DATA[k].works.forEach(function(w,i){rest.push({k:k,i:i,w:w});});});
for(var i=rest.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=rest[i];rest[i]=rest[j];rest[j]=tmp;}
TOP=rest.concat(DATA.c.works.map(function(w,i){return{k:'c',i:i,w:w};}));
return DATA;
}
function cardHTML(item){
var w=item.w;
return '<article class="fx-card"><a href="/creator-'+item.k+'#work-'+item.k+'-'+item.i+'">'
+'<img class="fx-thumb" src="'+esc(w.image)+'" alt="" width="400" height="300" loading="lazy" decoding="async">'
+'<h3 class="fx-title">'+esc(w.title)+'</h3><p class="fx-name">'+esc(NAMES[item.k])+'</p></a>'
+(w.link?'<a class="fx-pr" href="'+esc(w.link)+'" target="_blank" rel="nofollow sponsored noopener">本編はこちら（PR）</a>':'')
+'</article>';
}
function detailHTML(k,idx){
var w=DATA[k].works[idx];
return '<div class="fx-wrap"><div class="fx-detail">'
+'<a class="fx-back" href="/creator-'+k+'">← 作品一覧へ戻る</a>'
+'<h1>'+esc(w.title)+'</h1><p class="fx-name" style="margin:0 0 10px">'+esc(NAMES[k])+'</p>'
+'<img class="fx-detail-img" src="'+esc(w.image)+'" alt="" width="800" height="600">'
+(w.desc?'<p class="fx-desc">'+esc(w.desc)+'</p>':'')
+(w.video?'<video class="fx-video" controls playsinline preload="metadata" poster="'+esc(w.image)+'"><source src="'+esc(w.video)+'" type="video/mp4"></video>':'')
+(w.link?'<a class="fx-pr" href="'+esc(w.link)+'" target="_blank" rel="nofollow sponsored noopener">本編はこちら（PR）</a>':'')
+'<a class="fx-back" href="/creator-'+k+'">← 作品一覧へ戻る</a>'
+'</div></div>';
}
function render(){
collect();
var main=document.querySelector('main')||document.body;
var html='';
if(isTop){
html='<div class="fx-wrap"><h1 class="fx-h">作品一覧</h1><p class="fx-sub">全'+TOP.length+'件</p><div class="fx-grid">'+TOP.map(cardHTML).join('')+'</div><a class="fx-creators-link" href="/creators">クリエイター一覧</a></div>';
}else if(isCreators){
html='<div class="fx-wrap"><h1 class="fx-h">クリエイター一覧（7人）</h1><div class="fx-grid">'+KEYS.map(function(k){var c=DATA[k];return '<article class="fx-card fx-creator-card"><a href="/creator-'+k+'"><img class="fx-avatar" src="'+esc(c.photo)+'" alt="" width="112" height="112" loading="lazy" decoding="async"><h3 class="fx-creator-name">'+esc(c.name)+'</h3><p class="fx-count">'+c.works.length+'本</p></a></article>';}).join('')+'</div></div>';
}else if(pageId){
var m=location.hash.match(new RegExp('^#work-'+pageId+'-(\\d+)$'));
var idx=m?parseInt(m[1],10):-1;
if(idx>=0&&DATA[pageId].works[idx]){html=detailHTML(pageId,idx);}
else{
var c=DATA[pageId];
html='<div class="fx-wrap"><div class="fx-profile"><img class="fx-avatar" src="'+esc(c.photo)+'" alt="" width="112" height="112"><h1 class="fx-h">'+esc(c.name)+'</h1><p class="fx-sub">全'+c.works.length+'作品</p>'+(c.bio?'<p class="fx-bio">'+esc(c.bio)+'</p>':'')+'</div><div class="fx-grid">'+c.works.map(function(w,i){return cardHTML({k:pageId,i:i,w:w});}).join('')+'</div></div>';
}
}
main.innerHTML=html;
var hide=document.getElementById('fx-hide');if(hide)hide.remove();
document.documentElement.classList.add('fx-ready');
rendered=true;
}
function renderOnce(){if(rendered)return;try{render();}catch(e){document.documentElement.classList.add('fx-ready');}}
if(document.readyState==='loading'){
document.addEventListener('DOMContentLoaded',function(){requestAnimationFrame(renderOnce);});
}else{requestAnimationFrame(renderOnce);}
realTimeout(function(){renderOnce();document.documentElement.classList.add('fx-ready');},3000);
})();
