/* ===== Quest Life: dữ liệu trang phục + logic ===== */
const $=id=>document.getElementById(id);
const SK=["#ffe0c7","#f3c9a5","#e0a97c","#c68a5a","#8d5a3b","#5b3a29"];
const SLOTS={hair:"Tóc",face:"Mặt",top:"Áo",bottom:"Quần/Váy",dress:"Đầm",shoes:"Giày",hat:"Mũ & Kẹp",glasses:"Kính",back:"Balo & Cánh",hand:"Cầm tay"};
const RAR=["Thường","Hiếm","Cao cấp","VIP"],RC=["#8a8a9a","#2aa9c9","#22a06b","#a855f7"],PR=[25,45,75,120];
const items=[];
// add(id, ô, tên, độ hiếm 0-3, {price, ...dữ liệu vẽ})  → price:0 = đồ miễn phí có sẵn
const add=(id,slot,name,r,o)=>items.push(Object.assign({id,slot,name,r,price:PR[r]},o));

/* TÓC */
const FR=c=>`<path d="M52 86Q50 34 100 34Q150 34 148 86Q130 58 100 62Q70 58 52 86Z" fill="${c}"/>`;
const hair=(id,name,r,c,t,p)=>add(id,"hair",name,r,{price:p,
 b:t=="long"?`<path d="M48 92Q44 36 100 34Q156 36 152 92L158 172Q100 186 42 172Z" fill="${c}"/>`:t=="twin"?`<ellipse cx="46" cy="132" rx="15" ry="36" fill="${c}"/><ellipse cx="154" cy="132" rx="15" ry="36" fill="${c}"/>`:"",
 f:FR(c)+(t=="bun"?`<circle cx="100" cy="28" r="17" fill="${c}"/>`:"")+(t=="short"?`<ellipse cx="54" cy="94" rx="8" ry="16" fill="${c}"/><ellipse cx="146" cy="94" rx="8" ry="16" fill="${c}"/>`:"")});
hair("h1","Tóc ngắn nâu",0,"#6b4226","short",0);
hair("h2","Tóc ngắn đen",0,"#25232b","short");
hair("h3","Tóc dài đen",1,"#25232b","long");
hair("h4","Tóc dài hồng",2,"#f08bb4","long");
hair("h5","Hai bím vàng",1,"#f2c94c","twin");
hair("h6","Hai bím xanh",2,"#4aa8ff","twin");
hair("h7","Búi đỏ",1,"#d9433a","bun");
hair("h8","Tóc dài bạc",3,"#d5d9e6","long");

/* KHUÔN MẶT / BIỂU CẢM */
const EY=x=>`<ellipse cx="${x}" cy="98" rx="6.5" ry="8.5" fill="#2b2230" stroke="none"/><circle cx="${x+2}" cy="94" r="2.6" fill="#fff" stroke="none"/><circle cx="${x-2}" cy="102" r="1.3" fill="#fff" stroke="none"/>`;
const E=EY(80)+EY(120);
const ST=(d,w=3)=>`<path d="${d}" stroke="#2b2230" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const MS=`<path d="M90 114Q100 124 110 114" stroke="#b5483f" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const face=(id,name,r,d,p)=>add(id,"face",name,r,{price:p,d});
face("f1","Cười nhẹ",0,E+MS,0);
face("f2","Cười tít",0,ST("M73 100Q80 90 87 100")+ST("M113 100Q120 90 127 100")+`<path d="M88 112Q100 128 112 112Z" fill="#b5483f"/>`);
face("f3","Nháy mắt",0,EY(80)+ST("M113 99Q120 91 127 99")+MS);
face("f4","Ngạc nhiên",0,`<circle cx="80" cy="98" r="7" fill="#2b2230" stroke="none"/><circle cx="120" cy="98" r="7" fill="#2b2230" stroke="none"/><circle cx="82" cy="95" r="2.4" fill="#fff" stroke="none"/><circle cx="122" cy="95" r="2.4" fill="#fff" stroke="none"/><ellipse cx="100" cy="118" rx="6" ry="8" fill="#b5483f"/>`);
face("f5","Buồn",0,E+ST("M70 86L90 90")+ST("M130 86L110 90")+`<path d="M90 120Q100 111 110 120" stroke="#b5483f" stroke-width="3" fill="none" stroke-linecap="round"/>`);
face("f6","Má hồng",1,E+MS+`<ellipse cx="68" cy="112" rx="9" ry="5" fill="#ff8fa3" opacity=".6"/><ellipse cx="132" cy="112" rx="9" ry="5" fill="#ff8fa3" opacity=".6"/>`);
face("f7","Mèo con",1,E+ST("M88 112Q94 120 100 112Q106 120 112 112",2.5)+ST("M60 104H72M60 110H72M128 104H140M128 110H140",2));

/* ÁO: c = màu, l = tay dài, d = họa tiết */
const top=(id,name,r,c,l,d,p)=>add(id,"top",name,r,{price:p,c,l,d:d||""});
top("t1","Áo thun trắng",0,"#f2f0f7",0,"",0);
top("t2","Áo thun vàng",0,"#f5c542",0,`<circle cx="100" cy="162" r="7" fill="#fff"/>`);
top("t3","Hoodie xanh",1,"#3b82f6",1,`<path d="M86 136Q100 154 114 136" fill="none" stroke="#1d4ed8" stroke-width="5"/>`);
top("t4","Áo len sọc",1,"#e8d9c4",1,`<path d="M78 150H122M78 166H122M78 182H122" stroke="#c0564a" stroke-width="6"/>`);
top("t5","Áo khoác đỏ",2,"#d9433a",1,`<path d="M100 134V192" stroke="#fff" stroke-width="3"/>`);
top("t6","Áo giáp bạc",3,"#b5bfd0",1,`<rect x="78" y="150" width="44" height="7" fill="#7b8794"/><rect x="78" y="172" width="44" height="7" fill="#7b8794"/>`);

/* QUẦN / VÁY: k = pants | short | skirt */
const bot=(id,name,r,c,k,p)=>add(id,"bottom",name,r,{price:p,c,k});
bot("b1","Quần short be",0,"#cdb892","short",0);
bot("b2","Quần jean",0,"#2f5da8","pants");
bot("b3","Quần đen",0,"#2d2d35","pants");
bot("b4","Chân váy hồng",1,"#f08bb4","skirt");
bot("b5","Chân váy tím",1,"#8b6bd9","skirt");

/* ĐẦM */
const dress=(id,name,r,c,d)=>add(id,"dress",name,r,{c,d:d||""});
dress("d1","Đầm trắng",1,"#f7f4ff");
dress("d2","Đầm chấm bi",2,"#ff8fb5",[0,1,2,3,4,5].map(i=>`<circle cx="${84+(i%3)*16}" cy="${160+Math.floor(i/3)*30}" r="4" fill="#fff"/>`).join(""));
dress("d3","Đầm công chúa",3,"#a98cf0",`<path d="M78 150H122" stroke="#ffd34d" stroke-width="5"/><path d="M100 196l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffd34d"/>`);

/* GIÀY: k = low | boot */
const shoe=(id,name,r,c,k,p)=>add(id,"shoes",name,r,{price:p,c,k});
shoe("s1","Giày xám",0,"#8a8a9a","low",0);
shoe("s2","Giày trắng",0,"#f4f4f4","low");
shoe("s3","Giày đỏ",1,"#d9433a","low");
shoe("s4","Bốt nâu",1,"#7a4a21","boot");
shoe("s5","Bốt đen",2,"#25232b","boot");

/* MŨ & KẸP */
add("ha1","hat","Mũ len đỏ",0,{d:`<path d="M54 76Q56 30 100 30Q144 30 146 76Z" fill="#e5484d"/><rect x="52" y="68" width="96" height="14" rx="7" fill="#b82f35"/><circle cx="100" cy="28" r="8" fill="#fff"/>`});
add("ha2","hat","Mũ rơm",1,{d:`<ellipse cx="100" cy="66" rx="68" ry="12" fill="#e6c46a"/><path d="M60 66Q62 20 100 20Q138 20 140 66Z" fill="#f0d98a"/><rect x="62" y="54" width="76" height="9" fill="#c0392b"/>`});
add("ha3","hat","Tai mèo",2,{d:`<path d="M54 66L58 22L90 46Z" fill="#3a3a48"/><path d="M146 66L142 22L110 46Z" fill="#3a3a48"/><path d="M62 52L64 34L78 46Z" fill="#ff9db8"/><path d="M138 52L136 34L122 46Z" fill="#ff9db8"/>`});
add("ha4","hat","Nơ hồng",0,{d:`<path d="M124 50L150 36V64ZM124 50L98 36V64Z" fill="#ff7eb3"/><circle cx="124" cy="50" r="7" fill="#e0508a"/>`});
add("ha5","hat","Vương miện",3,{d:`<path d="M62 56L68 28L84 46L100 22L116 46L132 28L138 56Z" fill="#ffc72c" stroke="#d99a00" stroke-width="3"/>`});
add("ha6","hat","Kẹp hoa",1,{d:[0,72,144,216,288].map(a=>`<ellipse cx="140" cy="48" rx="6" ry="10" fill="#ffb3c8" transform="rotate(${a} 140 48) translate(0 -9)"/>`).join("")+`<circle cx="140" cy="48" r="5" fill="#ffd34d"/>`});

/* KÍNH */
add("g1","glasses","Kính tròn",0,{d:`<circle cx="80" cy="98" r="14" fill="none" stroke="#3a3a48" stroke-width="3"/><circle cx="120" cy="98" r="14" fill="none" stroke="#3a3a48" stroke-width="3"/>`+ST("M94 98H106",3)});
add("g2","glasses","Kính râm",1,{d:`<rect x="64" y="88" width="32" height="18" rx="6" fill="#15141b"/><rect x="104" y="88" width="32" height="18" rx="6" fill="#15141b"/><rect x="96" y="94" width="8" height="3" fill="#15141b"/>`});
add("g3","glasses","Kính tim",2,{d:[80,120].map(x=>`<path d="M${x} 108C${x-20} 94 ${x-8} 84 ${x} 94C${x+8} 84 ${x+20} 94 ${x} 108Z" fill="#ff5d8f" opacity=".85"/>`).join("")});

/* BALO & CÁNH (vẽ phía sau người) */
add("k1","back","Balo đỏ",1,{b:`<rect x="70" y="138" width="60" height="62" rx="16" fill="#d9433a"/><rect x="82" y="168" width="36" height="22" rx="6" fill="#b82f35"/>`});
add("k2","back","Cánh thiên thần",3,{b:`<path d="M80 150Q20 100 14 170Q40 160 52 190Q60 170 82 180Z" fill="#fff" stroke="#cfd6e6" stroke-width="3"/><path d="M120 150Q180 100 186 170Q160 160 148 190Q140 170 118 180Z" fill="#fff" stroke="#cfd6e6" stroke-width="3"/>`});
add("k3","back","Áo choàng tím",2,{b:`<path d="M76 138H124L150 250H50Z" fill="#7a4fd6"/>`});

/* CẦM TAY (tay phải của nhân vật) */
add("m1","hand","Bóng bay",1,{d:`<path d="M132 192Q150 150 148 96" stroke="#555" stroke-width="2" fill="none"/><ellipse cx="148" cy="76" rx="20" ry="24" fill="#ff5d6c"/>`});
add("m2","hand","Bông hoa",0,{d:`<path d="M132 192L138 150" stroke="#3a9d5d" stroke-width="4"/>`+[0,72,144,216,288].map(a=>`<ellipse cx="138" cy="142" rx="7" ry="11" fill="#ff8fb5" transform="rotate(${a} 138 142) translate(0 -9)"/>`).join("")+`<circle cx="138" cy="142" r="6" fill="#ffd34d"/>`});
add("m3","hand","Kiếm gỗ",1,{d:`<rect x="130" y="130" width="7" height="66" rx="3" fill="#c9a06b"/><rect x="122" y="176" width="23" height="7" rx="3" fill="#7a4a21"/>`});
add("m4","hand","Kem ốc quế",0,{d:`<path d="M126 150L138 150L132 192Z" fill="#e0a64a"/><circle cx="132" cy="144" r="13" fill="#ffb3c8"/><circle cx="132" cy="130" r="9" fill="#fff"/>`});

/* ===== ẢNH PNG RIÊNG (tuỳ chọn): add("x1","top","Tên",2,{img:"img/ao1.png"}) ===== */
const IM=i=>`<image href="${i.img}" x="0" y="0" width="200" height="300"/>`;
items.forEach(it=>{if(!it.img)return;const m=IM(it);
 if(it.slot=="hair"){it.b="";it.f=m}else if(it.slot=="back")it.b=m;else if(["face","hat","glasses","hand"].includes(it.slot))it.d=m});
/* ===== VẼ NHÂN VẬT ===== */
const get=id=>items.find(i=>i.id===id);
const darken=c=>c; // chỗ để bạn mở rộng
function svg(eq,vb,skin){
  const g=s=>eq[s]&&get(eq[s]),sk=SK[skin||0];
  const T=g("top"),B=g("bottom"),D=g("dress"),SH=g("shoes");
  let o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb||"0 0 200 300"}"><g stroke="#4b3b52" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">`;
  [g("back"),g("hair")].forEach(i=>{if(i&&i.b)o+=i.b});
  o+=`<rect x="82" y="188" width="17" height="62" rx="8" fill="${sk}"/><rect x="101" y="188" width="17" height="62" rx="8" fill="${sk}"/>`;
  if(B&&B.img&&!D)o+=IM(B);else if(B&&!D){
    if(B.k=="pants")o+=`<rect x="82" y="188" width="17" height="60" rx="8" fill="${B.c}"/><rect x="101" y="188" width="17" height="60" rx="8" fill="${B.c}"/>`;
    if(B.k=="short")o+=`<rect x="80" y="186" width="20" height="28" rx="6" fill="${B.c}"/><rect x="100" y="186" width="20" height="28" rx="6" fill="${B.c}"/>`;
    if(B.k=="skirt")o+=`<path d="M78 184H122L138 226Q100 234 62 226Z" fill="${B.c}"/>`;
  }
  if(SH&&SH.img)o+=IM(SH);else if(SH){
    const h=SH.k=="boot"?24:10,y=SH.k=="boot"?232:244;
    o+=`<rect x="79" y="${y}" width="22" height="${h}" rx="7" fill="${SH.c}"/><rect x="99" y="${y}" width="22" height="${h}" rx="7" fill="${SH.c}"/><ellipse cx="88" cy="254" rx="15" ry="8" fill="${SH.c}"/><ellipse cx="112" cy="254" rx="15" ry="8" fill="${SH.c}"/>`;
  }
  o+=`<rect x="62" y="140" width="17" height="50" rx="8" fill="${sk}"/><rect x="121" y="140" width="17" height="50" rx="8" fill="${sk}"/>`;
  if(g("hand"))o+=g("hand").d;
  if(D&&D.img)o+=IM(D);
  else if(D){
    o+=`<path d="M78 134H122L146 234Q100 246 54 234Z" fill="${D.c}"/>`+D.d;
    o+=`<rect x="62" y="138" width="17" height="20" rx="8" fill="${D.c}"/><rect x="121" y="138" width="17" height="20" rx="8" fill="${D.c}"/>`;
  }else if(T&&T.img){o+=IM(T)}else if(T){
    const L=T.l?50:22;
    o+=`<rect x="62" y="138" width="17" height="${L}" rx="8" fill="${T.c}"/><rect x="121" y="138" width="17" height="${L}" rx="8" fill="${T.c}"/>`;
    o+=`<rect x="78" y="134" width="44" height="58" rx="14" fill="${T.c}"/>`+T.d;
  }
  o+=`<circle cx="100" cy="90" r="48" fill="${sk}"/><circle cx="52" cy="96" r="7" fill="${sk}"/><circle cx="148" cy="96" r="7" fill="${sk}"/><ellipse cx="68" cy="113" rx="8" ry="4.5" fill="#ff9fb0" opacity=".55" stroke="none"/><ellipse cx="132" cy="113" rx="8" ry="4.5" fill="#ff9fb0" opacity=".55" stroke="none"/><path d="M66 62Q80 46 98 46" stroke="#fff" stroke-width="4" opacity=".45" fill="none"/>`;
  [g("hair")&&g("hair").f,g("face")&&g("face").d,g("glasses")&&g("glasses").d,g("hat")&&g("hat").d].forEach(s=>{if(s)o+=s});
  return o+"</g></svg>";
}
const VB={hair:"30 10 140 140",face:"40 40 120 110",hat:"30 0 140 140",glasses:"50 60 100 70",top:"45 120 110 90",dress:"40 120 120 130",bottom:"50 170 100 80",shoes:"60 220 80 50",back:"0 20 200 240",hand:"100 60 80 150"};
const icon=it=>svg(Object.assign({hair:"h1",face:"f1"},{[it.slot]:it.id}),VB[it.slot],0);

/* ===== TRẠNG THÁI ===== */
const KEY="questlife-v2",BASE={hair:"h1",face:"f1",top:"t1",bottom:"b1",shoes:"s1"};
let S={quests:[],pts:0,xp:0,owned:[],eq:Object.assign({},BASE),skin:1},cat="hair",mode="shop";
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const own=it=>it.price===0||S.owned.includes(it.id);
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let tt;const toast=m=>{const t=$("toast");t.textContent=m;t.className="toast s";clearTimeout(tt);tt=setTimeout(()=>t.className="toast",1800)};
function equip(it){
  if(S.eq[it.slot]===it.id&&!["hair","face","shoes"].includes(it.slot)){delete S.eq[it.slot];return}
  S.eq[it.slot]=it.id;
  if(it.slot=="dress"){delete S.eq.top;delete S.eq.bottom}
  if(it.slot=="top"||it.slot=="bottom")delete S.eq.dress;
}

/* ===== GIAO DIỆN ===== */
function render(){
  $("char").innerHTML=svg(S.eq,null,S.skin);
  $("pts").textContent=S.pts;$("lv").textContent=Math.floor(S.xp/100)+1;$("xp").textContent=S.xp%100;$("xpb").style.width=(S.xp%100)+"%";
  $("skins").innerHTML=SK.map((c,i)=>`<b data-k="${i}" class="${i==S.skin?"on":""}" style="background:${c}"></b>`).join("");
  $("ql").innerHTML=S.quests.length?S.quests.map((q,i)=>`<div class="q${q.done?" d":""}"><button class="chk" data-c="${i}">${q.done?"✓":""}</button><span class="n">${esc(q.name)}</span><span class="p">+${q.pts} 🪙</span><button class="x" data-x="${i}">✕</button></div>`).join(""):'<div class="empty">Chưa có nhiệm vụ. Hãy tự đặt cho mình nhiệm vụ đầu tiên nhé ✨</div>';
  $("chips").innerHTML=Object.keys(SLOTS).map(k=>`<button data-s="${k}" class="${k==cat?"on":""}">${SLOTS[k]}</button>`).join("");
  let list=items.filter(i=>i.slot==cat);
  if(mode=="inv")list=list.filter(own);
  $("grid").innerHTML=list.length?list.map(it=>{
    const o=own(it),on=S.eq[it.slot]===it.id;
    const btn=o?`<button data-e="${it.id}">${on?"Đang mặc":"Mặc vào"}</button>`:`<button data-b="${it.id}" ${S.pts<it.price?"disabled":""}>🪙 ${it.price}</button>`;
    return `<div class="it${on?" eq":""}">${icon(it)}<b>${it.name}</b><small style="color:${RC[it.r]}">${RAR[it.r]}</small>${btn}</div>`}).join(""):'<div class="empty">Chưa có món nào trong mục này.</div>';
  save();
}
function tab(n){$("v1").hidden=n!=1;$("v2").hidden=n==1;mode=n==3?"inv":"shop";[1,2,3].forEach(k=>$("t"+k).className=k==n?"on":"");render()}
[1,2,3].forEach(k=>$("t"+k).onclick=()=>tab(k));
function addQ(){const n=$("qn").value.trim(),p=Math.max(1,Math.min(999,parseInt($("qp").value)||1));if(!n)return;S.quests.unshift({name:n,pts:p,done:false});$("qn").value="";render()}
$("qa").onclick=addQ;$("qn").onkeydown=e=>{if(e.key=="Enter")addQ()};
$("ql").onclick=e=>{
  const c=e.target.closest("[data-c]"),x=e.target.closest("[data-x]");
  if(c){const q=S.quests[c.dataset.c];
    if(!q.done){q.done=true;S.pts+=q.pts;S.xp+=q.pts;toast(`+${q.pts} xu! Làm tốt lắm 🎉`)}
    else{q.done=false;S.pts=Math.max(0,S.pts-q.pts);S.xp=Math.max(0,S.xp-q.pts)}render()}
  if(x){S.quests.splice(x.dataset.x,1);render()}
};
$("chips").onclick=e=>{const b=e.target.closest("[data-s]");if(b){cat=b.dataset.s;render()}};
$("grid").onclick=e=>{
  const b=e.target.closest("[data-b]"),q=e.target.closest("[data-e]");
  if(b){const it=get(b.dataset.b);if(S.pts<it.price)return;S.pts-=it.price;S.owned.push(it.id);equip(it);toast(`Đã mua ${it.name} ✨`);render()}
  if(q){equip(get(q.dataset.e));render()}
};
$("skins").onclick=e=>{const b=e.target.closest("[data-k]");if(b){S.skin=+b.dataset.k;render()}};
$("reset").onclick=()=>{S.eq=Object.assign({},BASE);render()};
$("wipe").onclick=()=>{if(confirm("Xóa toàn bộ nhiệm vụ, xu và đồ đã mua?")){S={quests:[],pts:0,xp:0,owned:[],eq:Object.assign({},BASE),skin:1};render()}};
$("dl").onclick=()=>{
  const s=new XMLSerializer().serializeToString($("char").firstChild),im=new Image();
  im.onload=()=>{const c=document.createElement("canvas");c.width=400;c.height=600;const x=c.getContext("2d");x.fillStyle="#eaf5ff";x.fillRect(0,0,400,600);x.drawImage(im,0,0,400,600);const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="nhan-vat.png";a.click()};
  im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
};
render();
