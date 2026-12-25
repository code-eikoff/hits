(function(){
"use strict";
var MAXP=10;
// Regeln, Modi und Einstellungen stehen in regeln.js
// Themen: [Überschrift, Gruppe, [Schlüssel, Name, Merkmal in songs.js]]. Innerhalb einer Gruppe gilt „oder“, zwischen den Gruppen „und“:
// 80er + 90er + Rock = Rock aus den 80ern oder 90ern. Jahrzehnte haben statt eines Merkmals ihr Anfangsjahr.
var THEMES=[
 ["Jahrzehnt",0,[["60","60er",1960],["70","70er",1970],["80","80er",1980],["90","90er",1990],["00","2000er",2000],["10","2010er",2010],["20","2020er",2020]]],
 ["Sprache",1,[["de","Deutsch","d"],["int","International","-"]]],
 ["Musikrichtung",2,[["rock","Rock","r"],["metal","Metal","m"],["punk","Punk","k"],["indie","Indie","i"],["hip","Hip-Hop & Rap","h"],["dance","Dance & Techno","e"],["disco","Disco & Funk","c"],["soul","Soul & R&B","u"],["reg","Reggae & Ska","y"],["cntry","Country & Folk","t"],["party","Party & Schlager","p"],["ndw","NDW","g"],["kpop","K-Pop","K"]]],
 ["Besonderes",2,[["sing","Mitsing-Hits","q"],["love","Balladen","v"],["one","One-Hit-Wonder","o"],["band","Boy- & Girlgroups","b"],["esc","Eurovision","a"],["film","Film & Serie","f"],["kids","Kinder & Disney","z"],["sun","Sommer & Latin","s"],["at","Österreich & Schweiz","j"],["fun","Lustig & Kult","l"],["xmas","Weihnachten","w"],["x","Ü18","x"]]]
];
var THEME={};THEMES.forEach(function(g){g[2].forEach(function(t){THEME[t[0]]={n:t[1],f:t[2],g:g[1]}})});
// Musikvideo zur Auflösung: erst video.php (1 Suche je Song, 30 Tage gemerkt), sonst suche.php vom Klickschätzer
var VIDEO=window.OW_VIDEO||["https://aufecht.de/klick/video.php","https://aufecht.de/klick/suche.php"];
var BROKERS=window.OW_BROKERS||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"]; // 1. Zeichen des Codes: A oder B
var COLS=["#ff8a1f","#ffd23f","#ff8fb0","#8fe3c6","#9cc8ff","#d3b5ff","#ff7a6b","#c6e36a"];
var DEC={196:"#ff8a1f",197:"#ffd23f",198:"#ff8fb0",199:"#8fe3c6",200:"#9cc8ff",201:"#d3b5ff",202:"#ffffff"};

function $(i){return document.getElementById(i)}
function show(i,v){$(i).hidden=!v}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function rnd(n){return Math.floor(Math.random()*n)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),x=a[i];a[i]=a[j];a[j]=x}return a}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function norm(s){
 s=String(s);if(s.normalize)s=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 s=s.toLowerCase().replace(/ß/g,"ss").replace(/æ/g,"ae").replace(/ø/g,"o").replace(/&/g,"and");
 var c=s.replace(/[(\[][^)\]]*[)\]]/g,"").replace(/ - .*$/,"").replace(/[^a-z0-9]/g,"");
 return c||s.replace(/[^a-z0-9]/g,"");
}
function first(a){return a.split(/ & | feat|, /)[0]}
function card(i){var s=SONGS[i],c=el("div","card");c.style.background=DEC[Math.floor(s.y/10)]||"#fff";c.appendChild(el("b","",s.y));c.appendChild(el("span","",s.t));c.appendChild(el("span","",s.a));return c}
function fill(box,kids){box.textContent="";kids.forEach(function(k){box.appendChild(k)})}
// Gesicht: Foto oder Anfangsbuchstabe auf Farbe
function okPic(s){return typeof s==="string"&&s.length<20000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(s)}
function face(p){
 var f=el("span","face");f.style.background=COLS[p.col]||COLS[0];
 if(okPic(p.pic)){var i=el("img");i.alt="";i.src=p.pic;f.appendChild(i)}else f.textContent=(p.name||"?").charAt(0).toUpperCase();
 return f;
}
function badge(i){var f=el("span","face",TEAMS[i][0].charAt(5));f.style.background=TEAMS[i][1];return f}
function tface(p){var f=face(p);if(S.team)f.style.background=TEAMS[p.team][1];return f} // im Team-Spiel in Teamfarbe
function icon(u){return u.tm>=0?badge(u.tm):face(u)}
function dec(n){return String(n).replace(".",",")}
function hits(n,o){return o.team&&o.tsc==="avg"&&maxHits(o)===1?Math.round(n*100)+" %":dec(n)+"/"+maxHits(o)} // Treffer als Text
function pk(n){return dec(n)+(n===1?" Punkt":" Punkte")}
function hash(s){var a=2166136261,b=5381;for(var i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619)>>>0;b=(Math.imul(b,33)^s.charCodeAt(i))>>>0}return a.toString(36)+b.toString(36)}
var drawn=""; // zuletzt gezeichneter Stand, damit nur bei Änderungen neu gezeichnet wird
var SCREENS=["start","lobby","guess","reveal","end","phone","profile","settings","themes","modes"];
function screen(n){SCREENS.forEach(function(s){show(s,s===n)});drawn="";fit()}
function has(s,f){return s.f.indexOf(f)>=0}
function cleanMix(m){return String(m||"").split(",").filter(function(k,i,l){return l.indexOf(k)===i&&THEME.hasOwnProperty(k)}).join(",")||"all"}
function groups(m){var g=[[],[],[]];m.split(",").forEach(function(k){if(THEME.hasOwnProperty(k))g[THEME[k].g].push(k)});return g}
function fits(s,k){var f=THEME[k].f;return typeof f==="number"?s.y>=f&&s.y<f+10:f==="-"?!has(s,"d"):has(s,f)}
// Weihnachten und reines Ü18 kommen nur vor, wenn sie ausdrücklich gewählt sind
var lists={};
function songsFor(m){
 if(lists[m])return lists[m];
 var g=groups(m).filter(function(l){return l.length}),keys=m.split(","),w=keys.indexOf("xmas")>=0,x=keys.indexOf("x")>=0,out=[];
 SONGS.forEach(function(s,i){
  if((!w&&has(s,"w"))||(!x&&has(s,"x")&&!has(s,"n")))return;
  for(var j=0;j<g.length;j++){for(var k=0,ok=false;k<g[j].length&&!ok;k++)ok=fits(s,g[j][k]);if(!ok)return}
  out.push(i);
 });
 return lists[m]=out;
}
function mixName(m){return groups(m).filter(function(l){return l.length}).map(function(l){return l.map(function(k){return THEME[k].n}).join(", ")}).join(" + ")||"Alles gemischt"}
function songNo(n){return String(n).replace(/(\d)(?=\d{3}$)/,"$1.")+(n===1?" Song":" Songs")}

// ---------- Alles passt auf den Bildschirm ----------
// Größte Schrift suchen, bei der die sichtbare Ansicht ohne Scrollen hineinpasst
var fitH=0,fitS=0;
function fit(){
 var root=document.documentElement,W=window.innerWidth,H=window.innerHeight,s=SCREENS.filter(function(n){return!$(n).hidden})[0];
 if(!s||!W||!H)return;
 var a=document.activeElement;if((s==="phone"||s==="profile")&&a&&a.type==="text")return; // Tastatur offen
 var tall=W<H*1.05,mob=isPhone||s==="profile",min=mob?12.5:6,size=mob?Math.max(16,Math.min(19,W/22)):tall?Math.min(W/24,H/42):H<600?Math.min(W/64,H/33):Math.min(W/80,H/45); // kleine Bildschirme: größer anfangen
 if(root.classList.contains("tall")!==tall)root.className=tall?"tall":"";
 if(fitH!==H){fitH=H;root.style.setProperty("--h",H+"px")}
 for(var i=0;i<14;i++){
  if(fitS!==size){fitS=size;root.style.fontSize=size+"px"}
  if(size<=min||(isPhone&&(s==="settings"||s==="themes"||s==="modes")))break; // Einstellungen und Themen am Handy dürfen scrollen
  var h=$(s).offsetHeight,w=root.scrollWidth;
  if(h<=H+1&&w<=W+1)break;
  size=Math.max(min,size*Math.min(.98,Math.sqrt(Math.min(H/h,W/w)))); // gleich in die Nähe springen
 }
}
window.addEventListener("resize",fit);window.addEventListener("orientationchange",function(){setTimeout(fit,300)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);

// ---------- Vollbild ----------
var RE=document.documentElement,reqFS=RE.requestFullscreen||RE.webkitRequestFullscreen;
function isFS(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}
function full(on){
 if(!reqFS||on===isFS())return;
 try{var p=on?reqFS.call(RE,{navigationUI:"hide"}):(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(p&&p.catch)p.catch(function(){})}catch(e){}
}
function fsLabel(){
 var on=isFS(),b=$("fs"),t=on?"Vollbild beenden":"Vollbild";b.title=t;b.setAttribute("aria-label",t);
 b.querySelector("path").setAttribute("d",on?"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5":"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5");
 setTimeout(fit,60);setTimeout(fit,400);
}
if(reqFS&&(document.fullscreenEnabled||document.webkitFullscreenEnabled))show("fs",true);
$("fs").onclick=function(){full(!isFS())};
document.addEventListener("fullscreenchange",fsLabel);document.addEventListener("webkitfullscreenchange",fsLabel);
var lockW=null;
function awake(){if(navigator.wakeLock&&!document.hidden&&(!lockW||lockW.released))navigator.wakeLock.request("screen").then(function(l){lockW=l}).catch(function(){})}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&(tv||isPhone))awake()});

// ---------- Hörprobe von Apple (iTunes Search API, ohne Schlüssel) ----------
var jn=0;
function jsonp(u){return new Promise(function(ok,no){
 var n="owcb"+(++jn),s=document.createElement("script"),t=setTimeout(function(){done();no(new Error("late"))},10000);
 function done(){clearTimeout(t);window[n]=function(){};if(s.parentNode)s.parentNode.removeChild(s)}
 window[n]=function(j){done();ok(j)};s.onerror=function(){done();no(new Error("net"))};
 s.src=u+"&callback="+n;document.head.appendChild(s);
})}
function preview(i){
 var s=SONGS[i],na=norm(first(s.a)),nt=norm(s.t);
 return jsonp("https://itunes.apple.com/search?country=DE&media=music&entity=song&limit=15&term="+encodeURIComponent(first(s.a).replace(/^\*/,"")+" "+s.t.replace(/[()?!]/g,""))).then(function(j){
  var best=null,bs=-1;
  (j.results||[]).forEach(function(r){
   var a=norm(r.artistName||""),t=norm(r.trackName||""),raw=(r.trackName+" "+r.collectionName+" "+r.artistName).toLowerCase();
   if(!r.previewUrl||!(a.indexOf(na)>=0||(a.length>3&&na.indexOf(a)>=0))||t.indexOf(nt)<0)return;
   if(/karaoke|tribute|originally|made famous|instrumental|lullaby|8-bit/.test(raw))return;
   var p=t===nt?10:t.indexOf(nt)===0?6:2;
   if(a===na)p+=3;
   if(/live|unplugged/.test(raw)&&!/live/.test(s.t.toLowerCase()))p-=5;
   if(/remix|acoustic|demo|sped up|slowed|re-?recorded|new version|mix\)/.test(raw))p-=5;
   if(p>bs){bs=p;best=r}
  });
  if(!best)return null;
  return{i:i,url:best.previewUrl,art:(best.artworkUrl100||"").replace("100x100","400x400"),link:best.trackViewUrl||""};
 });
}
// Musikvideo suchen
var deadUrls={};
function findVideo(i){
 var s=SONGS[i],nt=norm(s.t),na=norm(first(s.a));
 function ask(k){
  if(k>=VIDEO.length)return Promise.resolve(null);
  if(deadUrls[k])return ask(k+1);
  return fetch(VIDEO[k]+"?q="+encodeURIComponent(first(s.a).replace(/^\*/,"")+" "+s.t)).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
   var l=(j.v||[]).filter(function(v){var t=norm(v.t.replace(/[()\[\]]/g," ").replace(/ - /g," ")),c=norm(v.c||"");return t.indexOf(nt)>=0&&(t.indexOf(na)>=0||c.indexOf(na)>=0)&&!/karaoke|cover|reaction|tutorial|instrumental|remix|1 hour|10 hours/i.test(v.t)});
   l.sort(function(a,b){return b.n-a.n});
   return l.length?l[0].id:null;
  },function(){deadUrls[k]=1;return ask(k+1)});
 }
 return ask(0);
}

// ---------- Fernseher: Spielstand ----------
var tv=false,link=null,code="",phase="start",P=[],mix="all",round=0,used=store("ow_used")||[],cur=null,opts=null,endsAt=0,left=0,timer=0,gen=0,coming=null,video=null,yt=null,ytReady=null,audio=new Audio(),spare=new Audio(),fails=0,paused=0,isPhone=false,game="",box=null,S=cleanSet(store("ow_set"));
[audio,spare].forEach(function(a){a.preload="auto"});
var ABC="CDEFHJKLMNPRTUVWXY3479";
function here(p){return Date.now()-p.seen<S.gone*1000}
function chef(){var h=P.filter(here);return h.length?h[0].id:""}
function pool(){return songsFor(mix)}
function tok(){return phase+":"+round}
function ready(p){return p.rdy===tok()}
function away(f){return P.filter(function(p){return here(p)&&!f(p)})}
function allReady(){return P.some(here)&&!away(ready).length}
function und(l){var n=l.map(function(p){return p.name}),z=n.pop();return n.length?n.join(", ")+" und "+z:z}
function names(l){return l.map(function(p){return p.name}).join(", ")}
function half(){return Math.floor(P.filter(here).length/2)+1}
function need(){return S.skip==="tv"?0:S.skip==="all"?P.filter(here).length:half()} // nötige Stimmen zum Überspringen
function enough(){return allReady()||(S.go==="half"&&P.filter(function(p){return here(p)&&ready(p)}).length>=half())} // genug bereit für den nächsten Song
function votes(){return P.filter(function(p){return here(p)&&p.skip===round}).length}
var syncT=0;
function sync(){if(!syncT)syncT=setTimeout(function(){syncT=0;send()},60)} // Änderungen bündeln
function send(){
 if(!link||!box)return;
 var o={p:phase,r:round,q:game,f:S,d:played,x:reached()?1:0,c:chef(),m:mix,pl:P.map(function(p){return[p.id,p.name,p.cards,p.ans?1:0,here(p)?1:0,p.res||0,ready(p)?1:0,p.ph||"",p.pts,inZ(S)?p.line:[],p.team]})};if(S.team)o.tm=TM.slice(0,S.team).map(function(t){return[t.pts,t.cards,phase==="reveal"&&t.res?[t.res.p,t.res.n]:0]});
 if(phase==="guess"){o.o=opts;if(S.sec)o.e=Math.max(0,Math.round((paused||endsAt-Date.now())/1000));o.k=P.filter(function(p){return p.skip===round}).map(function(p){return p.id});o.n=need();if(paused)o.z=1}
 if(phase==="reveal"){o.n=half();o.o=opts;o.s=cur.i;o.w=winners.map(function(p){return p.id});o.u=/^https:\/\//.test(cur.link)?cur.link:""}
 link.send(box.t+"alle",o);
}
var played=0,winners=[]; // gespielte Songs in diesem Spiel, Beste der letzten Auflösung
// Gewertet werden entweder die Spieler selbst oder ihre Teams (TM). Beide haben name, cards, pts und res
var TM=TEAMS.map(function(t,i){return{id:"t"+i,tm:i,name:t[0],cards:[],pts:0,res:0,at:0}});
function members(i){return P.filter(function(p){return p.team===i})}
function units(){return S.team?TM.slice(0,S.team).filter(function(t){return members(t.tm).length||t.cards.length||t.pts}):P}
function teamsOk(){return!S.team||TM.filter(function(t){return members(t.tm).some(here)}).length>1}
function canStart(){return allReady()&&teamsOk()}
// Wer noch kein Team hat, kommt in das kleinste
function seat(){
 if(S.team)P.forEach(function(p){if(p.team>=0&&p.team<S.team)return;var n=TM.slice(0,S.team).map(function(t){return members(t.tm).length});p.team=n.indexOf(Math.min.apply(null,n))});
}
function shake(){if(phase!=="lobby"||!S.team)return;var k=rnd(S.team);shuffle(P).forEach(function(p,i){p.team=(i+k)%S.team});draw();sync()}
function val(p){return S.win==="none"?p.pts:p.cards.length} // was am Ende zählt
function ranked(){return units().slice().sort(function(a,b){return val(b)-val(a)||b.pts-a.pts})}
function reached(){
 var g=S.goal,n=Number(String(g).replace(/\D/g,""));
 return typeof g==="number"?units().some(function(p){return p.cards.length>=g}):g.charAt(0)==="n"?played>=n:units().some(function(p){return p.pts>=n});
}
function taken(i){return P.some(function(p){return holds(p,i)})||TM.some(function(t){return t.cards.indexOf(i)>=0})}
function holds(p,i){return p.cards.indexOf(i)>=0||p.line.indexOf(i)>=0}
// Zeitstrahl: jeder beginnt mit einem Song auf der Hand, der nicht als Karte zählt
function deal(){
 if(!inZ(S))return;
 P.forEach(function(p){
  if(p.line.length)return;
  var l=pool().filter(function(i){return used.indexOf(i)<0&&!(cur&&cur.i===i)&&!taken(i)});if(!l.length)l=pool();
  p.line=[l[rnd(l.length)]];
 });
}
function save(){store("ow_game",{at:Date.now(),mix:mix,q:game,d:played,t:TM.map(function(t){return{cards:t.cards,pts:t.pts}}),p:P.map(function(p){return{id:p.id,name:p.name,col:p.col,pic:p.pic,ph:p.ph,cards:p.cards,pts:p.pts,line:p.line,team:p.team}})})}
function chips(to,cls,click){
 function chip(p){
  var c=el(click?"button":"div","chip"+(here(p)?"":" off")+(cls?cls(p):"")),f=tface(p);if(S.team)f.style.boxShadow="0 0 0 .2rem "+TEAMS[p.team][1];c.appendChild(f);c.appendChild(document.createTextNode(p.name));
  c.appendChild(el("small","",!here(p)?"weg":click?(ready(p)?"bereit":"noch nicht bereit"):S.team?"":val(p)));
  if(click){c.type="button";c.setAttribute("data-p",p.id);c.title=p.name+" entfernen";c.onclick=function(){click(p)}}return c;
 }
 if(!S.team||!click){fill(to,P.map(chip));return}
 fill(to,TM.slice(0,S.team).map(function(t){var g=el("div","tgroup"),m=members(t.tm);g.style.borderColor=TEAMS[t.tm][1];g.appendChild(el("b","",t.name+(played?", "+val(t)+(S.win==="none"?" Punkte":val(t)===1?" Karte":" Karten"):"")));if(m.length)m.forEach(function(p){g.appendChild(chip(p))});else g.appendChild(el("span","soft","noch leer"));return g}));
}
function kick(p){over(p.name+" aus der Runde nehmen?","Behalten",function(){show("over",false);$("go").focus()},"Entfernen",function(){show("over",false);P=P.filter(function(x){return x!==p});p.gone=1;out[p.id]=Date.now();draw();sync();$("go").focus()})}
var out={};
var mixT=0;
function setMix(m){
 m=cleanMix(m);if(!songsFor(m).length)return;
 if(m!==mix){mix=m;coming=null;clearTimeout(mixT);mixT=setTimeout(function(){if(phase==="lobby")prepare().catch(function(){})},1200)}drawView();draw();sync();
}
function draw(){
 if(!tv)return;
 if(phase==="lobby")P=P.filter(function(p){return here(p)||p.cards.length||p.pts||Date.now()-p.seen<240000});
 var now=JSON.stringify([phase,round,mix,!!box,S,P.map(function(p){return[p.id,p.name,p.col,p.ph,p.cards.length,p.pts,here(p),ready(p),!!p.ans,p.skip,p.team]}),TM.map(val)]);
 if(now===drawn)return;drawn=now;
 if(phase==="lobby"){
  var fp=document.activeElement&&document.activeElement.getAttribute("data-p");
  chips($("who"),function(p){return ready(p)&&here(p)?" ready":""},kick);if(fp&&$("who").querySelector("[data-p='"+fp+"']"))$("who").querySelector("[data-p='"+fp+"']").focus();
  $("mixn").textContent=mixName(mix);$("cnt").textContent=songNo(pool().length);
  var n=P.filter(here).length,had=played>0||P.some(function(p){return p.cards.length||p.pts});
  $("hint").textContent=!box?"Verbindung wird aufgebaut …":!P.length?"Noch niemand da.":!n?"Alle Handys sind gerade weg.":!allReady()?"Es fehlt noch: "+names(away(ready)):!teamsOk()?"Mindestens zwei Teams brauchen Spieler. Das Team wählt jeder am Handy.":"Alle bereit! Starten kann der Fernseher oder "+P.filter(here)[0].name+" am Handy.";
  var dis=!canStart();show("shake",!!S.team&&P.length>1);$("go").disabled=dis;if(!dis&&document.activeElement===document.body)$("go").focus();$("go").textContent=had?"Weiterspielen":"Spiel starten";show("reset",had);$("rules").textContent=rules(S)+".";var x=explain(S);$("moden").textContent=modeLine(S);$("modet").textContent=x.how;fit();
 }
 if(phase==="guess"){chips($("done"),function(p){return p.ans?" done":""});var v=votes();$("skip").textContent="Überspringen"+(v?" ("+v+" von "+need()+")":"");fit()}
 if(phase==="reveal"){
  Array.prototype.forEach.call($("rank").children,function(d){var p=P.filter(function(x){return x.id===d.getAttribute("data-p")})[0];d.classList.toggle("ready",!!p&&ready(p))});
  $("rwait").textContent=!P.some(here)?"":enough()?"Es geht weiter …":(S.go==="half"?"Weiter, sobald "+half()+" bereit sind. ":S.go==="all"?"":"Weiter spätestens nach "+S.go+" s. ")+"Es fehlt noch: "+names(away(ready));
 }
}
function host(){
 if(isLocal)return;
 if(!subtle){$("msg").textContent="Dieser Browser ist zu alt für die sichere Verbindung. Bitte einen aktuelleren verwenden.";return}
 tv=true;phase="lobby";
 var g=store("ow_game");
 if(!P.length&&g&&Date.now()-g.at<108e5&&g.q&&(g.d||g.p.some(function(p){return p.cards.length||p.pts}))){mix=cleanMix(g.mix);game=g.q;played=g.d||0;(g.t||[]).forEach(function(t,i){if(TM[i]){TM[i].cards=t.cards||[];TM[i].pts=t.pts||0}});P=g.p.map(function(p){p.seen=Date.now()-S.gone*1000-1;p.ans=null;p.res=0;p.pts=p.pts||0;p.line=p.line||[];return p})}
 else if(!P.length)store("ow_game",{at:0,p:[]}); // alte Fotos nicht liegen lassen
 if(!game)game=Math.random().toString(36).slice(2,8);
 full(true);awake();
 // Ton durch diesen Tastendruck freischalten
 // Kurzer stiller Ton ohne Schleife: ein leerer Ton in Dauerschleife würde den Fernseher auslasten
 [audio,spare].forEach(function(a){a.loop=false;a.src=SILENCE;var p=a.play();if(p&&p.catch)p.catch(function(){})});
 screen("lobby");draw();$("go").focus();if(!link)tvLink(code?"AB".indexOf(code.charAt(0)):0);prepare();
}
function toStart(m){gen++;stopAll();tv=false;phase="start";if(link)link.close();link=null;show("over",false);screen("start");$("msg").textContent=m||"";$("host").focus()}
function tvLink(n){
 if(!tv)return;
 var s=store("ow_code3");
 if(!s||!/^[A-Z0-9]{8}$/.test(s.c)||Date.now()-s.at>864e5){ // jeden Tag ein neuer Code
  var r=crypto.getRandomValues(new Uint32Array(8)),id="";for(var i=0;i<8;i++)id+=ABC.charAt(r[i]%ABC.length);s={c:id,at:Date.now()};store("ow_code3",s);
 }
 var c=code||"AB".charAt(n)+s.c;
 vault(c).then(function(v){
  if(!tv)return;
  link=connect(BROKERS[n],v.k,v.t+"tv",function(){box=v;if(code!==c){code=c;$("code").textContent=spaced(c);drawQR()}draw();sync()},onPhone,function(was){
   setTimeout(function(){tvLink(code||was?n:(n+1)%BROKERS.length)},1500);
  });
 });
}
function drawQR(){
 var url=location.origin+location.pathname+"?c="+code;
 function go(){var q=window.qrcode(0,"M");q.addData(url);q.make();$("qr").innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}
 if(window.qrcode){go();return}
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js";s.crossOrigin="anonymous";
 s.integrity="sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k";s.onload=go;document.head.appendChild(s);
}
function allIn(r){if(!paused&&P.some(here)&&!away(function(p){return p.ans}).length)setTimeout(function(){if(phase==="guess"&&r===round&&!paused&&!away(function(p){return p.ans}).length)reveal()},250)}
// Weiter geht es erst, wenn alle verbundenen Handys bereit sind
function goOn(){
 if(phase==="end"&&allReady())return again();
 if(phase!=="reveal"||!enough())return;
 var r=round;setTimeout(function(){if(phase==="reveal"&&round===r&&enough())nextRound()},250);
}
// Einstellung „Nach 15 s“: von selbst weiter, aber nicht während ein Menü offen ist oder niemand da ist
function autoNext(r,at){setTimeout(function(){if(phase!=="reveal"||round!==r)return;if(Date.now()<at||!$("over").hidden||!P.some(here))return autoNext(r,at);nextRound()},400)}
function onPhone(m){
 if(typeof m.i!=="string"||m.i.length<8||m.i.length>40)return;
 // Die Kennung bleibt geheim, die anderen Handys sehen nur ihren Fingerabdruck
 var id=hash(m.i),p=P.filter(function(x){return x.id===id})[0],was=p&&here(p);
 if(m.c==="join"){
  var n=String(m.n||"").replace(/\s+/g," ").trim().slice(0,12)||"Gast";
  if(!p){if(P.length>=MAXP||(out[id]&&!m.x))return sync();delete out[id];p={id:id,name:n,col:0,pic:"",ph:"",cards:[],pts:0,line:[],seen:0,ans:null,res:0,rdy:"",skip:-1};P.push(p);seat();if(phase!=="lobby")deal()}
  p.name=n;p.col=COLS[m.l|0]?m.l|0:0;if(!m.h){p.pic="";p.ph=""}
 }
 if(!p)return sync();
 p.seen=Date.now();
 if(m.c==="pic"&&okPic(m.f)){p.pic=m.f;p.ph=hash(m.f)}
 if(m.c==="bye"){P=P.filter(function(x){return x!==p})}
 if(m.c==="a"&&phase==="guess"&&m.r===round&&!p.ans&&m.t>=0&&m.t<opts.t.length&&m.a>=0&&m.a<opts.a.length&&(inZ(S)?m.y>=0&&m.y<=p.line.length:m.y>1900&&m.y<2100)){p.ans={t:m.t|0,a:m.a|0,y:m.y|0,at:Date.now()};allIn(round)}
 if(m.c==="u"&&S.edit&&phase==="guess"&&m.r===round)p.ans=null;
 if(m.c==="rdy"&&m.k===tok()&&(phase==="lobby"||phase==="reveal"||phase==="end")){p.rdy=m.v?tok():"";if(m.v)goOn()}
 if(m.c==="team"&&phase==="lobby"&&m.v>=0&&m.v<S.team)p.team=m.v|0;
 if(m.c==="skip"&&S.skip!=="tv"&&phase==="guess"&&m.r===round&&!paused){p.skip=m.v?round:-1;if(votes()>=need())return nextRound(true)}
 if(phase==="lobby"&&chef()===id){
  if(m.c==="mixteam")return shake();
  if(m.c==="go"&&canStart())return nextRound();
  if(m.c==="mix")return setMix(m.m);
  if(m.c==="set")return change(m.k,m.v);
 }
 if(m.c==="hi"&&was)return; // nur ein Lebenszeichen, der Fernseher meldet sich ohnehin alle 5 Sekunden
 draw();sync();
}
var SILENCE=(function(){var n=800,s="RIFF",le=function(v,b){for(var o="",i=0;i<b;i++)o+=String.fromCharCode(v>>(8*i)&255);return o};
 s+=le(36+n,4)+"WAVEfmt "+le(16,4)+le(1,2)+le(1,2)+le(8000,4)+le(8000,4)+le(1,2)+le(8,2)+"data"+le(n,4);for(var i=0;i<n;i++)s+="\x80";return"data:audio/wav;base64,"+btoa(s)})();
// ---------- Fernseher: Ablauf ----------
// Nächsten Song mit Hörprobe holen. Fehlt eine, wird der nächste versucht.
function prepare(){
 if(coming)return coming;
 var tries=0,net=0,mine;
 function one(){
  var all=pool(),u={};used.forEach(function(i){u[i]=1});
  var free=all.filter(function(i){return!u[i]&&!taken(i)});
  if(free.length<3){ // Auswahl durchgespielt: wieder von vorn, aber ohne die schon verteilten Karten
   used=used.filter(function(i){return all.indexOf(i)<0});free=all.filter(function(i){return!taken(i)});if(!free.length)free=all}
  var i=free[rnd(free.length)];used.push(i);store("ow_used",used);
  return preview(i).then(function(t){if(t)return t;if(++tries>8)throw new Error("none");return one()},function(){
   used.pop();if(++net>2)throw new Error("net");return new Promise(function(ok){setTimeout(ok,1500)}).then(one)});
 }
 mine=one().then(function(t){
  if(coming===mine&&spare.src!==t.url){spare.loop=true;spare.src=t.url;spare.load()} // Ton und Cover vorladen
  if(t.art){t.img=new Image();t.img.src=t.art}
  return t;
 });
 coming=mine;mine.catch(function(){if(coming===mine)coming=null});
 return mine;
}
var sung=null; // wer singt welchen Titel, wegen gleichnamiger Songs und Coverversionen
function sings(a,t){
 if(!sung){sung={};SONGS.forEach(function(s){sung[norm(first(s.a))+"|"+norm(s.t)]=1})}
 return sung[norm(first(a))+"|"+norm(t)]===1;
}
function choices(i){
 var s=SONGS[i];
 var adult=has(s,"x")&&!has(s,"n"),mine=function(f){return has(s,f)},kind=["x","w","r","h","e","p","f","l","v","s","u"].filter(mine),fine=["K","g","a","j","z","y","t","m","k","c","u","b","i"].filter(mine).slice(0,1);
 // Falsche Antworten aus gleicher Sprache, möglichst gleichem Stil (erst eng, dann grob) und ähnlicher Zeit
 function near(ok,key){
  var out=[],seen={};seen[norm(s[key])]=1;
  [[2,10],[1,10],[1,20],[0,10],[0,99],[0,99,1]].forEach(function(step){var need=step[0]===2&&fine.length?fine:kind;if(out.length<S.opt-1)shuffle(SONGS).forEach(function(x){
   if(out.length>=S.opt-1||(!step[2]&&has(x,"d")!==has(s,"d"))||Math.abs(x.y-s.y)>step[1])return;
   if((has(x,"x")&&!has(x,"n")&&!adult)||(!step[2]&&has(x,"w")!==has(s,"w")))return;
   if(step[0]&&need.length&&!need.some(function(f){return has(x,f)}))return;
   if(seen[norm(x[key])]||!ok(x))return;
   seen[norm(x[key])]=1;out.push(x[key]);
  })});
  return out;
 }
 // Falsche Titel und falsche Interpreten stammen von verschiedenen Songs, sonst ließe sich kombinieren
 var wrongA=near(function(x){return norm(first(x.a))!==norm(first(s.a))&&!sings(x.a,s.t)},"a");
 var wrongT=near(function(x){return!sings(s.a,x.t)&&!wrongA.some(function(a){return sings(a,x.t)})},"t");
 return{t:shuffle(wrongT.concat(s.t)),a:shuffle(wrongA.concat(s.a))};
}
function stopAll(){clearInterval(timer);audio.pause();if(yt){try{yt.destroy()}catch(e){}yt=null}$("pic").textContent=""}
function over(t,a,af,b,bf){$("otext").textContent=t;[["oa",a,af],["ob",b,bf]].forEach(function(x){show(x[0],!!x[1]);$(x[0]).textContent=x[1]||"";$(x[0]).onclick=x[2]||null});show("over",true);if(a)$("oa").focus()}
function nextRound(skipped){
 if(!skipped&&reached())return finish();
 seat();deal();
 var my=++gen;stopAll();phase="load";paused=0;setView=null;P.forEach(function(p){p.ans=null;p.res=0;p.skip=-1});
 show("over",false);sync();
 var wait=S.cd,slow=setTimeout(function(){if(my===gen&&phase==="load")over("Der nächste Song lädt …")},500+wait*1000);
 (function count(n){if(n<1||my!==gen||phase!=="load")return;over("Ohren auf! "+n);setTimeout(function(){count(n-1)},1000)})(wait);
 Promise.all([prepare(),new Promise(function(ok){setTimeout(ok,wait*1000)})]).then(function(x){
  var t=x[0];
  if(my!==gen)return;
  cur=t;coming=null;P.forEach(function(p){if(p.line.length===1&&p.line[0]===t.i)p.line=[]});deal();opts=choices(t.i);winners=[];video=S.vid?findVideo(t.i):Promise.resolve(null);
  if(spare.src===t.url){var sw=audio;audio=spare;spare=sw;spare.onplaying=spare.onerror=null}
  else audio.src=t.url;
  audio.loop=true;var begun=false;
  function begin(){
   if(begun||my!==gen)return;begun=true;clearTimeout(slow);fails=0;round++;phase="guess";endsAt=Date.now()+(S.sec||1e6)*1000;show("over",false);screen("guess");
   $("no").textContent="Song "+(played+1)+(/^n/.test(S.goal)?" von "+S.goal.slice(1):"");$("lead").textContent=(!inT(S)?inZ(S)?"Wo gehört der Song in deinen Zeitstrahl?":"Aus welchem Jahr ist der Song?":!inY(S)?"Titel und Interpret am Handy tippen.":inZ(S)?"Titel und Interpret tippen und in den Zeitstrahl einordnen.":"Titel, Interpret und Jahr am Handy tippen.");draw();tick();timer=setInterval(tick,250);$("solve").focus();sync();
   if(!reached())prepare().catch(function(){}); // schon den übernächsten holen
  }
  audio.onplaying=function(){show("sound",false);begin()};
  audio.onerror=function(){if(my!==gen||begun)return;if(++fails>4){trouble();return}nextRound(true)};
  var pr=audio.play();
  if(pr&&pr.catch)pr.catch(function(e){if(my===gen&&e&&e.name==="NotAllowedError"){begin();show("sound",true);$("sound").focus()}});
  setTimeout(function(){begin()},9000);
 }).catch(function(){if(my===gen)trouble()});
}
function trouble(){over("Apple liefert gerade keine Hörproben. Prüft die Internetverbindung.","Nochmal versuchen",function(){fails=0;nextRound(true)},"Zur Lobby",toLobby)}
function toLobby(){paused=0;gen++;P.forEach(function(p){p.rdy=""});stopAll();show("over",false);phase="lobby";screen("lobby");draw();$("go").focus();sync()}
function tick(){
 show("timebar",!!S.sec);if(!S.sec){$("clock").textContent="";tick.l=null;return}
 left=Math.max(0,Math.ceil((endsAt-Date.now())/1000));if(tick.l!==left){tick.l=left;$("clock").textContent=left;$("clock").className=left<=10?"late":"";$("timebar").style.transform="scaleX("+Math.max(0,(left-1)/S.sec)+")"}
 if(left<=0)reveal();
}
// Pause hält Uhr und Musik an, solange das Menü offen ist
function hold(title,stay,go,fn){
 if(phase!=="guess"&&phase!=="reveal")return;
 var g=phase==="guess",was=!audio.paused;
 if(g&&!paused){paused=Math.max(1000,endsAt-Date.now());clearInterval(timer)}
 audio.pause();if(yt&&yt.pauseVideo)yt.pauseVideo();sync();
 over(title,stay,function(){
  show("over",false);
  if(g&&phase==="guess"){endsAt=Date.now()+paused;paused=0;audio.play();tick();timer=setInterval(tick,250);$("solve").focus();allIn(round)}
  else{if(yt&&yt.playVideo)yt.playVideo();else if(was)audio.play();$("next").focus()}
  sync();
 },go,function(){paused=0;fn()});
}
function menu(){hold("Pause","Weiterspielen","Zur Lobby",toLobby)}
// Am Fernseher geht es an den anderen vorbei nur mit Rückfrage
function askSkip(){hold("Song für alle überspringen?","Weiterraten","Überspringen",function(){nextRound(true)})}
function askSolve(){
 if(phase!=="guess")return;var l=away(function(p){return p.ans});if(!l.length)return reveal();
 hold("Es fehlen noch Tipps von: "+names(l),"Weiterraten","Jetzt auflösen",reveal);
}
function askNext(){
 if(phase!=="reveal")return;var l=away(ready);if(!l.length||enough())return nextRound();
 over("Noch nicht bereit: "+names(l),"Auf alle warten",function(){show("over",false);$("next").focus()},"Trotzdem weiter",function(){nextRound()});
}
function byYear(l){return l.slice().sort(function(a,b){return SONGS[a].y-SONGS[b].y||a-b})}
// t, a, o: Titel, Interpret, Jahr richtig. n: Zahl der Treffer. pt, pa, py, b: Punkte und Tempo-Bonus. i, j, y: der eigene Tipp
function score(p){
 var s=SONGS[cur.i],a=p.ans,T=inT(S),Y=inY(S),r={t:T&&opts.t[a.t]===s.t?1:0,a:T&&opts.a[a.a]===s.a?1:0,o:0,i:a.t,j:a.a,y:a.y,py:0,b:0};
 if(inZ(S)){var l=byYear(p.line);r.o=(!a.y||SONGS[l[a.y-1]].y<=s.y)&&(a.y>=l.length||s.y<=SONGS[l[a.y]].y)?1:0;r.py=r.o*S.py}
 else if(Y){var d=Math.abs(a.y-s.y);r.o=d<=(S.win==="all"?S.yok:0)?1:0;r.py=S.tol?Math.max(0,Math.round(S.py*(1-d/S.tol))):d?0:S.py}
 r.n=r.t+r.a+r.o;r.pt=r.t*S.pt;r.pa=r.a*S.pa;r.p=r.pt+r.pa+r.py;return r;
}
// Punkte verteilen und bestimmen, wer eine Karte bekommt. Gibt den Satz für die Tafel zurück
function award(){
 var l=P.filter(function(p){return p.ans}).sort(function(a,b){return a.ans.at-b.ans.at}),T=inT(S),av=S.team&&S.tsc==="avg",f,no=S.team?"Kein Team":"Keiner",none="Diesmal bekommt "+(S.team?"kein Team":"niemand")+" eine Karte";
 P.forEach(function(p){p.res=0});l.forEach(function(p){p.res=score(p);p.at=p.ans.at;if(inZ(S)&&p.res.o)p.line.push(cur.i)});played++;
 if(S.win!=="all"&&S.spd){f=l.filter(function(p){return T?p.res.t&&p.res.a:p.res.o})[0];if(f)f.res.b=S.spd}
 if(S.team){
  TM.forEach(function(t){
   var m=members(t.tm).filter(function(p){return p.ans||here(p)}),a=m.filter(function(p){return p.ans});t.res=0;if(!a.length)return;
   function sum(k){return m.reduce(function(x,p){return x+(p.res?p.res[k]:0)},0)}
   function top(k){return Math.max.apply(null,a.map(function(p){return p.res[k]}))}
   t.res=av?{p:Math.round(sum("p")/m.length),n:maxHits(S)===1?sum("n")/m.length:Math.round(sum("n")/m.length*10)/10}:{p:top("p"),n:top("n")};
   var q=av?a:a.filter(function(p){return p.res.p===t.res.p});t.at=av?q.reduce(function(x,p){return x+p.at},0)/q.length:q[0].at;
  });
  if(f)TM[f.team].res.p+=S.spd;
  l=TM.filter(function(t){return t.tm<S.team&&t.res}).sort(function(a,b){return a.at-b.at});
 }else if(f)f.res.p+=S.spd;
 l.forEach(function(p){p.pts+=p.res.p});
 if(S.win==="all"){
  winners=l.filter(function(p){return p.res.n>=cardFrom(S)});winners.forEach(function(p){p.cards.push(cur.i)});
  return winners.length?und(winners)+(winners.length>1?" bekommen je eine Karte.":" bekommt eine Karte."):none+": "+(T?minHits(S)===maxHits(S)?no+" hatte alles richtig.":no+" hatte "+(av?"im Schnitt ":"")+minHits(S)+" Richtige.":av?"Überall lag mehr als die Hälfte falsch.":inZ(S)?no+" hat die richtige Stelle getroffen.":no+" war nah genug dran.");
 }
 var top=Math.max.apply(null,[0].concat(l.map(function(p){return p.res.p}))),best=top?l.filter(function(p){return p.res.p===top}):[],how=pk(top)+(av?" im Schnitt":"");
 if(S.win==="none"){winners=best;return best.length?und(best)+(best.length>1?" holen":" holt")+" die meisten Punkte: "+top+(av?" im Schnitt.":"."):"Diesmal gibt es keine Punkte."}
 winners=best.length>1&&S.tie==="fast"?[best[0]]:best.length>1&&S.tie==="none"?[]:best;winners.forEach(function(p){p.cards.push(cur.i)});
 if(!best.length)return none+": "+no+" hat Punkte geholt.";
 if(!winners.length)return none+": Gleichstand zwischen "+und(best)+", je "+how+".";
 return winners.length>1?und(winners)+" bekommen je eine Karte: Gleichstand, je "+how+".":winners[0].name+" bekommt die Karte: "+how+(best.length>1?" wie "+und(best.slice(1))+", aber schneller getippt.":".");
}
// Tafel: jede Antwort mit den Gesichtern derer, die sie gewählt haben
function who(p){var w=el("div","who");w.title=p.name;w.appendChild(tface(p));if(S.team)w.style.background=TEAMS[p.team][1];w.appendChild(el("span","",p.name));return w}
function picks(l){var d=el("div","picks");l.forEach(function(p){d.appendChild(who(p))});return d}
function board(s,l){
 $("board").className=l.length>5?"many":"";$("btb").hidden=$("bab").hidden=!inT(S);$("byb").hidden=!inY(S);show("years",!inZ(S));show("place",inZ(S));$("byh").textContent=inZ(S)?"Eigener Zeitstrahl":"Jahr";
 [["bt","t",s.t],["ba","a",s.a]].forEach(function(c){fill($(c[0]),opts[c[1]].map(function(t,i){
  var w=l.filter(function(p){return p.ans[c[1]]===i}),yes=t===c[2],o=el("div","opt"+(yes?" yes":w.length?"":" no"));
  o.appendChild(el("b","",(yes?"✓ ":"")+t));if(w.length)o.appendChild(picks(w));return o}))});
 if(inZ(S)){fill($("place"),[1,0].map(function(ok){var w=l.filter(function(p){return p.res.o===ok}),o=el("div","opt"+(ok?" yes":w.length?"":" no"));o.appendChild(el("b","",ok?"✓ Richtig eingeordnet":"Falsche Stelle"));if(w.length)o.appendChild(picks(w));return o}));return}
 // Jahre der Reihe nach, das richtige ist hervorgehoben
 var ys=l.map(function(p){return p.ans.y}).concat(s.y).filter(function(y,i,a){return a.indexOf(y)===i}).sort();
 fill($("years"),ys.map(function(y){var c=el("div","yr"+(y===s.y?" yes":""));c.appendChild(el("b","",y));c.appendChild(picks(l.filter(function(p){return p.ans.y===y})));return c}));
}
function reveal(){
 if(phase!=="guess"||paused)return;
 var my=gen;clearInterval(timer);phase="reveal";show("over",false);
 var s=SONGS[cur.i],say=award(),quick=P.filter(function(p){return p.res&&p.res.b})[0],fin=reached(),left=/^n/.test(S.goal)?S.goal.slice(1)-played:0;
 save();
 screen("reveal");$("year").textContent=s.y;$("rt").textContent=s.t;$("ra").textContent=s.a;$("rlink").removeAttribute("href");if(/^https:\/\//.test(cur.link))$("rlink").href=cur.link;
 fill($("won"),winners.slice(0,3).map(icon).concat(el("span","",say+(quick?" Am schnellsten war "+quick.name+(S.team?" ("+TEAMS[quick.team][0]+")":"")+": "+S.spd+" extra.":""))));
 board(s,P.filter(function(p){return p.ans}));
 $("rankh").textContent=(S.team&&S.tsc==="avg"?"Im Schnitt: ":"")+(S.win==="all"?"Richtige bei diesem Song, im Kärtchen die Karten gesamt":S.win==="none"?"Punkte für diesen Song, im Kärtchen die Punkte gesamt":"Punkte für diesen Song, im Kärtchen die Karten gesamt");
 $("rank").className=S.team?"tm":"";fill($("rank"),units().slice().sort(function(a,b){var x=function(p){return p.res?S.win==="all"?p.res.n:p.res.p:-1};return x(b)-x(a)||(a.at||0)-(b.at||0)}).map(function(p){
  var o=el("div",winners.indexOf(p)>=0?"win":""),d=el("p");o.setAttribute("data-p",p.id);o.appendChild(icon(p));o.appendChild(d);d.appendChild(el("b","",p.name));
  var z=el("span","",(!p.res?"–":S.win==="all"?hits(p.res.n,S):"+"+p.res.p));z.appendChild(el("i","ck",val(p)));d.appendChild(z);return o}));
 $("next").textContent=fin?"Zur Siegerehrung":left?"Nächster Song (noch "+left+")":"Nächster Song";$("next").focus();draw();fit();
 var pic=$("pic");pic.textContent="";
 if(cur.art){var im=el("img");im.alt="Cover";im.src=cur.art;pic.appendChild(im)}
 sync();if(!fin)prepare().catch(function(){});
 if(typeof S.go==="number")autoNext(round,Date.now()+S.go*1000);
 if(S.vid)Promise.all([video,loadYT()]).then(function(r){if(my===gen&&phase==="reveal"&&r[0])clip(r[0],my)}).catch(function(){});
}
function loadYT(){
 if(!ytReady)ytReady=new Promise(function(ok,no){window.onYouTubeIframeAPIReady=ok;var s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.onerror=function(){ytReady=null;no(new Error("yt"))};document.head.appendChild(s)});
 return ytReady;
}
function clip(id,my){
 var pic=$("pic"),im=pic.firstChild,f=document.createElement("iframe"),ok=false;f.id="yt";f.title="Musikvideo";f.tabIndex=-1;
 f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");f.setAttribute("allow","autoplay; encrypted-media");
 f.src="https://www.youtube.com/embed/"+encodeURIComponent(id)+"?enablejsapi=1&autoplay=1&rel=0&playsinline=1&start=40&origin="+encodeURIComponent(location.origin);
 if(im)im.hidden=true;pic.appendChild(f);
 function back(){if(my!==gen||phase!=="reveal")return;if(f.parentNode)f.parentNode.removeChild(f);if(im)im.hidden=false;yt=null}
 yt=new YT.Player("yt",{events:{onReady:function(e){e.target.playVideo()},onStateChange:function(e){if(e.data===1&&my===gen){ok=true;audio.pause()}},onError:back}});
}
function finish(){
 gen++;stopAll();phase="end";var l=ranked(),w=l.filter(function(p){return val(p)===val(l[0])});
 show("over",false);screen("end");$("full").textContent=modeOf(S.mode)[1]+": "+(/^n/.test(S.goal)?goalName(S)+" sind gespielt":goalName(S)+" sind erreicht")+(S.team?". "+w.map(function(t){return t.name+": "+names(members(t.tm))}).join(". "):"");
 $("champ").textContent=w.length>1?und(w)+" gewinnen gemeinsam!":l[0].name+" gewinnt!";fill($("champf"),S.team&&w.length===1?members(l[0].tm).slice(0,5).map(face):w.slice(0,4).map(icon));fill($("fan"),w.length>1?[]:l[0].cards.map(card));
 fill($("final"),l.map(function(p){var d=el("div",w.indexOf(p)>=0?"win":"");d.appendChild(icon(p));d.appendChild(el("span","",p.name));d.appendChild(el("span","",val(p)+(S.win==="none"?" Punkte":val(p)===1?" Karte":" Karten")));return d}));
 store("ow_game",{at:0,p:[]});$("again").focus();fit();sync();
}
function wipe(){P.forEach(function(p){p.cards=[];p.pts=0;p.line=[]});TM.forEach(function(t){t.cards=[];t.pts=0;t.res=0});P=P.filter(here);round=played=0;game=Math.random().toString(36).slice(2,8);store("ow_game",{at:0,p:[]})}
function again(){wipe();toLobby()}

$("host").onclick=host;$("play").onclick=function(){location.search="?c="};$("prof").onclick=function(){profile(function(){screen("start");$("prof").focus()})};
$("go").onclick=function(){if(canStart())nextRound()};$("shake").onclick=shake;$("next").onclick=askNext;$("skip").onclick=askSkip;
$("solve").onclick=askSolve;$("pause").onclick=$("menu").onclick=menu;$("again").onclick=again;$("leave").onclick=function(){toStart()};
$("reset").onclick=function(){over("Wirklich den ganzen Punktestand löschen?","Behalten",function(){show("over",false);$("go").focus()},"Löschen",function(){show("over",false);wipe();draw();sync();$("go").focus()})};
$("sound").onclick=function(){audio.play();show("sound",false);endsAt=Date.now()+(S.sec||1e6)*1000;$("solve").focus()};
// Verschwindet ein Handy, darf es die anderen nicht aufhalten
setInterval(function(){if(!tv)return;draw();sync();goOn();if(phase==="guess")allIn(round)},5000);

// ---------- Einstellungen ----------
var setView=null; // {get,set,done}, solange die Seite offen ist
function change(k,v){S=applySet(S,k,v,store("ow_man"));store("ow_set",S);if(S.mode==="man")store("ow_man",S);seat();drawView();draw();sync()}
function rows(box,list){
 var now=setView.get(),a=document.activeElement&&document.activeElement.getAttribute("data-s");
 fill(box,list.map(function(s){
  var r=el("div","srow"),o=el("div","mix");r.setAttribute("role","group");r.setAttribute("aria-label",s[1]);r.appendChild(el("b","",s[1]));
  s[3].forEach(function(v){var on=now[s[0]]===v[0],b=el("button",on?"on":"",v[1]);b.type="button";b.setAttribute("aria-pressed",on);b.setAttribute("data-s",s[0]+":"+v[0]);b.onclick=function(){setView.set(s[0],v[0])};o.appendChild(b)});
  r.appendChild(o);return r;
 }));
 if(a){var f=box.querySelector('[data-s="'+a+'"]');if(f)f.focus()}
}
function drawSet(){if(setView&&!$("settings").hidden)rows($("setl"),SETS.filter(function(s){return s[0]!=="opt"||inT(setView.get())}))}
// Spielmodus: Auswahl, Erklärung und Spielende. Die einzelnen Regeln erscheinen nur bei „Manuell“
function drawModes(){
 if(!setView||$("modes").hidden)return;
 var now=setView.get(),x=explain(now),a=document.activeElement&&document.activeElement.getAttribute("data-m"),man=now.mode==="man";
 fill($("ml"),MODES.map(function(m){var on=m[0]===now.mode,b=el("button","mode"+(on?" on":""),m[1]);b.type="button";b.setAttribute("aria-pressed",on);b.setAttribute("data-m",m[0]);b.appendChild(el("span","",m[2]));b.onclick=function(){setView.set("mode",m[0])};return b}));
 $("mname").textContent=modeOf(now.mode)[1];fill($("mtext"),[x.what,x.how,x.end].map(function(t){return el("p","",t)}));
 rows($("mrows"),[["goal","Spielende",0,goalsFor(now)]].concat(shownRules(now)));show("mdef",man);
 if(a){var f=$("ml").querySelector('[data-m="'+a+'"]');if(f)f.focus()}fit();
}
// Themen: Zahl am Knopf = so viele Songs bringt er zusammen mit der übrigen Auswahl. Ü18 fragt einmal nach
var ask18=0;
function drawThemes(){
 if(!setView||$("themes").hidden)return;
 var now=setView.get(),l=now==="all"?[]:now.split(","),g=groups(now),a=document.activeElement&&document.activeElement.getAttribute("data-k"),n=songsFor(now).length;
 $("tsum").textContent=mixName(now);$("tcnt").textContent=songNo(n);$("tmsg").textContent=n<30?"Kleine Auswahl: Songs kommen bald doppelt.":TIPP;$("tmsg").className=n<30?"warn":"soft";
 $("tall").className=l.length?"":"on";
 fill($("thl"),THEMES.map(function(t){
  var r=el("div","srow"),o=el("div","mix");r.setAttribute("role","group");r.setAttribute("aria-label",t[0]);r.appendChild(el("b","",t[0]));
  t[2].forEach(function(m){
   var k=m[0],on=l.indexOf(k)>=0,wait=k==="x"&&!on&&Date.now()<ask18,c=songsFor(g.map(function(x,i){return i===t[1]?k:x.join(",")}).filter(function(x){return x}).join(",")).length;
   var b=el("button",on||wait?"on":"",wait?"Alle über 18? Nochmal tippen":m[1]);b.type="button";b.setAttribute("aria-pressed",on);b.setAttribute("data-k",k);b.disabled=!on&&!c;if(!wait)b.appendChild(el("small","",c));
   b.onclick=function(){
    if(k==="x"&&!on&&!wait){ask18=Date.now()+6000;drawThemes();fit();setTimeout(function(){if(ask18&&Date.now()>=ask18){ask18=0;drawThemes();fit()}},6100);return}
    ask18=0;var v=cleanMix((on?l.filter(function(x){return x!==k}):l.concat(k)).join(","));
    if(!songsFor(v).length){$("tmsg").textContent="Ohne „"+m[1]+"“ bleibt kein Song übrig.";$("tmsg").className="warn";return}
    setView.set(v);
   };
   o.appendChild(b);
  });
  r.appendChild(o);return r;
 }));
 if(a){var f=$("thl").querySelector('[data-k="'+a+'"]');if(f)f.focus()}
}
var TIPP="Kombinieren geht: 80er + Rock spielt nur Rock aus den 80ern.";
function drawView(){drawSet();drawThemes();drawModes()}
function openView(id,view){setView=view;$(id).className="page"+(isPhone?" ph":"");screen(id);drawView();fit();scrollTo(0,0);$(id).querySelector(".sbtn .main").focus()}
function openSet(view){openView("settings",view)}
function openThemes(view){openView("themes",view)}
function openModes(view){openView("modes",view)}
function closeSet(){if(!setView)return;var d=setView.done;setView=null;d()}
$("sok").onclick=$("tok").onclick=$("mok").onclick=closeSet;$("mdef").onclick=function(){if(setView)setView.set("*m",0)};$("tall").onclick=function(){if(setView)setView.set("all")};$("sdef").onclick=function(){if(setView)setView.set("*",0)};
$("opts").onclick=function(){openSet({get:function(){return S},set:change,done:function(){if(phase==="lobby"){screen("lobby");draw();$("opts").focus()}}})};
$("mode").onclick=function(){openModes({get:function(){return S},set:change,done:function(){if(phase==="lobby"){screen("lobby");draw();$("mode").focus()}}})};
$("mix").onclick=function(){openThemes({get:function(){return mix},set:setMix,done:function(){if(phase==="lobby"){screen("lobby");draw();$("mix").focus()}}})};

// Fernbedienung
var backAt=0;
function back(){
 if(Date.now()-backAt<400)return;backAt=Date.now();
 if(!$("over").hidden){if(phase==="guess"||phase==="reveal"||phase==="lobby")$("oa").click();return}
 if(setView)closeSet();
 else if(phase==="lobby")toStart();
 else if(phase==="guess"||phase==="reveal")menu();
 else if(phase==="end")again();
}
document.addEventListener("keydown",function(e){
 var k=e.keyCode,a=document.activeElement||document.body;
 if(k===461||k===10009||k===27){if(tv){e.preventDefault();back()}return}
 if(k===13&&e.repeat){e.preventDefault();return}
 if(k===70&&a.tagName!=="INPUT"&&!e.ctrlKey&&!e.metaKey){full(!isFS());return}
 if(k<37||k>40||a.type==="range"||(a.tagName==="INPUT"&&k%2))return;
 e.preventDefault();var dx=k===37?-1:k===39?1:0,dy=k===38?-1:k===40?1:0,best=null,bd=1e9,ov=!$("over").hidden;
 var btn=Array.prototype.filter.call(document.querySelectorAll("button,input"),function(b){return b.offsetParent!==null&&!b.disabled&&(!ov||$("over").contains(b))||(ov&&$("over").contains(b)&&!b.hidden)});
 if(ov)btn=btn.filter(function(b){return $("over").contains(b)});
 if(btn.indexOf(a)<0){if(btn[0])btn[0].focus();return}
 var A=a.getBoundingClientRect();
 btn.forEach(function(b){
  var B=b.getBoundingClientRect(),x=(B.left+B.right-A.left-A.right)/2,y=(B.top+B.bottom-A.top-A.bottom)/2;
  if(b===a||(dx?x*dx<5||(B.top>=A.bottom||B.bottom<=A.top):y*dy<5))return;
  var ovl=dx||(B.left<A.right&&B.right>A.left),d=Math.abs(dx?x:y)+Math.abs(dx?y:x)*(ovl?.2:2);
  if(d<bd){bd=d;best=b}
 });
 if(best)best.focus();
});

// ---------- Profil (liegt nur auf diesem Gerät) ----------
var me=store("ow_me")||{};
function keep(){store("ow_me",me)}
function fresh(){me={id:"",n:"",col:rnd(COLS.length),pic:"",st:null};newId()}
function newId(){var r=window.crypto?crypto.getRandomValues(new Uint32Array(3)):[Math.random()*4e9,Math.random()*4e9,Math.random()*4e9];me.id=Array.prototype.map.call(r,function(x){return Math.floor(x).toString(36)}).join("")}
if(!me.id||me.id.length<12)newId();if(me.col==null)me.col=rnd(COLS.length);if(!me.st)me.st={};if(!me.pic)me.pic="";
function mine0(){return{name:me.n,col:me.col,pic:me.pic}}
var picked=null;
function takePic(cb){picked=cb;$("file").value="";$("file").click()}
$("file").onchange=function(){
 var f=$("file").files[0];if(!f)return;
 var u=URL.createObjectURL(f),im=new Image();
 im.onload=function(){
  // Quadratisch zuschneiden und stark verkleinern, das Original verlässt das Handy nie
  var c=document.createElement("canvas"),s=Math.min(im.naturalWidth,im.naturalHeight),q=.75,d;c.width=c.height=144;
  c.getContext("2d").drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)*.35,s,s,0,0,144,144);
  do{d=c.toDataURL("image/jpeg",q);q-=.12}while(d.length>14000&&q>.2);
  URL.revokeObjectURL(u);if(okPic(d)){me.pic=d;keep();if(picked)picked()}
 };
 im.onerror=function(){URL.revokeObjectURL(u);window.console&&console.log("Bild nicht lesbar")};
 im.src=u;
};
// Knopf mit Rückfrage: erst beim zweiten Tippen passiert etwas
function twice(b,label,sure,fn){
 var t=0;b.textContent=label;b.className="";
 b.onclick=function(){if(Date.now()<t){t=0;b.textContent=label;b.className="";fn();return}t=Date.now()+5000;b.textContent=sure;b.className="on";setTimeout(function(){if(t&&Date.now()>=t){t=0;b.textContent=label;b.className=""}},5100)};
}
function profile(done,onWipe){
 screen("profile");
 function draw(){
  fill($("oface"),[face(mine0())]);show("odel",!!me.pic);
  fill($("cols"),COLS.map(function(c,i){var b=el("button",i===me.col?"on":"");b.type="button";b.style.background=c;b.setAttribute("aria-label","Farbe "+(i+1));b.onclick=function(){me.col=i;keep();draw()};return b}));
  var s=me.st,pc=function(x){return s.r?Math.round((x||0)/s.r*100)+" %":"–"};
  fill($("stats"),[["Spiele",s.g||0],["Siege",s.w||0],["Karten",s.k||0],["Titel richtig",pc(s.t)],["Interpret richtig",pc(s.a)],["Jahr genau",s.y||0]].map(function(x){var d=el("div");d.appendChild(el("b","",x[1]));d.appendChild(el("span","",x[0]));return d}));
  fit();
 }
 $("oname").value=me.n||"";$("oname").oninput=function(){me.n=$("oname").value.replace(/\s+/g," ").trim().slice(0,12);keep();if(!me.pic)fill($("oface"),[face(mine0())])};
 $("opic").onclick=function(){takePic(draw)};$("odel").onclick=function(){me.pic="";keep();draw()};
 twice($("oreset"),"Statistik zurücksetzen","Wirklich alles auf null? Nochmal tippen",function(){me.st={l:me.st.l,e:me.st.e};keep();draw()});
 twice($("owipe"),"Profil löschen","Foto, Name und Statistik löschen? Nochmal tippen",function(){if(onWipe)onWipe();fresh();me.st={};keep();if(onWipe)location.href=location.pathname;else{$("oname").value="";draw()}});
 $("osave").onclick=function(){keep();done()};draw();scrollTo(0,0);
}

// ---------- Handy ----------
function phone(c){
 isPhone=true;screen("phone");document.title="Mitspielen – Ohrwurm";
 var ok=CODE.test(c),pid=hash(me.id),bx=null,opening=false,bus=null,st=null,seen=0,t0=Date.now(),pick={},pr=-1,sent=null,yr=1995,ends=0,was=false,picAt=0;
 $("pname").value=me.n||"";$("pcode").value=ok?spaced(c):"";show("jcode",!ok);
 function jf(){fill($("jface"),[face({name:$("pname").value||"?",col:me.col,pic:me.pic})])}jf();$("pname").oninput=function(){if(!me.pic)jf()};$("jpic").onclick=function(){takePic(jf)};
 $("pme").onclick=function(){profile(function(){screen("phone");if(!me.n)me.n="Gast";send({c:"join",n:me.n,l:me.col,h:me.pic?1:0});draw()},function(){send({c:"bye"})})};
 function form(on){show("join",on);["phead","pmid"].forEach(function(i){show(i,!on)});if(on)["ask","pmix","pmode","pteam","popts","pgo","pother","mine"].forEach(function(i){show(i,false)})}
 $("join").onsubmit=function(e){
  e.preventDefault();var v=cleanCode($("pcode").value),n=$("pname").value.replace(/\s+/g," ").trim();
  if(!CODE.test(v)){$("pcode").focus();return}if(!subtle){$("pcode").value="";return}if(!n){$("pname").focus();return}
  me.n=n;me.c=v;keep();
  if(v!==c){location.search="?c="+v;return}
  document.activeElement.blur();awake();form(false);go();
 };
 document.addEventListener("click",function(){if(bus)awake()});
 function send(o){o.i=me.id;if(bus&&bx)bus.send(bx.t+"tv",o)}
 function join(x){send({c:"join",n:me.n,l:me.col,h:me.pic?1:0,x:x?1:0})}
 function mine(){return st&&st.pl.filter(function(p){return p[0]===pid})[0]}
 function go(){
  draw();open();
  setInterval(function(){
   if(!document.hidden){var w=mine();if(w){was=true;if(me.pic&&w[7]!==hash(me.pic)&&Date.now()-picAt>3000){picAt=Date.now();send({c:"pic",f:me.pic})}}else if(!was&&st)join();
    if(!w){}else if(sent&&st.p==="guess"&&st.r===sent.r&&!mine()[3])send(sent)}
   clockP();
  },1000);
  setInterval(function(){if(!document.hidden)send({c:"hi"});draw()},8000);
  document.addEventListener("visibilitychange",function(){if(!document.hidden){awake();if(Date.now()-seen>20000)open();else send({c:"hi"})}});
 }
 function open(){
  if(opening)return;opening=true;if(bus)bus.close();
  vault(c).then(function(v){
   opening=false;bx=v;
   bus=connect(BROKERS["AB".indexOf(c.charAt(0))],v.k,v.t+"alle",function(){join(!was)},function(m){if(!m.pl)return;st=m;seen=Date.now();if(m.e!=null)ends=Date.now()+m.e*1000;count();if(setView){if(m.p==="lobby"&&m.c===pid)drawView();else closeSet()}draw()},function(){setTimeout(open,1500)});
  });
 }
 // Statistik: jede Runde und jedes Spiel zählt genau einmal, auch nach dem Neuladen
 function count(){
  var m=mine();if(!m)return;var s=me.st;
  if(st.p==="reveal"&&s.l!==st.q+":"+st.r){s.l=st.q+":"+st.r;var r=m[5];if(r&&inT(st.f)){s.r=(s.r||0)+1;s.t=(s.t||0)+r.t;s.a=(s.a||0)+r.a}if(r&&!inZ(st.f)&&inY(st.f)&&r.y===SONGS[st.s].y)s.y=(s.y||0)+1;if(st.f.win!=="none"&&st.w.indexOf(myUnit().id)>=0)s.k=(s.k||0)+1;keep()}
  if(st.p==="end"&&s.e!==st.q){s.e=st.q;s.g=(s.g||0)+1;if(sum(myUnit())===topSum())s.w=(s.w||0)+1;keep()}
 }
 // Wertung wie am Fernseher: Spieler oder Teams, je {id, tm, name, pts, cards, res}
 function units(){
  return st.f.team?st.tm.map(function(t,i){return{id:"t"+i,tm:i,name:TEAMS[i][0],pts:t[0],cards:t[1],res:t[2]}}).filter(function(t){return t.pts||t.cards.length||st.pl.some(function(x){return x[10]===t.tm})}):st.pl.map(function(x){return{id:x[0],name:x[1],pts:x[8],cards:x[2]}});
 }
 function myUnit(){var m=mine();return m&&units().filter(function(u){return u.id===(st.f.team?"t"+m[10]:pid)})[0]}
 function sum(u){return st.f.win==="none"?u.pts:u.cards.length}
 function topSum(){return Math.max.apply(null,units().map(sum))}
 function amount(n){return n+(st.f.win==="none"?n===1?" Punkt":" Punkte":n===1?" Karte":" Karten")}
 function clockP(){if(st&&st.p==="guess"&&!$("ask").hidden&&!$("phone").hidden)label()}
 function label(){
  var T=st&&inT(st.f),need=T&&pick.t==null?"Titel wählen":T&&pick.a==null?"Interpret wählen":st&&inZ(st.f)?pick.g==null?"Stelle wählen":"":st&&inY(st.f)&&!pick.y?"Jahr einstellen":"";
  $("send").disabled=!!need;$("send").textContent=(need||"Tipp abgeben")+(st&&st.z?" · Pause":!st||!st.f.sec?"":" · "+Math.max(0,Math.round((ends-Date.now())/1000))+" s");
 }
 function four(box,list,key){fill(box,list.map(function(t,i){var b=el("button",pick[key]===i?"on":"",t);b.type="button";b.onclick=function(){pick[key]=i;Array.prototype.forEach.call(box.children,function(x,j){x.className=j===i?"on":""});label()};return b}))}
 function year(v,touch){yr=Math.max(1960,Math.min(2026,v));$("yr").value=yr;$("yval").textContent=yr;if(touch){pick.y=1;label()}}
 // Eigener Zeitstrahl: Lücken zum Antippen zwischen den schon einsortierten Songs
 function lane(l){
  var o=[];l=byYear(l);
  function gap(g){var on=pick.g===g,b=el("button","gap"+(on?" on":""),on?"♪ Hier kommt der Song hin":!l.length?"Hier":g===0?"Davor":g===l.length?"Danach":"Dazwischen");b.type="button";b.setAttribute("aria-pressed",on);b.onclick=function(){pick.g=g;lane(l);label()};return b}
  for(var g=0;g<=l.length;g++){o.push(gap(g));if(g<l.length){var s=SONGS[l[g]],d=el("div","stop");d.style.background=DEC[Math.floor(s.y/10)]||"#fff";d.appendChild(el("b","",s.y));d.appendChild(el("span","",s.t+" – "+s.a));o.push(d)}}
  fill($("lane"),o);
 }
 $("yr").oninput=function(){year(Number($("yr").value),1)};$("ym").onclick=function(){year(yr-1,1)};$("yp").onclick=function(){year(yr+1,1)};
 $("send").onclick=function(){sent={c:"a",r:st.r,t:pick.t||0,a:pick.a||0,y:inZ(st.f)?pick.g:yr};send(sent);if(navigator.vibrate)navigator.vibrate(20);draw()};
 function draw(force){
  if($("phone").hidden||!$("join").hidden)return;
  var on=st&&Date.now()-seen<25000,m=mine(),lost=!on&&(seen||Date.now()-t0>12000);
  var now=on?JSON.stringify(st,function(k,v){return k==="e"?undefined:v}):"";now+=[!!on,!!lost,sent&&sent.r,was,me.n,me.col,me.pic.length].join();
  if(now===drawn&&force!==true)return;drawn=now;
  var p=on?st.p:"",boss=on&&st.c===pid,u=on&&m?myUnit():null,n=u?u.cards.length:0,key=on?st.p+":"+st.r:"";
  fill($("pface"),[face(mine0())]);
  $("pstat").className=lost?"bad":"";$("pstat").textContent=lost?"Nicht verbunden":on&&m?m[1]:"Verbinde …";
  $("pcount").textContent=u?(st.f.team?u.name.slice(5)+": ":"")+(/^n/.test(st.f.goal)?amount(sum(u))+(p==="guess"?", Song "+(st.d+1)+" von "+st.f.goal.slice(1):""):sum(u)+" von "+goalName(st.f).replace("Punkte","Punkten")):"";
  var asking=p==="guess"&&m&&!m[3]&&!(sent&&sent.r===st.r);
  if(p==="guess"&&pr!==key){pr=key;pick={};sent=null;asking=m&&!m[3];four($("ot"),st.o.t,"t");four($("oa4"),st.o.a,"a");year(1995);show("askt",inT(st.f));show("asky",inY(st.f)&&!inZ(st.f));show("askz",inZ(st.f));if(inZ(st.f)&&m)lane(m[9]);scrollTo(0,0);if(navigator.vibrate)navigator.vibrate(30)}
  show("ask",!!asking);show("pmid",!asking);if(asking)label();
  var cards=[],big="",sub="",btn="",act=null,dis=false,btn2="",act2=null;
  var w=on&&st.w?units().filter(function(x){return st.w.indexOf(x.id)>=0}):[],won=w.map(function(x){return x.name}).join(" und ").replace(/ und (?=.* und )/g,", "),there=on?st.pl.filter(function(x){return x[4]}):[],miss=there.filter(function(x){return!x[6]}).map(function(x){return x[0]===pid?"du":x[1]}),rdy=m&&m[6];
  function toggle(){send({c:"rdy",k:key,v:rdy?0:1})}
  var waits=miss.length?"Es fehlt noch: "+miss.join(", ")+".":"Alle sind bereit.";
  if(!on){big=lost?"Der Fernseher antwortet nicht":"Einen Moment …";sub=lost?"Läuft dort noch die Runde? Sobald ja, geht es von selbst weiter. Sonst den neuen QR-Code scannen.":""}
  else if(!m){if(was){big="Du bist nicht mehr in der Runde";btn="Wieder mitspielen";act=function(){was=false;join(1)}}else big=st.pl.length>=10?"Die Runde ist voll":"Du wirst angemeldet …"}
  else if(p==="lobby"){
   big=rdy?"Du bist bereit":"Bereit?";sub=waits+(st.f.team&&units().length<2?" Mindestens zwei Teams brauchen Spieler.":"")+(boss?" Du startest, sobald alle bereit sind.":""); var ex=explain(st.f);cards=[ex.what,ex.how,ex.end,rules(st.f)+"."];
   var gok=boss&&!miss.length&&(!st.f.team||units().length>1);btn=rdy?(gok?(st.d?"Weiterspielen":"Spiel starten"):"Warte auf die anderen …"):"Ich bin bereit";
   act=rdy?(gok?function(){send({c:"go"})}:null):toggle;if(rdy){btn2="Doch noch nicht";act2=toggle}
  }
  else if(p==="load"){big="Ohren auf!"}
  else if(p==="guess"){big="Tipp ist drin";sub="Es fehlen noch: "+(there.filter(function(x){return!x[3]&&x[0]!==pid}).map(function(x){return x[1]}).join(", ")||"niemand");if(!asking&&st.f.edit)btn2="Tipp ändern";act2=function(){send({c:"u",r:st.r});sent=null;m[3]=0;draw()}}
  else if(p==="reveal"){
   var s=SONGS[st.s],r=m[5],F=st.f,got=st.w.indexOf(u.id)>=0,tm=F.team&&u.res,avg=F.tsc==="avg",all=F.win==="all";
   if(F.win==="none"){big=tm?"+"+pk(tm[0])+" für "+u.name:r?"+"+pk(r.p):"Kein Tipp";sub=(tm&&r?"Dein Tipp: "+pk(r.p)+". ":"")+(F.team?"Dein Team hat insgesamt ":"Insgesamt ")+amount(u.pts)+", Platz "+(1+units().filter(function(x){return x.pts>u.pts}).length)+" von "+units().length+"."}
   else{big=got?(F.team?"Karte für euch!":"Du bekommst eine Karte!"):w.length?won+(w.length>1?" bekommen je eine Karte":all?" bekommt eine Karte":" bekommt die Karte"):F.team?"Kein Team bekommt eine Karte":"Keiner bekommt eine Karte";sub=!r?"":tm?all?!inT(F)?"Dein Tipp war "+(r.o?"richtig.":"falsch.")+(avg?" In deinem Team lagen "+hits(tm[1],F)+" richtig.":""):"Du hattest "+r.n+" von "+maxHits(F)+" richtig, dein Team "+(avg?"im Schnitt ":"höchstens ")+dec(tm[1])+". Nötig "+(cardFrom(F)<=1?"ist ":"sind ")+dec(cardFrom(F))+".":"Du hast "+pk(r.p)+" geholt, dein Team "+(avg?"kommt im Schnitt auf ":"zählt mit ")+tm[0]+".":all&&!inT(F)?(r.o?"Richtige Stelle!":"Leider falsch.").replace("Stelle",inZ(F)?"Stelle":"Antwort"):all?"Du hattest "+r.n+" von "+maxHits(F)+" richtig, nötig "+(minHits(F)===1?"ist 1":"sind "+minHits(F))+".":"Du hast "+pk(r.p)+" bei diesem Song."}
   if(!r)sub="Du hast nicht getippt. Richtig war: "+s.t+" von "+s.a+", "+s.y+". "+sub;
   if(r)fill($("pres"),(inT(F)?[["Titel",r.t,s.t,st.o.t[r.i],r.pt],["Interpret",r.a,s.a,st.o.a[r.j],r.pa]]:[["",1,s.t,"",null,s.a]]).concat(inZ(F)?[["Zeitstrahl",r.o,s.y,"falsche Stelle",r.py]]:inY(F)?[["Jahr",all?r.o:r.y===s.y,s.y,r.y,r.py]]:[],r.b?[["Bonus",1,"Am schnellsten","",r.b]]:[]).map(function(x){
    var d=el("div",x[4]===null?"":x[1]?"ok":""),t=el("p");d.appendChild(el("i","",x[4]===null?"♪":x[1]?"✓":"✗"));t.appendChild(el("b","",x[2]));t.appendChild(el("span","",x[5]||(x[1]&&(x[0]!=="Jahr"||x[3]===x[2])?x[0]:x[0]+", dein Tipp: "+x[3])));d.appendChild(t);if(!all&&x[4]!==null)d.appendChild(el("em","","+"+x[4]));return d}));
   btn=rdy?(st.f.go==="half"?"Bereit ("+(there.length-miss.length)+" von "+st.n+" nötig)":"Warte auf: "+(miss.join(", ")||"den Fernseher")):st.x?"Bereit für die Siegerehrung":"Bereit für den nächsten Song";act=rdy?null:toggle;
  }
  else if(p==="end"){var b=units().filter(function(x){return sum(x)===topSum()}),me1=u&&b.some(function(x){return x.id===u.id});big=me1?b.length>1?"Ihr teilt euch den Sieg!":st.f.team?"Ihr habt gewonnen!":"Du hast gewonnen!":b.map(function(x){return x.name}).join(" und ")+(b.length>1?" gewinnen!":" hat gewonnen!");sub=waits;btn=rdy?"Warte auf die anderen …":"Bereit für eine neue Runde";act=rdy?null:toggle}
  $("pbig").textContent=big;$("psub").textContent=sub;show("prule",cards.length>0);if(cards.length){$("prn").textContent=modeLine(st.f);fill($("prt"),cards.map(function(t){return el("p","",t)}))}
  var lk=p==="reveal";show("plink",lk);show("pres",!!(lk&&m&&m[5]));if(lk){show("lap",!!st.u);if(/^https:\/\//.test(st.u))$("lap").href=st.u;$("lsp").href="https://open.spotify.com/search/"+encodeURIComponent(first(SONGS[st.s].a)+" "+SONGS[st.s].t)}
  [["pgo",btn,act],["pother",btn2,act2]].forEach(function(x){show(x[0],!!x[1]);$(x[0]).textContent=x[1];$(x[0]).disabled=!x[2];$(x[0]).onclick=function(){if(!x[2])return;x[2]();$(x[0]).disabled=true;setTimeout(function(){draw(true)},1200)}});
  var v=p==="guess"&&m&&st.k?st.k.indexOf(pid)>=0:false;show("votes",p==="guess"&&!!m&&st.n>0);
  if(p==="guess"&&st.k){$("votes").textContent=(v?"Doch weiterraten":"Song überspringen")+" ("+st.k.length+" von "+st.n+" nötig)";$("votes").onclick=function(){send({c:"skip",r:st.r,v:v?0:1})}}
  show("pmix",boss&&p==="lobby");show("popts",boss&&p==="lobby");show("pmode",boss&&p==="lobby");
  var tl=p==="lobby"&&!!m&&st.f.team>0;show("pteam",tl);show("pshake",tl&&boss&&st.pl.length>1);
  if(tl)fill($("ptl"),st.tm.map(function(t,i){var mine1=m[10]===i,b=el("button","tpick"+(mine1?" on":""),TEAMS[i][0]);b.type="button";b.setAttribute("aria-pressed",mine1);b.style.borderColor=TEAMS[i][1];b.appendChild(el("span","",st.pl.filter(function(x){return x[10]===i}).map(function(x){return x[1]}).join(", ")||"noch leer"));b.onclick=function(){send({c:"team",v:i});m[10]=i;draw(true)};return b}));
  if(boss&&p==="lobby")$("pmoden").textContent=modeLine(st.f);if(boss&&p==="lobby"){$("pmixn").textContent=mixName(st.m);$("pcnt").textContent=songNo(songsFor(st.m).length)}
  show("mine",!!(n&&!asking));if(n&&!asking){$("mine").firstElementChild.textContent=st.f.team?"Karten von "+u.name:"Deine Karten";fill($("mine").lastElementChild,u.cards.slice().sort(function(a,z){return SONGS[a].y-SONGS[z].y}).map(card))}
  fit();
 }
 $("pshake").onclick=function(){send({c:"mixteam"})};
 $("pmix").onclick=function(){openThemes({get:function(){return st.m},set:function(v){send({c:"mix",m:v});st.m=v;drawThemes()},done:function(){screen("phone");draw(true)}})};
 function rv(){return{get:function(){return st.f},set:function(k,v){send({c:"set",k:k,v:v});st.f=applySet(st.f,k,v);drawView()},done:function(){screen("phone");draw(true)}}}
 $("popts").onclick=function(){openSet(rv())};$("pmode").onclick=function(){openModes(rv())};
 form(true);fit();if(ok&&me.n&&me.c===c){form(false);go()}else(ok?$("pname"):$("pcode")).focus();
}

// ---------- Start ----------
var isLocal=!/^https?:$/.test(location.protocol)||window.origin==="null",q=/[?&]c=([^&]*)/.exec(location.search);
if(q&&!isLocal)phone(cleanCode(decodeURIComponent(q[1])));
else{
 if(isLocal){$("msg").textContent="Bitte über die Webadresse öffnen, als Datei funktioniert das Spiel nicht.";show("host",false);show("play",false);show("prof",false)}
 else{$("host").focus();if(window.history&&history.pushState){history.pushState({k:1},"");window.addEventListener("popstate",function(){if(!tv){history.back();return}history.pushState({k:1},"");back()})}}
}
})();
