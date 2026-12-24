(function(){
"use strict";
var GOAL=10,SECONDS=45,MAXP=10;
var MIXES=[["all","Alles gemischt"],["int","International"],["67","60er und 70er"],["89","80er und 90er"],["00","2000er bis heute"],["de","Deutsch"],["rock","Rock & Metal"],["hip","Hip-Hop & Rap"],["dance","Dance & Techno"],["party","Party & Schlager"],["film","Film & Serie"],["fun","Lustig & Kult"],["xmas","Weihnachten"],["x","Ü18"]];
var FLAG={de:"d",rock:"r",hip:"h",dance:"e",party:"p",film:"f",fun:"l",xmas:"w",x:"x"};
// Musikvideo zur Auflösung: erst video.php (1 Suche je Song, 30 Tage gemerkt), sonst suche.php vom Klickschätzer
var VIDEO=window.OW_VIDEO||["https://aufecht.de/klick/video.php","https://aufecht.de/klick/suche.php"];
var BROKERS=window.OW_BROKERS||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"]; // 1. Zeichen des Codes: A oder B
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
var SCREENS=["start","lobby","guess","reveal","end","phone"];
function screen(n){SCREENS.forEach(function(s){show(s,s===n)});fit()}
function has(s,f){return s.f.indexOf(f)>=0}
// Weihnachten und reines Ü18 kommen nur vor, wenn sie ausdrücklich gewählt sind
function songsFor(m){
 var l=m.split(","),out=[];
 SONGS.forEach(function(s,i){
  var hit=l.some(function(k){
   if(k==="xmas"||k==="x")return has(s,FLAG[k]);
   if(has(s,"w")||(has(s,"x")&&!has(s,"n")))return false;
   return k==="all"||(k==="int"?!has(s,"d"):k==="67"?s.y<1980:k==="89"?s.y>=1980&&s.y<2000:k==="00"?s.y>=2000:has(s,FLAG[k]));
  });
  if(hit)out.push(i);
 });
 return out;
}

// ---------- Alles passt auf den Bildschirm ----------
// Größte Schrift suchen, bei der die sichtbare Ansicht ohne Scrollen hineinpasst
function fit(){
 var root=document.documentElement,W=window.innerWidth,H=window.innerHeight,s=SCREENS.filter(function(n){return!$(n).hidden})[0];
 if(!s||!W||!H)return;
 var a=document.activeElement;if(s==="phone"&&a&&a.type==="text")return; // Tastatur offen
 var tall=W<H*1.05,mob=s==="phone",min=mob?12.5:6,size=mob?Math.max(16,Math.min(19,W/22)):tall?Math.min(W/24,H/42):H<600?Math.min(W/64,H/33):Math.min(W/80,H/45); // kleine Bildschirme: größer anfangen
 root.className=tall?"tall":"";root.style.setProperty("--h",H+"px");
 for(var i=0;i<40;i++){
  root.style.fontSize=size+"px";
  if(size<=min||($(s).offsetHeight<=H+1&&root.scrollWidth<=W+1))break;
  size=Math.max(min,size*.96);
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

// ---------- Verbindung (öffentliche MQTT-Vermittler, ohne Konto) ----------
function utf8(s){return unescape(encodeURIComponent(s)).split("").map(function(c){return c.charCodeAt(0)})}
function str(s){var b=utf8(s);return[b.length>>8,b.length&255].concat(b)}
function packet(type,body){var n=body.length,l=[];do{var d=n%128;n=Math.floor(n/128);l.push(n?d|128:d)}while(n);return new Uint8Array([type].concat(l,body))}
function text(b){var s="";for(var i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return decodeURIComponent(escape(s))}
function connect(url,sub,onOpen,onMsg,onClose){
 var ws,ok=false,dead=false,buf=[],last=Date.now(),timer;
 function end(){if(dead)return;dead=true;clearInterval(timer);try{ws.close()}catch(e){}onClose(ok)}
 try{ws=new WebSocket(url,"mqtt")}catch(e){setTimeout(end,0);return{send:function(){},close:function(){dead=true}}}
 ws.binaryType="arraybuffer";
 ws.onopen=function(){ws.send(packet(16,str("MQTT").concat([4,2,0,60],str("ow"+Math.random().toString(36).slice(2,14)))))};
 ws.onclose=ws.onerror=end;
 ws.onmessage=function(e){
  last=Date.now();buf=buf.concat(Array.prototype.slice.call(new Uint8Array(e.data)));
  while(buf.length>1){
   var len=0,m=1,i=1,d;do{if(i>=buf.length)return;d=buf[i++];len+=(d&127)*m;m*=128}while(d&128);
   if(buf.length<i+len)return;
   var t=buf[0]>>4,b=buf.slice(i,i+len);buf=buf.slice(i+len);
   if(t===2){if(b[1]){end();return}ws.send(packet(130,[0,1].concat(str(sub),[0])))}
   else if(t===9){ok=true;onOpen()}
   else if(t===3){var x=null;try{x=JSON.parse(text(b.slice(2+(b[0]<<8)+b[1])))}catch(err){}if(x&&typeof x==="object")onMsg(x)}
  }
 };
 timer=setInterval(function(){
  var idle=Date.now()-last;
  if(idle>(ok?45000:8000)){end();return}
  if(ok&&ws.readyState===1&&idle>15000)ws.send(new Uint8Array([192,0]));
 },4000);
 return{send:function(topic,o){if(ok&&!dead&&ws.readyState===1)ws.send(packet(48,str(topic).concat(utf8(JSON.stringify(o)))))},close:function(){dead=true;clearInterval(timer);try{ws.close()}catch(e){}}};
}
function route(c,to){return"ohrwurm/"+c+"/"+to}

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
 return jsonp("https://itunes.apple.com/search?country=DE&media=music&entity=song&limit=25&term="+encodeURIComponent(first(s.a).replace(/^\*/,"")+" "+s.t.replace(/[()?!]/g,""))).then(function(j){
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
  return{i:i,url:best.previewUrl,art:(best.artworkUrl100||"").replace("100x100","600x600"),link:best.trackViewUrl||""};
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
var tv=false,link=null,code="",phase="start",P=[],mix="all",round=0,used=store("ow_used")||[],cur=null,opts=null,endsAt=0,left=0,winner=null,timer=0,gen=0,coming=null,video=null,yt=null,ytReady=null,audio=new Audio(),fails=0,paused=0,isPhone=false;
audio.loop=true;audio.preload="auto";
var ABC="CDEFHJKLMNPRTUVWXY3479";
function here(p){return Date.now()-p.seen<30000}
function chef(){var h=P.filter(here);return h.length?h[0].id:""}
function pool(){return songsFor(mix)}
function sync(){
 if(!link||!code)return;
 var o={p:phase,r:round,g:GOAL,c:chef(),m:mix,pl:P.map(function(p){return[p.id,p.name,p.cards,p.ans?1:0,here(p)?1:0,p.res||0]})};
 if(phase==="guess"){o.o=opts;o.e=Math.max(0,Math.round((paused||endsAt-Date.now())/1000));if(paused)o.z=1}
 if(phase==="reveal"){o.s=cur.i;o.w=winner?winner.id:"";o.u=/^https:\/\//.test(cur.link)?cur.link:""}
 link.send(route(code,"alle"),o);
}
function save(){store("ow_game",{at:Date.now(),mix:mix,p:P.map(function(p){return[p.id,p.name,p.cards]})})}
function chips(box,cls){fill(box,P.map(function(p){var c=el("div","chip"+(here(p)?"":" off")+(cls?cls(p):""),p.name);c.appendChild(el("small","",here(p)?p.cards.length:"weg"));return c}))}
// Musikauswahl: mehrere Genres kombinierbar, Ü18 fragt einmal nach
var ask18=0;
function mixes(box,cb,now){
 var l=now.split(",");
 fill(box,MIXES.map(function(m){
  var k=m[0],on=l.indexOf(k)>=0,wait=k==="x"&&!on&&Date.now()<ask18,b=el("button",on||wait?"on":"",wait?"Alle über 18? Nochmal tippen":m[1]);
  b.type="button";b.setAttribute("aria-pressed",on);b.setAttribute("data-k",k);
  b.onclick=function(){
   if(k==="x"&&!on&&!wait){ask18=Date.now()+6000;mixes(box,cb,now);box.querySelector("[data-k=x]").focus();fit();setTimeout(function(){if(ask18&&Date.now()>=ask18&&box.offsetParent){ask18=0;mixes(box,cb,now);fit()}},6100);return}
   ask18=0;
   var n=k==="all"?["all"]:on?l.filter(function(x){return x!==k}):l.filter(function(x){return x!=="all"}).concat(k);
   cb(n.length?n.join(","):"all");
  };
  return b;
 }));
}
function setMix(m){
 m=String(m||"").split(",").filter(function(k,i,l){return l.indexOf(k)===i&&MIXES.some(function(x){return x[0]===k})}).join(",")||"all";
 if(m!==mix){mix=m;coming=null}draw();sync();
}
function draw(){
 if(!tv)return;
 if(phase==="lobby"){
  var f=document.activeElement&&$("mix").contains(document.activeElement)&&document.activeElement.getAttribute("data-k");
  P=P.filter(function(p){return here(p)||p.cards.length||Date.now()-p.seen<120000});
  chips($("who"));mixes($("mix"),setMix,mix);if(f)$("mix").querySelector("[data-k='"+f+"']").focus();$("cnt").textContent=pool().length+" Songs";
  var n=P.filter(here).length,had=P.some(function(p){return p.cards.length});
  $("hint").textContent=!code?"Verbindung wird aufgebaut …":!P.length?"Noch niemand da.":n<2?"Mit mehreren macht es mehr Spaß.":P[0].name&&"Starten kann der Fernseher oder "+(P.filter(here)[0]||P[0]).name+" am Handy.";
  $("go").disabled=!n;$("go").textContent=had?"Weiterspielen":"Spiel starten";show("reset",had);fit();
 }
 if(phase==="guess"){chips($("done"),function(p){return p.ans?" done":""});fit()}
}
function host(){
 if(isLocal)return;
 tv=true;phase="lobby";
 var g=store("ow_game");
 if(!P.length&&g&&Date.now()-g.at<108e5&&g.p.some(function(p){return p[2].length})){mix=g.mix;P=g.p.map(function(p){return{id:p[0],name:p[1],cards:p[2],seen:0,ans:null,res:0}})}
 full(true);awake();
 // Ton durch diesen Tastendruck freischalten
 audio.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";var pr=audio.play();if(pr&&pr.catch)pr.catch(function(){});
 screen("lobby");draw();$("go").focus();if(!link)tvLink(code?"AB".indexOf(code.charAt(0)):0);prepare();
}
function toStart(m){gen++;stopAll();tv=false;phase="start";if(link)link.close();link=null;show("over",false);screen("start");$("msg").textContent=m||"";$("host").focus()}
function tvLink(n){
 if(!tv)return;
 var id=store("ow_code");
 if(!/^[A-Z0-9]{5}$/.test(id||"")){id="";for(var i=0;i<5;i++)id+=ABC.charAt(rnd(ABC.length));store("ow_code",id)}
 var c="AB".charAt(n)+id;
 link=connect(BROKERS[n],route(c,"tv"),function(){if(code!==c){code=c;$("code").textContent=c;drawQR()}draw();sync()},onPhone,function(was){
  setTimeout(function(){tvLink(code||was?n:(n+1)%BROKERS.length)},1500);
 });
}
function drawQR(){
 var url=location.origin+location.pathname+"?c="+code;
 function go(){var q=window.qrcode(0,"M");q.addData(url);q.make();$("qr").innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}
 if(window.qrcode){go();return}
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js";s.crossOrigin="anonymous";
 s.integrity="sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k";s.onload=go;document.head.appendChild(s);
}
function allIn(r){if(!paused&&P.some(here)&&P.filter(here).every(function(x){return x.ans}))setTimeout(function(){if(phase==="guess"&&r===round&&!paused)reveal()},600)}
function onPhone(m){
 if(typeof m.i!=="string"||m.i.length>20)return;
 var p=P.filter(function(x){return x.id===m.i})[0],was=p&&here(p);
 if(m.c==="join"){
  var n=String(m.n||"").replace(/\s+/g," ").trim().slice(0,12)||"Gast";
  if(!p){if(P.length>=MAXP)return;p={id:m.i,name:n,cards:[],seen:0,ans:null,res:0};P.push(p)}
  p.name=n;
 }
 if(!p)return sync();
 p.seen=Date.now();
 var boss=chef()===p.id;
 if(m.c==="a"){if(phase==="guess"&&m.r===round&&!p.ans&&m.t>=0&&m.t<4&&m.a>=0&&m.a<4&&m.y>1900&&m.y<2100){p.ans={t:m.t|0,a:m.a|0,y:m.y|0,at:Date.now()};draw();sync();allIn(m.r)}else sync();return}
 if(boss){
  if(m.c==="go"&&phase==="lobby")return nextRound();
  if(m.c==="next"&&phase==="reveal")return nextRound();
  if(m.c==="skip"&&phase==="guess")return nextRound(true);
  if(m.c==="solve"&&phase==="guess")return reveal();
  if(m.c==="again"&&phase==="end")return again();
  if(m.c==="mix"&&phase==="lobby")return setMix(m.m);
 }
 if(m.c!=="hi"||!was)draw();
 sync();
}
// ---------- Fernseher: Ablauf ----------
// Nächsten Song mit Hörprobe holen. Fehlt eine, wird der nächste versucht.
function prepare(){
 if(coming)return coming;
 var tries=0,net=0,mine;
 function one(){
  var all=pool(),free=all.filter(function(i){return used.indexOf(i)<0&&P.every(function(p){return p.cards.indexOf(i)<0})});
  if(free.length<3){ // Auswahl durchgespielt: wieder von vorn, aber ohne die schon verteilten Karten
   used=used.filter(function(i){return all.indexOf(i)<0});free=all.filter(function(i){return P.every(function(p){return p.cards.indexOf(i)<0})});if(!free.length)free=all}
  var i=free[rnd(free.length)];used.push(i);store("ow_used",used);
  return preview(i).then(function(t){if(t)return t;if(++tries>8)throw new Error("none");return one()},function(){
   used.pop();if(++net>2)throw new Error("net");return new Promise(function(ok){setTimeout(ok,1500)}).then(one)});
 }
 mine=one();coming=mine;mine.catch(function(){if(coming===mine)coming=null});
 return mine;
}
function choices(i){
 var s=SONGS[i];
 var adult=has(s,"x")&&!has(s,"n"),kind=["x","w","r","h","e","p","f","l"].filter(function(f){return has(s,f)});
 // Falsche Antworten aus gleicher Sprache, möglichst gleichem Genre und ähnlicher Zeit
 function near(ok,key){
  var out=[],seen={};seen[norm(s[key])]=1;
  [[1,10],[1,20],[0,10],[0,99]].forEach(function(step){shuffle(SONGS).forEach(function(x){
   if(out.length>=3||seen[norm(x[key])]||has(x,"d")!==has(s,"d")||Math.abs(x.y-s.y)>step[1]||!ok(x))return;
   if((has(x,"x")&&!has(x,"n")&&!adult)||has(x,"w")!==has(s,"w"))return;
   if(step[0]&&kind.length&&!kind.some(function(f){return has(x,f)}))return;
   seen[norm(x[key])]=1;out.push(x[key]);
  })});
  return out;
 }
 // Falsche Titel und falsche Interpreten stammen von verschiedenen Songs, sonst ließe sich kombinieren
 var wrongA=near(function(x){return norm(first(x.a))!==norm(first(s.a))},"a");
 var wrongT=near(function(x){return x.a!==s.a&&wrongA.indexOf(x.a)<0},"t");
 return{t:shuffle(wrongT.concat(s.t)),a:shuffle(wrongA.concat(s.a))};
}
function stopAll(){clearInterval(timer);audio.pause();if(yt){try{yt.destroy()}catch(e){}yt=null}$("pic").textContent=""}
function over(t,a,af,b,bf){$("otext").textContent=t;[["oa",a,af],["ob",b,bf]].forEach(function(x){show(x[0],!!x[1]);$(x[0]).textContent=x[1]||"";$(x[0]).onclick=x[2]||null});show("over",true);if(a)$("oa").focus()}
function nextRound(skipped){
 if(!skipped&&P.some(function(p){return p.cards.length>=GOAL}))return finish();
 var my=++gen;stopAll();phase="load";P.forEach(function(p){p.ans=null;p.res=0});
 over("Die nächste Platte wird aufgelegt …");sync();
 prepare().then(function(t){
  if(my!==gen)return;
  cur=t;coming=null;opts=choices(t.i);winner=null;video=findVideo(t.i);
  audio.src=t.url;var begun=false;
  function begin(){
   if(begun||my!==gen)return;begun=true;fails=0;round++;phase="guess";endsAt=Date.now()+SECONDS*1000;show("over",false);screen("guess");
   $("no").textContent="Song "+round;draw();tick();timer=setInterval(tick,250);$("solve").focus();sync();
  }
  audio.onplaying=function(){show("sound",false);begin()};
  audio.onerror=function(){if(my!==gen||begun)return;if(++fails>4){trouble();return}nextRound(true)};
  var pr=audio.play();
  if(pr&&pr.catch)pr.catch(function(e){if(my===gen&&e&&e.name==="NotAllowedError"){begin();show("sound",true);$("sound").focus()}});
  setTimeout(function(){begin()},9000);
 }).catch(function(){if(my===gen)trouble()});
}
function trouble(){over("Apple liefert gerade keine Hörproben. Prüft die Internetverbindung.","Nochmal versuchen",function(){fails=0;nextRound(true)},"Zur Lobby",toLobby)}
function toLobby(){paused=0;gen++;stopAll();show("over",false);phase="lobby";screen("lobby");draw();$("go").focus();sync()}
function tick(){
 left=Math.max(0,Math.ceil((endsAt-Date.now())/1000));$("clock").textContent=left;$("clock").className=left<=10?"late":"";$("timebar").style.width=Math.max(0,(endsAt-Date.now())/SECONDS/10)+"%";
 if(left<=0)reveal();
}
// Pause hält Uhr und Musik an, solange das Menü offen ist
function menu(){
 if(phase!=="guess"&&phase!=="reveal")return;
 var g=phase==="guess",was=!audio.paused;
 if(g&&!paused){paused=Math.max(1000,endsAt-Date.now());clearInterval(timer)}
 audio.pause();if(yt&&yt.pauseVideo)yt.pauseVideo();sync();
 over("Pause","Weiterspielen",function(){
  show("over",false);
  if(g&&phase==="guess"){endsAt=Date.now()+paused;paused=0;audio.play();tick();timer=setInterval(tick,250);$("solve").focus();allIn(round)}
  else{if(yt&&yt.playVideo)yt.playVideo();else if(was)audio.play();$("next").focus()}
  sync();
 },"Zur Lobby",toLobby);
}
function score(a){var s=SONGS[cur.i];return{t:opts.t[a.t]===s.t?1:0,a:opts.a[a.a]===s.a?1:0,y:a.y,p:(opts.t[a.t]===s.t?10:0)+(opts.a[a.a]===s.a?10:0)+Math.max(0,10-Math.abs(a.y-s.y))}}
function reveal(){
 if(phase!=="guess"||paused)return;
 var my=gen;clearInterval(timer);phase="reveal";
 var s=SONGS[cur.i],tied=false;
 P.forEach(function(p){p.res=p.ans?score(p.ans):0});
 var l=P.filter(function(p){return p.res&&p.res.p>0}).sort(function(a,b){return b.res.p-a.res.p||a.ans.at-b.ans.at});
 winner=l[0]||null;tied=l[1]&&l[1].res.p===winner.res.p;
 if(winner)winner.cards.push(cur.i);
 save();
 screen("reveal");$("year").textContent=s.y;$("rt").textContent=s.t;$("ra").textContent=s.a;$("rlink").removeAttribute("href");if(/^https:\/\//.test(cur.link))$("rlink").href=cur.link;
 $("won").textContent=winner?winner.name+" bekommt die Karte"+(tied?", weil schneller getippt":"")+". Das macht "+winner.cards.length+" von "+GOAL+".":"Diese Karte bekommt niemand.";
 fill($("rank"),P.slice().sort(function(a,b){return(b.res?b.res.p:-1)-(a.res?a.res.p:-1)||(a.ans?a.ans.at:0)-(b.ans?b.ans.at:0)}).map(function(p){
  var d=el("div",p===winner?"win":"");d.appendChild(el("b","",p.name+" · "+p.cards.length));
  d.appendChild(el("span","",p.res?(p.res.t?"✓":"✗")+" Titel  "+(p.res.a?"✓":"✗")+" Interpret":"Kein Tipp"));
  d.appendChild(el("span","",p.res?p.res.y+(p.res.y===s.y?" genau!":" ("+Math.abs(p.res.y-s.y)+(Math.abs(p.res.y-s.y)===1?" Jahr":" Jahre")+" daneben)"):" "));return d}));
 $("next").textContent=winner&&winner.cards.length>=GOAL?"Zur Siegerehrung":"Nächster Song";$("next").focus();fit();
 var pic=$("pic");pic.textContent="";
 if(cur.art){var im=el("img");im.alt="Cover";im.src=cur.art;pic.appendChild(im)}
 sync();if(!winner||winner.cards.length<GOAL)prepare().catch(function(){});
 Promise.all([video,loadYT()]).then(function(r){if(my===gen&&phase==="reveal"&&r[0])clip(r[0],my)}).catch(function(){});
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
 gen++;stopAll();phase="end";var l=P.slice().sort(function(a,b){return b.cards.length-a.cards.length});
 show("over",false);screen("end");$("champ").textContent=l[0].name+" gewinnt!";fill($("fan"),l[0].cards.map(card));
 fill($("final"),l.map(function(p){var d=el("div");d.appendChild(el("span","",p.name));d.appendChild(el("span","",p.cards.length));return d}));
 store("ow_game",{at:0,p:[]});$("again").focus();fit();sync();
}
function wipe(){P.forEach(function(p){p.cards=[]});P=P.filter(here);round=0;store("ow_game",{at:0,p:[]})}
function again(){wipe();toLobby()}

$("host").onclick=host;$("play").onclick=function(){location.search="?c="};
$("go").onclick=function(){nextRound()};$("next").onclick=function(){nextRound()};$("skip").onclick=function(){nextRound(true)};
$("solve").onclick=reveal;$("pause").onclick=$("menu").onclick=menu;$("again").onclick=again;$("leave").onclick=function(){toStart()};
$("reset").onclick=function(){over("Wirklich alle Karten löschen?","Karten behalten",function(){show("over",false);$("go").focus()},"Karten löschen",function(){show("over",false);wipe();draw();sync();$("go").focus()})};
$("sound").onclick=function(){audio.play();show("sound",false);endsAt=Date.now()+SECONDS*1000;$("solve").focus()};
setInterval(function(){if(tv){draw();sync()}},5000);

// Fernbedienung
var backAt=0;
function back(){
 if(Date.now()-backAt<400)return;backAt=Date.now();
 if(!$("over").hidden){if(phase==="guess"||phase==="reveal"||phase==="lobby")$("oa").click();return}
 if(phase==="lobby")toStart();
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

// ---------- Handy ----------
function phone(c){
 isPhone=true;screen("phone");document.title="Mitspielen – Ohrwurm";
 var me=store("ow_me")||{};if(!me.id){me.id=Math.random().toString(36).slice(2,12);store("ow_me",me)}
 var ok=/^[AB][A-Z0-9]{5}$/.test(c),bus=null,st=null,seen=0,t0=Date.now(),pick={},pr=-1,sent=null,yr=1995,ends=0;
 $("pname").value=me.n||"";$("pcode").value=ok?c:"";
 function form(on){show("join",on);["phead","pmid"].forEach(function(i){show(i,!on)});if(on)["ask","pmix","pgo","pother","mine"].forEach(function(i){show(i,false)})}
 $("join").onsubmit=function(e){
  e.preventDefault();var v=$("pcode").value.replace(/\s/g,"").toUpperCase(),n=$("pname").value.replace(/\s+/g," ").trim();
  if(!/^[AB][A-Z0-9]{5}$/.test(v)){$("pcode").focus();return}if(!n){$("pname").focus();return}
  me.n=n;me.c=v;store("ow_me",me);
  if(v!==c){location.search="?c="+v;return}
  document.activeElement.blur();awake();form(false);go();
 };
 document.addEventListener("click",function(){if(bus)awake()});
 function send(o){o.i=me.id;if(bus)bus.send(route(c,"tv"),o)}
 function mine(){return st&&st.pl.filter(function(p){return p[0]===me.id})[0]}
 function go(){
  draw();open();
  setInterval(function(){
   if(!document.hidden){if(!mine())send({c:"join",n:me.n});else if(sent&&st.p==="guess"&&st.r===sent.r&&!mine()[3])send(sent)}
   clockP();
  },1000);
  setInterval(function(){if(!document.hidden)send({c:"hi"});draw()},8000);
  document.addEventListener("visibilitychange",function(){if(!document.hidden){awake();if(Date.now()-seen>20000)open();else send({c:"hi"})}});
 }
 function open(){if(bus)bus.close();bus=connect(BROKERS["AB".indexOf(c.charAt(0))],route(c,"alle"),function(){send({c:"join",n:me.n})},function(m){if(!m.pl)return;st=m;seen=Date.now();if(m.e!=null)ends=Date.now()+m.e*1000;draw()},function(){setTimeout(open,1500)})}
 function clockP(){if(st&&st.p==="guess"&&!$("ask").hidden)label()}
 function label(){
  var need=pick.t==null?"Titel wählen":pick.a==null?"Interpret wählen":!pick.y?"Jahr einstellen":"";
  $("send").disabled=!!need;$("send").textContent=(need||"Tipp abgeben")+(st&&st.z?" · Pause":" · "+Math.max(0,Math.round((ends-Date.now())/1000))+" s");
 }
 function four(box,list,key){fill(box,list.map(function(t,i){var b=el("button",pick[key]===i?"on":"",t);b.type="button";b.onclick=function(){pick[key]=i;Array.prototype.forEach.call(box.children,function(x,j){x.className=j===i?"on":""});label()};return b}))}
 function year(v,touch){yr=Math.max(1960,Math.min(2026,v));$("yr").value=yr;$("yval").textContent=yr;if(touch){pick.y=1;label()}}
 $("yr").oninput=function(){year(Number($("yr").value),1)};$("ym").onclick=function(){year(yr-1,1)};$("yp").onclick=function(){year(yr+1,1)};
 $("send").onclick=function(){sent={c:"a",r:st.r,t:pick.t,a:pick.a,y:yr};send(sent);if(navigator.vibrate)navigator.vibrate(20);draw()};
 function draw(){
  var on=st&&Date.now()-seen<25000,m=mine(),lost=!on&&(seen||Date.now()-t0>12000),p=on?st.p:"",boss=on&&st.c===me.id,n=m?m[2].length:0;
  $("pstat").className=lost?"bad":"";$("pstat").textContent=on&&m?m[1]:lost?"Nicht verbunden":"Verbinde …";
  $("pcount").textContent=on&&m?n+" von "+st.g+" Karten":"";
  var asking=p==="guess"&&m&&!m[3]&&!(sent&&sent.r===st.r);
  if(p==="guess"&&pr!==st.r){pr=st.r;pick={};four($("ot"),st.o.t,"t");four($("oa4"),st.o.a,"a");year(1995);scrollTo(0,0);if(navigator.vibrate)navigator.vibrate(30)}
  show("ask",!!asking);show("pmid",!asking);if(asking)label();
  var big="",sub="",btn="",cmd="",btn2="",cmd2="";
  var w=on&&st.w&&st.pl.filter(function(x){return x[0]===st.w})[0];
  if(!on){big=lost?"Der Fernseher antwortet nicht":"Einen Moment …";sub=lost?"Läuft dort die Runde mit dem Code "+c+"? Sobald ja, geht es von selbst weiter.":""}
  else if(!m){big=st.pl.length>=10?"Die Runde ist voll":"Du wirst angemeldet …"}
  else if(p==="lobby"){var f=st.pl.filter(function(x){return x[0]===st.c})[0];big="Du bist dabei!";sub=boss?"Du darfst starten, sobald alle da sind. Mitspieler: "+st.pl.length:"Gleich geht es los."+(f?" "+f[1]+" oder der Fernseher startet.":"");btn=boss?(st.pl.some(function(x){return x[2].length})?"Weiterspielen":"Spiel starten"):"";cmd="go"}
  else if(p==="load"){big="Ohren auf!";sub="Der nächste Song kommt gleich."}
  else if(p==="guess"){big="Tipp ist drin";sub="Es fehlen noch: "+(st.pl.filter(function(x){return!x[3]&&x[4]&&x[0]!==me.id}).map(function(x){return x[1]}).join(", ")||"niemand");btn2=boss?"Jetzt auflösen":"";cmd2="solve"}
  else if(p==="reveal"){
   var s=SONGS[st.s],r=m[5];big=st.w===me.id?"Die Karte gehört dir!":w?w[1]+" bekommt die Karte":"Keiner bekommt die Karte";
   sub=s.a+": "+s.t+", "+s.y+". "+(r?"Du: Titel "+(r.t?"richtig":"falsch")+", Interpret "+(r.a?"richtig":"falsch")+", "+(r.y===s.y?"Jahr genau getroffen!":Math.abs(r.y-s.y)+(Math.abs(r.y-s.y)===1?" Jahr":" Jahre")+" daneben."):"Du hast nicht getippt.");
   btn=boss?(w&&w[2].length>=st.g?"Zur Siegerehrung":"Nächster Song"):"";cmd="next";
  }
  else if(p==="end"){var b=st.pl.slice().sort(function(a,z){return z[2].length-a[2].length})[0];big=b[0]===me.id?"Du hast gewonnen!":b[1]+" hat gewonnen!";btn=boss?"Neue Runde":"";cmd="again"}
  $("pbig").textContent=big;$("psub").textContent=sub;
  var lk=p==="reveal"&&st.u;show("plink",!!lk);if(lk)$("plink").firstChild.href=/^https:\/\//.test(st.u)?st.u:"#";
  [["pgo",btn,cmd],["pother",btn2,cmd2]].forEach(function(x){show(x[0],!!x[1]);$(x[0]).textContent=x[1];$(x[0]).onclick=function(){send({c:x[2]});$(x[0]).disabled=true;setTimeout(function(){$(x[0]).disabled=false},1200)}});
  show("pmix",boss&&p==="lobby");if(boss&&p==="lobby")mixes($("pm"),function(v){send({c:"mix",m:v});st.m=v;draw()},st.m);if(boss&&p==="lobby")$("pcnt").textContent=songsFor(st.m).length+" Songs";
  show("mine",!!(n&&!asking));if(n&&!asking){$("mine").firstElementChild.textContent="Deine Karten";fill($("mine").lastElementChild,m[2].slice().sort(function(a,z){return SONGS[a].y-SONGS[z].y}).map(card))}
  fit();
 }
 form(true);fit();if(ok&&me.n&&me.c===c){form(false);go()}else(ok?$("pname"):$("pcode")).focus();
}

// ---------- Start ----------
var isLocal=!/^https?:$/.test(location.protocol)||window.origin==="null",q=/[?&]c=([^&]*)/.exec(location.search);
if(q&&!isLocal)phone(decodeURIComponent(q[1]).toUpperCase());
else{
 if(isLocal){$("msg").textContent="Bitte über die Webadresse öffnen, als Datei funktioniert das Spiel nicht.";show("host",false);show("play",false)}
 else{$("host").focus();if(window.history&&history.pushState){history.pushState({k:1},"");window.addEventListener("popstate",function(){if(!tv){history.back();return}history.pushState({k:1},"");back()})}}
}
})();
