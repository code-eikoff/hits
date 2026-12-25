// Spielregeln von Ohrwurm: Modi, Einstellungen und ihre Erklärung. Wird vor app.js geladen.

// Allgemeine Einstellungen: [Schlüssel, Name, Standard, Auswahl [Wert, Beschriftung], sichtbar wenn]. Neue Zeilen erscheinen von selbst auf der Einstellungsseite.
var SETS=[
 ["sec","Ratezeit",45,[[20,"20 s"],[30,"30 s"],[45,"45 s"],[60,"60 s"],[90,"90 s"],[0,"Ohne Limit"]]],
 ["opt","Antworten zur Auswahl",4,[[2,"2"],[3,"3"],[4,"4"],[6,"6"]]],
 ["cd","Countdown vor dem Song",0,[[0,"Aus"],[3,"3 s"],[5,"5 s"]]],
 ["go","Weiter nach der Auflösung","all",[["all","Alle bereit"],["half","Mehrheit bereit"],[15,"Nach 15 s"],[30,"Nach 30 s"]]],
 ["skip","Überspringen","half",[["half","Mehrheit"],["all","Alle"],["tv","Nur Fernseher"]]],
 ["edit","Tipp ändern",1,[[1,"Erlaubt"],[0,"Aus"]]],
 ["vid","Musikvideo zur Auflösung",1,[[1,"An"],[0,"Nur Cover"]]],
 ["gone","Handy gilt als weg nach",30,[[20,"20 s"],[30,"30 s"],[60,"1 min"],[120,"2 min"]]]
];
var TEAMS=[["Team Rot","#ff8f85"],["Team Blau","#8fc7ff"],["Team Grün","#a8e063"],["Team Lila","#d3b5ff"]];
function inT(o){return o.ask!=="y"} // Titel und Interpret werden geraten
function inY(o){return o.ask!=="ta"} // das Jahr wird geraten
function inZ(o){return inY(o)&&o.yr==="zeit"} // über den eigenen Zeitstrahl
function pts(l){return l.map(function(n){return[n,n?String(n):"Keine"]})}
// Regeln für Punkte und Karten. Frei wählbar nur im Modus „Manuell“, die anderen Modi geben sie vor.
var RULES=[
 ["team","Wer spielt gegen wen",0,[[0,"Jeder für sich"],[2,"2 Teams"],[3,"3 Teams"],[4,"4 Teams"]]],
 ["tsc","So zählt das Team","avg",[["avg","Durchschnitt aller"],["best","Der Beste im Team"]],function(o){return o.team>0}],
 ["ask","Was wird geraten","tay",[["tay","Titel, Interpret, Jahr"],["ta","Titel und Interpret"],["y","Nur das Jahr"]]],
 ["yr","So wird das Jahr geraten","zahl",[["zahl","Jahreszahl"],["zeit","Eigener Zeitstrahl"]],inY],
 ["win","Wer bekommt eine Karte","best",[["best","Nur der Beste"],["all","Jeder mit genug Richtigen"],["none","Keiner, Punkte zählen"]]],
 ["need","So viel muss richtig sein",2,[[1,"1"],[2,"2"],["x","Alles"]],function(o){return o.win==="all"&&inT(o)}],
 ["yok","Jahr gilt als richtig",2,[[0,"Nur genau"],[1,"1 daneben"],[2,"2 daneben"],[3,"3 daneben"],[5,"5 daneben"]],function(o){return o.win==="all"&&inY(o)&&!inZ(o)}],
 ["tie","Bei Gleichstand","fast",[["fast","Der Schnellere"],["all","Alle bekommen eine"],["none","Keiner"]],function(o){return o.win==="best"}],
 ["pt","Punkte für den Titel",10,pts([0,5,10,15,20]),function(o){return o.win!=="all"&&inT(o)}],
 ["pa","Punkte für den Interpreten",10,pts([0,5,10,15,20]),function(o){return o.win!=="all"&&inT(o)}],
 ["py","Punkte für das Jahr",10,pts([0,5,10,15,20]),function(o){return o.win!=="all"&&inY(o)}],
 ["tol","Jahr knapp daneben",10,[[0,"Keine Punkte"],[5,"Bis 4 daneben"],[10,"Bis 9 daneben"]],function(o){return o.win!=="all"&&inY(o)&&!inZ(o)&&o.py>0}],
 ["spd","Bonus für den Schnellsten",0,pts([0,3,5,10]),function(o){return o.win!=="all"}]
];
var GOALS=[[3,"3 Karten"],[5,"5 Karten"],[10,"10 Karten"],[15,"15 Karten"],[20,"20 Karten"],["p100","100 Punkte"],["p200","200 Punkte"],["p300","300 Punkte"],["p500","500 Punkte"],["n10","10 Songs"],["n15","15 Songs"],["n20","20 Songs"],["n30","30 Songs"]];
function goalsFor(o){return GOALS.filter(function(g){var c=String(g[0]).charAt(0);return c==="n"||(o.win==="none"?c==="p":c!=="p")})}
// Modi: Schlüssel, Name, Kurztext, übliches Spielende, Abweichungen vom Standard in RULES, trotzdem wählbare Regeln
var MODES=[
 ["klassik","Klassisch","Der Beste bekommt die Karte",10,{}],
 ["jeder","Jeder kann gewinnen","Karte für alle mit 2 von 3 Richtigen",10,{win:"all"}],
 ["punkte","Punktejagd","Alle Punkte zählen, keine Karten","n15",{win:"none",spd:5}],
 ["team","Teams","Gemeinsam raten, der Team-Schnitt zählt",10,{team:2},["team","tsc"]],
 ["zeit","Zeitstrahl","Songs in die richtige Reihenfolge bringen",10,{ask:"y",yr:"zeit",win:"all",need:1}],
 ["blitz","Blitz","Titel und Interpret, der Schnellste gewinnt",10,{ask:"ta"}],
 ["profi","Alles oder nichts","Karte nur, wenn alles stimmt",5,{win:"all",need:"x",yok:1}],
 ["man","Manuell","Alle Regeln selbst einstellen",0,null]
];
function modeOf(k){return MODES.filter(function(m){return m[0]===k})[0]}
function isFree(o,k){var m=modeOf(o.mode);return!m[4]||(m[5]||[]).indexOf(k)>=0}
function pickVal(s,v){return s[3].some(function(x){return x[0]===v})?v:s[2]}
// Nur bekannte Werte übernehmen, sonst Standard. Vorgegebene Modi überschreiben die Regeln.
function cleanSet(o){
 var r={};o=o&&typeof o==="object"?o:{};
 SETS.concat(RULES).forEach(function(s){r[s[0]]=pickVal(s,o[s[0]])});
 r.mode=modeOf(o.mode)?o.mode:o.tol===0||o.tol===5?"man":"klassik"; // ältere Speicherstände kannten nur „tol“
 var m=modeOf(r.mode);if(m[4])RULES.forEach(function(s){if(!isFree(r,s[0])||(s[0]==="team"&&!r.team))r[s[0]]=m[4].hasOwnProperty(s[0])?m[4][s[0]]:s[2]});
 r.goal=goalsFor(r).some(function(g){return g[0]===o.goal})?o.goal:m[3]||(r.win==="none"?"p200":10);
 return r;
}
// Eine Änderung anwenden, gleich am Fernseher und am Handy. saved: zuletzt selbst eingestellte Regeln
function applySet(o,k,v,saved){
 var r={};for(var x in o)r[x]=o[x];
 if(k==="*")SETS.forEach(function(s){r[s[0]]=s[2]});
 else if(k==="*m"){RULES.forEach(function(s){r[s[0]]=s[2]});r.goal=10}
 else if(k==="mode"){if(v===o.mode)return o;r.mode=v;if(v!=="man")r.goal=null;else if(saved){RULES.forEach(function(s){r[s[0]]=saved[s[0]]});r.goal=saved.goal}}
 else r[k]=v;
 return cleanSet(r);
}
function goalName(o){return GOALS.filter(function(g){return g[0]===o.goal})[0][1]}
function maxHits(o){return(inT(o)?2:0)+(inY(o)?1:0)}
function minHits(o){return o.need==="x"?maxHits(o):Math.min(o.need,maxHits(o))}
// Ab so vielen Treffern gibt es eine Karte. Zählt im Team nur ja oder nein, genügt die Hälfte der Mitglieder
function cardFrom(o){return o.team&&o.tsc==="avg"&&maxHits(o)===1?.5:minHits(o)}
// Regeln, die auf der Seite „Spielmodus“ einzeln erscheinen
function shownRules(o){return RULES.filter(function(s){return isFree(o,s[0])&&(!s[4]||s[4](o))}).map(function(s){return s[0]==="team"&&o.mode==="team"?[s[0],s[1],s[2],s[3].slice(1)]:s})}
function rules(o){return(o.sec?o.sec+" s Zeit":"Ohne Zeitlimit")+(inT(o)?", "+o.opt+" Antworten zur Auswahl":"")}
// Erklärung in ganzen Sätzen: was wird geraten, wofür gibt es etwas, wann ist Schluss
function explain(o){
 var z=inZ(o),t=inT(o),y=inY(o),a=[],tm=o.team,av=o.tsc==="avg",n=minHits(o),m=maxHits(o),g=String(o.goal),num=goalName(o),
 what=!y?"Geraten werden nur Titel und Interpret.":!t?(z?"Du ordnest jeden Song in deinen eigenen Zeitstrahl ein: davor, dazwischen oder danach.":"Geraten wird nur das Jahr."):z?"Geraten werden Titel und Interpret. Dazu ordnest du den Song in deinen eigenen Zeitstrahl ein.":"Geraten werden Titel, Interpret und Jahr.";
 if(o.win==="all"){
  var yt=!y||z?"":o.yok?" Beim Jahr "+(o.yok===1?"ist 1 Jahr":"sind "+o.yok+" Jahre")+" daneben erlaubt.":" Das Jahr muss genau stimmen.";
  a.push((tm?(!t?"Eine Karte bekommt jedes Team, in dem "+(av?"mindestens die Hälfte ":"mindestens einer ")+(z?"die richtige Stelle trifft.":"das Jahr trifft."):"Eine Karte bekommt jedes Team, "+(av?"das im Schnitt ":"in dem jemand ")+(n===m?"alles richtig hat.":"mindestens "+n+" von "+m+" Richtige hat.")):!t?(z?"Wer die richtige Stelle trifft, bekommt eine Karte.":"Wer das Jahr trifft, bekommt eine Karte."):n===m?"Eine Karte bekommt nur, wer alles richtig hat.":"Eine Karte bekommt jeder mit mindestens "+n+" von "+m+" Richtigen.")+yt+(tm?" Auch mehrere Teams":" Auch mehrere")+" können beim selben Song eine bekommen.");
 }else{
  var p=[];if(t&&o.pt)p.push("Titel "+o.pt);if(t&&o.pa)p.push("Interpret "+o.pa);
  if(y&&o.py)p.push(z?"richtige Stelle "+o.py:"Jahr "+(o.tol?"bis "+o.py+" (je näher, desto mehr)":o.py+" (nur genau)"));
  a.push(p.length||o.spd?"Punkte je Song: "+(p.join(", ")||"nur der Bonus")+".":"Achtung: So gibt es für nichts Punkte.");
  if(tm)a.push(av?"Für das Team zählt der Durchschnitt aller Mitglieder, so ist es auch bei ungleich großen Teams fair. Wer nicht tippt, zählt als 0.":"Für das Team zählt nur sein bester Tipp.");
  if(o.spd)a.push("Der Schnellste mit "+(t?"richtigem Titel und Interpreten":z?"richtiger Stelle":"genau richtigem Jahr")+(tm?" holt seinem Team ":" bekommt ")+o.spd+" extra.");
  if(o.win==="best")a.push((tm?"Das Team mit den meisten Punkten bekommt die Karte.":"Wer bei einem Song die meisten Punkte hat, bekommt die Karte.")+" Beim nächsten Song geht es wieder bei null los. "+{fast:tm&&av?"Bei Gleichstand gewinnt das Team, das im Schnitt schneller getippt hat.":"Bei Gleichstand gewinnt der schnellere Tipp.",all:"Bei Gleichstand bekommen alle Besten eine Karte.",none:"Bei Gleichstand bekommt niemand die Karte."}[o.tie]);
  else a.push("Die Punkte werden über das ganze Spiel zusammengezählt, Karten gibt es nicht.");
 }
 if(tm)what="Ihr spielt in "+tm+" Teams, jeder tippt am eigenen Handy. "+what.replace("Du ordnest","Jeder ordnet").replace("ordnest du","ordnet jeder").replace("deinen eigenen","seinen eigenen");
 return{what:what,how:a.join(" "),end:g.charAt(0)==="n"?"Nach "+num+" gewinnt"+(tm?" das Team mit den meisten "+(o.win==="none"?"Punkten.":"Karten."):", wer die meisten "+(o.win==="none"?"Punkte":"Karten")+" hat."):tm?"Das Team, das zuerst "+num+" hat, gewinnt.":"Wer zuerst "+num+" hat, gewinnt."};
}
function modeLine(o){return modeOf(o.mode)[1]+", "+(String(o.goal).charAt(0)==="n"?goalName(o):"bis "+goalName(o))}
