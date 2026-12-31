// A MODIFYE : nimewo WhatsApp Business SYMLIB (kòd peyi + nimewo, san + ni espas), egzanp "50937000000"
var WA_NUMBER = "50938314245";
var PAGE_URL = "";

// Lyen pou achte liv la sou WhatsApp Business (katalòg oswa pwodui). Kite l vid "" pou itilize yon mesaj otomatik sou nimewo ou a.
var WA_BUY_URL = "https://wa.me/p/29926108463679652/50938314245";


// Lyen lis datant Volim 2 (kanal WhatsApp oswa fòm). Bouton an parèt sèlman pou nivo "Baz la solid". Kite l vid "" pou retire bouton an.
var WAITLIST_URL = "https://whatsapp.com/channel/0029Vb9cs1SInlqGX05xHO2k";

// AVÈTISMAN sou paj akey la (kite l vid "" pou retire l)
var AVETISMAN = "Tès sa a fèt pou moun ki deja gen yon konpetans yo idantifye, menm si yo ap kòmanse l. Si w poko chwazi youn, chwazi sa w pi pre pou w fè a anvan w kòmanse tès la.";

// Lyen fòm Google la pou ekstre gratis la (Google Forms > Voye > ikòn lyen > kopye). Kite l vid "" pou kache bouton an.
var FORM_URL = "https://forms.gle/r1pEu7irG3Gv1a4x9";
// Vèsyon entegre fòm nan (se li ki louvri nan paj la, san kite tès la). FORM_URL sèvi sèlman kòm lyen sekou.
var FORM_EMBED_URL = "https://docs.google.com/forms/d/e/1FAIpQLSejz3BBCWOKYK6-HQ6g_7_69W5ioCEOOeNky492931ya1_a6g/viewform?embedded=true";

var P = ["Konpetans","Metòd","Repitasyon","Jesyon finansye"];

// ==========================================================
// KESYON AK REPONS
// Fòma : [kesyon, poto, [repons 1, 2, 3, 4], vèsyon adapte (opsyonèl)]
// poto : 0 = Konpetans, 1 = Metòd, 2 = Repitasyon, 3 = Jesyon finansye
//
// LOJIK REPONS YO (menm echèl pou tout kesyon) :
//   repons 1 (0 pwen) = Non, mwen pa fè sa / mwen pa gen sa
//   repons 2 (1 pwen) = Pafwa, san metòd ni regilarite
//   repons 3 (2 pwen) = Pifò fwa, men pa nèt ni pa sistematik
//   repons 4 (3 pwen) = Toujou, ak yon sistèm ki klè
//
// VÈSYON ADAPTE : kèk kesyon pa fè sans si repons anvan an te di yon lòt bagay.
// Li ranplase tèks la (ak repons yo si w bay yo) selon repons yon kesyon anvan :
//   { dep: nimewo kesyon an (0 = kesyon 1), si: [repons ki aktive l (0 = repons 1)], t: nouvo tèks, o: nouvo repons }
// Si w chanje repons yon kesyon anvan, kesyon ki adapte yo repoze ankò yo otomatikman.
// ==========================================================
var Q = [
 // Kesyon 1 : tout 4 repons sipoze moun nan gen deja yon konpetans idantifye. Yo mezire sèlman ki kote l ye avè l.
 ["Ou deja idantifye yon konpetans ou ka vann. Kote w ye avè l jounen jodi a ?",0,
  ["M idantifye l, men m poko kòmanse pratike l","M pratike l pafwa, men se san yon plan","M pratike l regilyèman, men m poko vann li","M pratike l epi m deja vann li"]],

 ["Chak semèn, m planifye yon tan pou m amelyore konpetans sa a.",0,
  ["Non, m pa gen okenn tan m fikse pou sa","Pafwa, lè m gen tan","Wi, men se pa chak semèn","Wi, se chak semèn m fikse yon tan"]],

 ["M travay dapre yon woutin m tabli, pa dapre fason m santi m.",1,
  ["Non, m travay dapre fason m santi m","M gen yon woutin, men m pa solid nan swiv li","M obsede nan swiv li chak jou","M swiv li chak jou, menm lè m pa gen anvi"]],

 // Kesyon 4, 5, 6 : si kesyon 1 = repons 1, 2 oswa 3 (poko vann konpetans lan) : pa pale de kliyan, pale de nenpòt travay ou remèt
 ["M gen yon lis verifikasyon anvan m livre yon travay.",1,
  ["Non, m pa gen okenn lis","M verifye nan tèt mwen, san lis","M gen yon lis, men m pa toujou itilize l","Wi, m itilize l toutan"],
  { dep: 0, si: [0,1,2],
    t: "Anvan m remèt yon moun yon travay (pwojè, devwa, kòmand), m verifye l ak yon lis." }],

 ["M livre nan lè m di a, oswa m anonse ap gen reta anvan.",2,
  ["M livre anreta san m pa avèti","Se souvan apre reta a m pale de sa lè m ap livre","Anpil fwa m livre nan lè k te fikse a","M toujou respekte lè m, oswa m avèti anvan"],
  { dep: 0, si: [0,1,2],
    t: "Lè m pwomèt yon moun yon travay, m livre l nan dat m di a, oswa m avèti anvan." }],

 ["M konsève prèv travay mwen yo (egzanp, temwayaj, pòtfolyo).",2,
  ["Non, m pa janm konsève anyen","M gen kèk prèv, men yo gaye","M gen kèk egzanp ki òganize","M gen yon pòtfolyo ak temwayaj"],
  { dep: 0, si: [0,1,2],
    t: "M konsève prèv sa m reyalize deja (pwojè, egzanp, temwayaj, travay pou yon moun).",
    o: ["Non, m pa janm konsève anyen","M gen kèk prèv, men yo gaye","M gen kèk egzanp ki òganize","M gen yon dosye òganize ak prèv yo"] }],

 ["M konn egzakteman konbyen lajan ki rantre (salè, vant, kòb pòch, transfè) ak konbyen ki soti chak mwa.",3,
  ["Non, m pa konnen","M senpman fè yon estimasyon","M konn sa l ye, m pa bezwen ekri l","Wi, m ekri l chak mwa"]],

 ["M met yon pati nan lajan ki rantre a sou kote pou zouti ak enprevi.",3,
  ["Non, m depanse tout sa ki rantre","M met yon ti kras, pa souvan pase sa","M mete sou kote, men pa chak mwa","Wi, chak mwa, anvan m depanse"]]
];
var A = ["Pa janm","Pa souvan","Souvan","Toujou"]; // echèl jeneral si yon kesyon pa gen repons pa li

var R = [
 ["Ou gen anvi, men w poko gen yon sèvis oswa yon pwodui ki byen chita pou w vann. Pa chanje lide ankò : chwazi yon sèl konpetans k ap itil ou epi pratike l chak jou pandan 30 jou.","Prensip 1 (paj 14) ak Prensip 5 (paj 22)"],
 ["Ou ka bon, men rezilta w depann de emosyon w. Yon pwofesyonèl pa konte sou memwa l ni sou motivasyon l. Kreye yon woutin ak yon lis verifikasyon.","Prensip 3 (paj 18) ak Prensip 7 (paj 26)"],
 ["Kliyan pa tounen lè pawòl ou pa gen pwa. Kòmanse piti : anonse yon delè ou ka kenbe, avèti anvan reta a, epi kenbe prèv travay ou.","Prensip 8 (paj 28) ak Prensip 9 (paj 30)"],
 ["Revni se pa richès. Si w pa konn sa ki rantre ak sa ki soti, premye van an ap jete w. Kòmanse ak yon bidjè senp epi yon ti rezèv pou enprevi.","Prensip 6 (paj 24) ak Tèm 3 (paj 34)"]
];
var L = [
 ["Baz la frajil","Pa panike : se pwen depa w. Ou konn kote pou w kòmanse, epi sa se deja yon avantaj."],
 ["Baz la ap fòme","Ou gen yon baz, men gen twou. Yon sèl poto ki fèb ka fè tout kay la tranble."],
 ["Baz la solid","Kenbe woutin nan. Pwochen etap la se POSEDE sa w ap konstwi a. Volim 2 a poko soti : rantre nan lis datant la pou w premye moun ki okouran."]
];

var i = 0, sc = [0,0,0,0], ans = [], weak = 0, total = 0;
var $ = function(id){ return document.getElementById(id); };
var K = "symlib_dyagnostik_v3", cur = 0; // chanje v3 an v4... si w modifye kesyon yo
function save(){ try { localStorage.setItem(K, JSON.stringify({ ans: ans, i: i, s: cur })); } catch(e){} }
function show(n){ cur = n; ["s0","s1","s2"].forEach(function(s,k){ $(s).classList.toggle("hide", k !== n); }); window.scrollTo(0,0); save(); }

// ---------- Lojik kesyon adapte ----------
function bv(j){ var b = Q[j][3]; return !!(b && typeof ans[b.dep] === "number" && b.si.indexOf(ans[b.dep]) >= 0); }
function qa(j){ var q = Q[j], b = bv(j) ? q[3] : null; return { t: (b && b.t) || q[0], o: (b && b.o) || q[2] || A }; }
function nb(){ return ans.filter(function(v){ return typeof v === "number"; }).length; }
function firstOpen(){ for (var j = 0; j < Q.length; j++) if (typeof ans[j] !== "number") return j; return -1; }
function complete(){ return firstOpen() < 0; }

function pick(v){
  var before = Q.map(function(q,j){ return bv(j); });
  ans[i] = v;
  // si repons sa a chanje vèsyon yon kesyon pi devan, repons ki te la a efase pou l repoze
  for (var j = i + 1; j < Q.length; j++) if (bv(j) !== before[j]) ans[j] = undefined;
  next();
}
function next(){
  i++;
  if (i >= Q.length) { var j = firstOpen(); if (j < 0) { done(); return; } i = j; }
  ask();
}

function ask(){
  var x = qa(i);
  $("cnt").textContent = "Kesyon " + (i+1) + " sou " + Q.length;
  $("pb").style.width = (i/Q.length*100) + "%";
  $("q").textContent = x.t;
  var o = $("opts"); o.innerHTML = "";
  x.o.forEach(function(a,v){
    var b = document.createElement("button"); b.textContent = a;
    if (ans[i] === v) b.className = "sel";
    b.onclick = function(){ pick(v); };
    o.appendChild(b);
  });
  $("bk").classList.toggle("off", i === 0);
  $("fw").classList.toggle("off", typeof ans[i] !== "number");
  save();
}

function done(){
  sc = [0,0,0,0]; ans.forEach(function(v,k){ if (typeof v === "number") sc[Q[k][1]] += v; });
  total = sc.reduce(function(a,b){return a+b;},0);
  weak = 0; for (var k=1;k<4;k++) if (sc[k] < sc[weak]) weak = k;
  var lv = total <= 8 ? 0 : total <= 16 ? 1 : 2;
  $("tot").textContent = total;
  $("lvl").textContent = L[lv][0]; $("lvlt").textContent = L[lv][1];
  // Bouton lis datant Volim 2 : sèlman pou nivo "Baz la solid"
  var wl = $("wl");
  if (!wl) {
    wl = document.createElement("a"); wl.id = "wl"; wl.className = "btn main";
    wl.style.margin = "4px 0 16px"; wl.target = "_blank"; wl.rel = "noopener";
    wl.textContent = "Rantre nan lis datant la";
    $("pil").parentNode.insertBefore(wl, $("pil"));
  }
  wl.href = WAITLIST_URL;
  wl.classList.toggle("hide", lv !== 2 || !WAITLIST_URL);
  var pil = $("pil"); pil.innerHTML = "";
  P.forEach(function(n,k){
    var d = document.createElement("div"); d.className = "pil" + (k===weak ? " weak" : "");
    d.innerHTML = '<em>' + sc[k] + '/6</em><div style="height:' + Math.max(6, sc[k]/6*100) + '%"></div>' + n;
    pil.appendChild(d);
  });
  $("wk").textContent = "Mayon fèb ou : " + P[weak].toUpperCase();
  $("wkt").textContent = R[weak][0];
  $("wkp").textContent = "Bay sa yo plis atansyon : " + R[weak][1];
  var txt = "Bonjou SYMLIB ! Mwen fenk fè dyagnostik « Ki poto ki fèb nan baz ou a ? ». Nòt mwen : " + total + "/24. Mayon fèb mwen : " + P[weak] + ". Mwen vle achte liv « Pèsonn pap vin sove w (Volim 1 : KONSTWI) » a. Mèsi !";
  var base = /X/.test(WA_NUMBER) ? "https://wa.me/" : "https://wa.me/" + WA_NUMBER;
  $("wa").href = base + "?text=" + encodeURIComponent(txt);
  var buyTxt = "Bonjou SYMLIB ! Mwen vle achte liv « Pèsonn pap vin sove w (Volim 1 : KONSTWI) » a.";
  $("buywa").href = WA_BUY_URL || (base + "?text=" + encodeURIComponent(buyTxt));
  var ex = $("ekstre");
  if (ex) ex.classList.toggle("hide", !FORM_EMBED_URL);
  $("pb").style.width = "100%";
  show(2);
}

// ---------- Paj akey la ----------
if (AVETISMAN) {
  var av = document.createElement("div");
  av.className = "box"; av.id = "av";
  var avp = document.createElement("p");
  avp.style.margin = "0"; avp.textContent = AVETISMAN;
  av.appendChild(avp);
  $("s0").insertBefore(av, $("go").parentNode);
}
var rst = document.createElement("button");
rst.className = "alt hide"; rst.id = "rst";
$("go").parentNode.appendChild(rst);
function refreshStart(){
  var n = nb(), fini = complete();
  $("go").textContent = n === 0 ? "Kòmanse tès la" : fini ? "Wè rezilta m" : "Kontinye tès la";
  rst.textContent = fini ? "Refè tès la" : "Tounen nan kòmansman an";
  rst.classList.toggle("hide", n === 0);
}
function home(){ $("msg").textContent = ""; refreshStart(); show(0); }
$("go").onclick = function(){
  if (complete()) { done(); return; }
  i = nb() === 0 ? 0 : Math.min(i, Q.length - 1);
  show(1); ask();
};
rst.onclick = function(){ ans = []; i = 0; show(1); ask(); };

// Logo a klikab : retounen nan paj akey la nenpòt kote w ye
var br = document.querySelector(".brand");
br.setAttribute("role", "button"); br.setAttribute("tabindex", "0");
br.setAttribute("title", "Retounen nan paj akey la"); br.style.cursor = "pointer";
br.onclick = home;
br.onkeydown = function(e){ if (e.key === "Enter" || e.key === " ") { e.preventDefault(); home(); } };

// ---------- Fòm ekstre gratis la (nan paj la) ----------
function openForm(){
  var f = $("fmf");
  if (!f.getAttribute("src")) f.src = FORM_EMBED_URL;
  $("fmo").href = FORM_URL || FORM_EMBED_URL;
  $("fm").classList.remove("hide");
  document.body.style.overflow = "hidden";
  $("fmx").focus();
}
function closeForm(){
  $("fm").classList.add("hide");
  document.body.style.overflow = "";
}
function on(id, fn){ var el = $(id); if (el) el.onclick = fn; }
on("ekstre", openForm); on("ekstre0", openForm); on("fmx", closeForm);
document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeForm(); });

// ---------- Bouton yo ----------
$("bk").onclick = function(){ if (i > 0) { i--; ask(); } };
$("fw").onclick = function(){ if (typeof ans[i] !== "number") return; next(); };
$("bk2").onclick = function(){ i = Q.length - 1; show(1); ask(); };
$("rs").onclick = function(){ ans = []; i = 0; home(); };
$("sh").onclick = function(){
  var url = PAGE_URL || location.href.split("#")[0];
  var txt = "Mwen jwenn mayon fèb mwen nan baz mwen an : " + P[weak] + " (" + total + "/24). E ou ? Fè tès la nan 2 minit :";
  if (navigator.share) { navigator.share({ text: txt, url: url }).catch(function(){}); return; }
  try { navigator.clipboard.writeText(txt + " " + url).then(function(){ $("msg").textContent = "Mesaj la kopye. Kole l nan estati w."; }, function(){ $("msg").textContent = url; }); }
  catch(e){ $("msg").textContent = url; }
};

// ---------- Retabli pwogresyon an si paj la aktyalize ----------
(function(){
  var d = null;
  try { d = JSON.parse(localStorage.getItem(K)); } catch(e){}
  if (!d || !Array.isArray(d.ans) || d.ans.length === 0 || d.ans.length > Q.length) return;
  var arr = d.ans.map(function(v){ return v === null ? undefined : v; });
  var ok = arr.every(function(v){ return v === undefined || (typeof v === "number" && v >= 0 && v < A.length); });
  if (!ok) return;
  ans = arr;
  i = Math.min(Math.max(typeof d.i === "number" ? d.i : 0, 0), Q.length - 1);
  if (d.s === 0) { refreshStart(); show(0); return; }
  if (complete()) { done(); return; }
  show(1); ask();
})();
