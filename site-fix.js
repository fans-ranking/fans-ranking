(function(){'use strict';
if(window.__fx20261227p)return;window.__fx20261227p=1;
var path=location.pathname;
var cm=path.match(/creator-([a-g])(?:\.html)?\/?$/);
var pageId=cm?cm[1]:null;
var isCreators=/\/creators(?:\.html)?\/?$/.test(path);
var isTop=path==='/'||/\/index(?:\.html)?\/?$/.test(path);
if(!pageId&&!isCreators&&!isTop)return;
var COUNTS={a:12,b:3,c:1,d:1,e:1,f:15,g:8};
var NAMES={a:'アオハルch',b:'宮田富本',c:'朝日屋あさひ☀️☀️',d:'ジョン・ウィッグ',e:'花@個別指導はな先生',f:'Kaito',g:'いぶ'};
var KEYS=['a','b','c','d','e','f','g'];
var realTimeout=window.setTimeout.bind(window),realInterval=window.setInterval.bind(window);
var realClearTimeout=window.clearTimeout.bind(window),realClearInterval=window.clearInterval.bind(window);
var timerIds=[],trackedListeners=[];
window.setInterval=function(){var id=realInterval.apply(window,arguments);timerIds.push(id);return id;};
window.setTimeout=function(){var id=realTimeout.apply(window,arguments);timerIds.push(id);return id;};
var observers=[],RealMO=window.MutationObserver;
if(RealMO){window.MutationObserver=function(cb){var o=new RealMO(cb);observers.push(o);return o;};}
function stopAllTimers(){
timerIds.forEach(function(id){realClearInterval(id);realClearTimeout(id);});timerIds=[];
window.setInterval=function(){return 0;};window.setTimeout=function(){return 0;};
window.clearInterval=function(){};window.clearTimeout=function(){};
observers.forEach(function(o){try{o.disconnect();}catch(e){}});observers=[];
trackedListeners.forEach(function(l){try{l.target.removeEventListener(l.type,l.fn,l.opt);}catch(e){}});trackedListeners=[];
}
function stop(e){e.stopImmediatePropagation();}
window.addEventListener('scroll',stop,true);
window.addEventListener('resize',stop,true);
window.addEventListener('hashchange',function(e){e.stopImmediatePropagation();if(rendered)render();},true);
window.addEventListener('popstate',function(e){e.stopImmediatePropagation();if(rendered)render();},true);
function trackAdd(target){var orig=target.addEventListener.bind(target);target.addEventListener=function(type,fn,opt){if(type==='load'||type==='hashchange'||type==='popstate')trackedListeners.push({target:target,type:type,fn:fn,opt:opt});return orig(type,fn,opt);};}
trackAdd(window);trackAdd(document);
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
+'.fx-thumb{display:block;width:100%!important;height:auto!important;aspect-ratio:4/3!important;object-fit:cover;background:#eee}'
+'.fx-title{font-size:14px;line-height:1.45;margin:8px 8px 4px;text-align:left;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.9em}'
+'.fx-name{font-size:12px;color:#888;margin:0 8px 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+'.fx-pr{display:block;margin:auto 8px 10px;background:#ff4d8d;color:#fff!important;text-align:center;padding:9px 4px;border-radius:6px;font-size:13px;font-weight:700}'
+'.fx-creators-link{display:block;text-align:center;margin:22px auto 0;max-width:420px;background:#fff;border:2px solid #ff4d8d;color:#ff4d8d!important;padding:12px;border-radius:8px;font-weight:700;text-decoration:none}'
+'.fx-creator-card{text-align:center;padding-bottom:14px}'
+'.fx-avatar{display:block;width:112px!important;height:112px!important;border-radius:50%!important;object-fit:cover;margin:18px auto 10px;background:#eee}'
+'.fx-creator-name{font-size:16px;margin:0 8px 6px;line-height:1.4;overflow-wrap:anywhere}'
+'.fx-count{color:#888;font-size:13px;margin:0}'
+'.fx-profile{text-align:center;margin-bottom:18px}.fx-bio{color:#555;font-size:14px;line-height:1.7;white-space:pre-wrap;text-align:left}'
+'.fx-detail{max-width:760px;margin:0 auto}.fx-detail h1{font-size:20px;line-height:1.5}'
+'.fx-detail-img{display:block;width:100%!important;height:auto!important;aspect-ratio:4/3!important;object-fit:cover;background:#eee;border-radius:10px}'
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
function baseName(s){return String(s||'').split('/').pop().split('?')[0];}
function sameTitle(a,b){a=String(a||'').trim();b=String(b||'').trim();if(!a||!b)return false;if(a===b)return true;var s=a.length<b.length?a:b;var l=a.length<b.length?b:a;s=s.replace(/…$/,'');return s.length>=15&&l.indexOf(s)===0&&s.length/l.length>0.85;}
function mergeWork(list,w){if(!w.title||/^(\d+作品|全\d+(件|作品)|URL|noscript|<li>|https?:.*|#.*|\..*|.*\.(mp4|jpg|png)|Kaito.*)$/.test(w.title))return;for(var i=0;i<list.length;i++){var o=list[i];if(o.title===w.title||(w.image&&baseName(o.image)===baseName(w.image))||(w.link&&o.link===w.link)){if(w.title.length>o.title.length)o.title=w.title;if(!o.image)o.image=w.image;if((w.desc||'').length>(o.desc||'').length)o.desc=w.desc;if(!o.video)o.video=w.video;if(!o.link)o.link=w.link;return;}}list.push(w);}
function field(obj,name){
var m=obj.match(new RegExp(name+'\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"'));
if(m){try{return JSON.parse('"'+m[1]+'"');}catch(e){return m[1];}}
m=obj.match(new RegExp(name+"\\s*:\\s*'((?:\\\\.|[^'\\\\])*)'"));
if(m)return m[1].replace(/\\\\'/g,"'");
return '';
}
function extractAt(text,start){var depth=0,inStr=false,quote='',escCh=false;for(var i=start;i<text.length;i++){var c=text[i];if(inStr){if(escCh)escCh=false;else if(c==='\\')escCh=true;else if(c===quote)inStr=false;continue;}if(c==='"'||c==="'"){inStr=true;quote=c;}else if(c==='{')depth++;else if(c==='}'){depth--;if(depth===0)return text.slice(start,i+1);}}return text.slice(start,start+3000);}
var SLUGS={a:'aoharu',b:'miyata',c:'asahiya',d:'john',e:'hana',f:'kaito',g:'ibu'};
function slugKey(hay){var found=null;KEYS.forEach(function(k){if(hay.toLowerCase().indexOf(SLUGS[k])>=0)found=k;});return found;}
function parseScriptWorks(){
var text='';document.querySelectorAll('script').forEach(function(s){text+=s.textContent+'\n';});
var markers=[],m,re=/(?:([a-g])\s*:\s*\{\s*name\s*:|creators\.([a-g])\s*=)/g;
while((m=re.exec(text)))markers.push({idx:m.index,k:m[1]||m[2]});
var out=[],re2=/\{\s*title\s*:/g;
while((m=re2.exec(text))){
var obj=extractAt(text,m.index);
var w=norm({title:field(obj,'title'),image:field(obj,'image')||field(obj,'img'),desc:field(obj,'desc')||field(obj,'description'),video:field(obj,'video')||field(obj,'sampleVideo')||field(obj,'videoUrl'),link:field(obj,'affiliate')||field(obj,'link')||field(obj,'url')});
if(!w.title){
var before=text.slice(Math.max(0,m.index-800),m.index);
var tms=before.match(/T\s*=\s*'((?:\\.|[^'\\])*)'/g);
if(tms){var lastT=tms[tms.length-1];w.title=lastT.replace(/^T\s*=\s*'/,'').replace(/'$/,'');}
}
if(!w.title)continue;
var cur=null;for(var i=0;i<markers.length;i++){if(markers[i].idx<m.index)cur=markers[i].k;else break;}
w._k=slugKey(w.image+' '+w.video+' '+w.link)||cur;out.push(w);
}
var re3=/\{\s*(?:c:'([a-g])'\s*,\s*i:\d+\s*,\s*n:'[^']*'\s*,\s*)?t:/g;
while((m=re3.exec(text))){
var obj2=extractAt(text,m.index);
var w2=norm({title:field(obj2,'t'),desc:field(obj2,'d'),image:field(obj2,'img')||field(obj2,'image'),video:field(obj2,'v')||field(obj2,'video'),link:field(obj2,'u')||field(obj2,'link')});
if(!w2.title)continue;
var cur2=m[1]||slugKey(w2.image+' '+w2.video+' '+w2.link);
if(!cur2){
var ctx=text.slice(Math.max(0,m.index-200),m.index+4000);
var sm=ctx.match(/(aoharu|kaito|ibu|miyata|asahiya|hana|john)-(?:work|sample)/);
if(sm)cur2=slugKey(sm[1]);
}
var nm=obj2.match(/[,{]n\s*:\s*(\d+)/);
if(cur2&&nm&&!w2.image)w2.image=SLUGS[cur2]+'-work'+nm[1]+'.jpg';
if(cur2&&nm&&!w2.video)w2.video=SLUGS[cur2]+(cur2==='a'?'-sample':'-work')+nm[1]+'.mp4';
w2._k=cur2;out.push(w2);
}
document.querySelectorAll('script').forEach(function(s){
var st=s.textContent;
if(st.indexOf('kaito-work')<0||st.indexOf('var W=')<0)return;
var seg=st.slice(st.indexOf('var W='));
var strs=[],i=0;
while(i<seg.length&&strs.length<21){
if(seg[i]==="'"){
var j=i+1,outS='';
while(j<seg.length){if(seg[j]==='\\'){outS+=seg[j+1];j+=2;continue;}if(seg[j]==="'")break;outS+=seg[j];j++;}
strs.push(outS);i=j+1;
}else i++;
}
for(var t=0;t+2<strs.length;t+=3){
var n4=9+(t/3);
out.push({title:strs[t],desc:strs[t+1],link:strs[t+2],image:'kaito-work'+n4+'.jpg',video:'kaito-sample'+n4+'.mp4',_k:'f'});
}
});
return out;
}
var DATA=null,TOP=null,rendered=false;
function hashCode(s){var h=7;for(var i=0;i<s.length;i++)h=((h*31)+s.charCodeAt(i))>>>0;return h;}
function collect(fresh){
if(DATA&&!fresh)return DATA;
var root=null;try{root=window.creators||null;}catch(e){}
if(!root){try{root=(0,eval)('typeof creators!=="undefined"?creators:null');}catch(e){}}
var data={};
KEYS.forEach(function(k){
var c=(root&&root[k])||{};
var works=[];
Object.keys(c).forEach(function(key){if(Array.isArray(c[key]))c[key].forEach(function(w){if(w&&typeof w==='object'&&(w.title||w.name))mergeWork(works,norm(w));});});
data[k]={name:k==='e'?NAMES.e:(c.name||NAMES[k]),photo:c.photo||c.avatar||c.profileImage||c.image||c.icon||'',bio:c.bio||c.description||c.profile||'',works:works};
});
document.querySelectorAll('article,.work-card,.card').forEach(function(el){
var a=el.querySelector('a[href*="#work-"]');var vid=el.querySelector('video');
if(!a&&!vid)return;
var k=pageId;
if(a){var mm=(a.getAttribute('href')||'').match(/#work-([a-g])-/);if(mm)k=mm[1];}
if(!k||!data[k])return;
var h=el.querySelector('h1,h2,h3');var img=el.querySelector('img');var p=el.querySelector('p');
if(h&&/^\d+作品$/.test(h.textContent.trim()))return;
var pr=null;
el.querySelectorAll('a[href^="http"]').forEach(function(x){if(!pr&&/PR|本編/.test(x.textContent||''))pr=x;});
if(h)mergeWork(data[k].works,norm({title:h.textContent.trim(),image:img?(img.getAttribute('src')||''):'' ,desc:p?p.textContent.trim():'',video:vid?(vid.getAttribute('src')||(vid.querySelector('source')?vid.querySelector('source').getAttribute('src'):'')||''):'' ,link:pr?pr.href:''}));
});
var parsed=parseScriptWorks();
KEYS.forEach(function(k){data[k].works.forEach(function(w){parsed.forEach(function(p){if(sameTitle(w.title,p.title)||(p.image&&baseName(w.image)===baseName(p.image))){if(!w.image)w.image=p.image;if((p.desc||'').length>(w.desc||'').length)w.desc=p.desc;if(!w.video)w.video=p.video;if(!w.link)w.link=p.link;}});});});
parsed.forEach(function(p){if(p._k&&data[p._k]&&data[p._k].works.length<COUNTS[p._k]){
var exists=KEYS.some(function(k){return data[k].works.some(function(w){return w.title===p.title||(p.image&&baseName(w.image)===baseName(p.image));});});
if(!exists)mergeWork(data[p._k].works,p);
}});
KEYS.forEach(function(k){data[k].works=data[k].works.slice(0,COUNTS[k]);if(!data[k].photo&&data[k].works[0])data[k].photo=data[k].works[0].image;});
DATA=data;
if(!TOP){
var rest=[];KEYS.forEach(function(k){if(k!=='c')data[k].works.forEach(function(w,i){rest.push({k:k,i:i,w:w});});});
rest.sort(function(x,y){return hashCode(x.k+x.i+x.w.title)-hashCode(y.k+y.i+y.w.title);});
TOP=rest.concat(data.c.works.map(function(w,i){return{k:'c',i:i,w:w};}));
}else{
TOP.forEach(function(item){if(data[item.k].works[item.i])item.w=data[item.k].works[item.i];});
var present={};TOP.forEach(function(item){present[item.k+'-'+item.i]=1;});
var extra=[];KEYS.forEach(function(k){if(k!=='c')data[k].works.forEach(function(w,i){if(!present[k+'-'+i])extra.push({k:k,i:i,w:w});});});
extra.sort(function(x,y){return hashCode(x.k+x.i+x.w.title)-hashCode(y.k+y.i+y.w.title);});
var last=TOP.filter(function(item){return item.k==='c';});
TOP=TOP.filter(function(item){return item.k!=='c';}).concat(extra).concat(last.length?last:data.c.works.map(function(w,i){return{k:'c',i:i,w:w};}));
}
return DATA;
}
function complete(data){return KEYS.every(function(k){return data[k].works.length>=COUNTS[k]&&(!isCreators||data[k].photo);});}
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
if(!DATA)collect();
var main=document.querySelector('main')||document.body;
var html='';
if(isTop){
html='<div class="fx-wrap"><h1 class="fx-h">作品一覧</h1><p class="fx-sub">全'+TOP.length+'件（下に引っ張ると並びが変わります）</p><div class="fx-grid">'+TOP.map(cardHTML).join('')+'</div><a class="fx-creators-link" href="/creators">クリエイター一覧</a></div>';
}else if(isCreators){
html='<div class="fx-wrap"><h1 class="fx-h">クリエイター一覧（7人）</h1><div class="fx-grid">'+KEYS.map(function(k){var c=DATA[k];return '<article class="fx-card fx-creator-card"><a href="/creator-'+k+'"><img class="fx-avatar" src="'+esc(c.photo)+'" alt="" width="112" height="112" loading="lazy" decoding="async"><h3 class="fx-creator-name">'+esc(c.name)+'</h3><p class="fx-count">'+COUNTS[k]+'本</p></a></article>';}).join('')+'</div></div>';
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
function finalRender(){if(rendered)return;stopAllTimers();try{render();}catch(e){document.documentElement.classList.add('fx-ready');}}
function tryRender(start){
if(rendered)return;
var data;try{data=collect(true);}catch(e){data=null;}
if((data&&complete(data))||Date.now()-start>2500){finalRender();return;}
realTimeout(function(){tryRender(start);},100);
}
var touchY=null,pulled=false;
document.addEventListener('touchstart',function(e){touchY=e.touches[0].clientY;pulled=false;},{passive:true});
document.addEventListener('touchmove',function(e){
if(!isTop||!rendered||touchY===null)return;
var dy=e.touches[0].clientY-touchY;
if(window.scrollY<=0&&dy>10){e.preventDefault();if(dy>70)pulled=true;}
},{passive:false});
document.addEventListener('touchend',function(){
if(isTop&&rendered&&pulled&&TOP){
var rest=TOP.filter(function(item){return item.k!=='c';});
var last=TOP.filter(function(item){return item.k==='c';});
for(var i=rest.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=rest[i];rest[i]=rest[j];rest[j]=tmp;}
TOP=rest.concat(last);render();window.scrollTo(0,0);
}
touchY=null;pulled=false;
},{passive:true});
if(document.readyState==='loading'){
document.addEventListener('DOMContentLoaded',function(){requestAnimationFrame(function(){tryRender(Date.now());});});
}else{requestAnimationFrame(function(){tryRender(Date.now());});}
realTimeout(function(){finalRender();document.documentElement.classList.add('fx-ready');},4500);
})();
;(function(){if(!/\/creators/.test(location.pathname))return;var done=false,t0=Date.now();function tick(){var cards=document.querySelectorAll('.fx-creator-card');if(cards.length&&!done){done=true;cards.forEach(function(card,i){var im0=card.querySelector('img.fx-avatar');if(im0&&im0.getAttribute('src'))return;var k='abcdefg'[i];fetch('/creator-'+k).then(function(r){return r.text();}).then(function(t){var m=t.match(/photo\s*:\s*'([^']+)'/)||t.match(/photo\s*:\s*"([^"]+)"/);if(!m)return;var el=card.querySelector('.fx-avatar');if(!el)return;var im=document.createElement('img');im.className='fx-avatar';im.src=m[1];im.alt='';el.replaceWith(im);}).catch(function(){});});}if(Date.now()-t0<8000)requestAnimationFrame(tick);}requestAnimationFrame(tick);})();
;(function(){var t0=Date.now(),doneC=false,doneT=false;function tick(){if(/\/creators/.test(location.pathname)&&!doneC){var cards=document.querySelectorAll('.fx-creator-card');if(cards.length){doneC=true;cards.forEach(function(card,i){var im=card.querySelector('img.fx-avatar');if(im&&im.getAttribute('src'))return;var x=new XMLHttpRequest();x.open('GET','/creator-'+'abcdefg'[i]+'.html');x.onload=function(){var m=x.responseText.match(new RegExp("id\s*:\s*['\"]"+'abcdefg'[i]+"['\"][^}]*?photo\s*:\s*['\"](https?:[^'\"]+)['\"]"));if(m&&im)im.src=m[1];};x.send();});}}if((location.pathname==='/'||/index/.test(location.pathname))&&!doneT){var cs=document.querySelectorAll('.fx-card');if(cs.length===40){doneT=true;var src=null,last=null;cs.forEach(function(c){var t=(c.querySelector('h3')||{}).textContent||'';if(t.indexOf('ノーブラ')>=0)src=c;last=cs[cs.length-1];});if(src&&last){last.parentNode.insertBefore(src.cloneNode(true),last);document.querySelectorAll('p,div,h2').forEach(function(el){if(el.children.length===0&&el.textContent.indexOf('全40件')===0)el.textContent=el.textContent.replace('全40件','全41件');});}}}if(Date.now()-t0<8000)requestAnimationFrame(tick);}requestAnimationFrame(tick);})();
