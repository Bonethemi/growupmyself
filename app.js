/* Quest Life - dữ liệu trang phục & logic */
const $ = id => document.getElementById(id);
const SK = ["#ffe4cc", "#f5cfa9", "#e3ad7e", "#c98d5c", "#915c3d", "#5e3b29"];
const SLOTS = {
  hair: "Tóc",
  face: "Mặt",
  top: "Áo",
  bottom: "Quần/Váy",
  dress: "Đầm",
  shoes: "Giày",
  hat: "Mũ & Kẹp",
  glasses: "Kính",
  back: "Balo & Cánh",
  hand: "Cầm tay"
};
const RAR = ["Thường", "Hiếm", "Cao cấp", "VIP"];
const RC = ["#8a8a9a", "#2aa9c9", "#22a06b", "#a855f7"];
const PR = [25, 45, 75, 120];
const items = [];

function add(id, slot, name, r, opts = {}) {
  items.push(Object.assign({ id, slot, name, r, price: opts.price ?? PR[r] }, opts));
}

/* TÓC */
const bang = c => `<path d="M54 88C54 50 74 36 100 36C126 36 146 50 146 88C136 74 124 68 112 76C106 67 94 67 88 76C76 68 64 74 54 88Z" fill="${c}"/>`;
function hair(id, name, r, c, t, p) {
  let b = "";
  if (t === "long") b = `<path d="M50 86C48 42 70 32 100 32C130 32 152 42 150 86L158 174C138 182 118 176 100 178C82 176 62 182 42 174Z" fill="${c}"/>`;
  if (t === "twin") b = `<ellipse cx="44" cy="130" rx="16" ry="38" fill="${c}"/><ellipse cx="156" cy="130" rx="16" ry="38" fill="${c}"/>`;
  let f = bang(c);
  if (t === "bun") f += `<circle cx="100" cy="26" r="17" fill="${c}"/>`;
  if (t === "short") f += `<path d="M52 84C52 98 56 112 64 116L68 86Z" fill="${c}"/><path d="M148 84C148 98 144 112 136 116L132 86Z" fill="${c}"/>`;
  add(id, "hair", name, r, { price: p, b, f });
}
hair("h9", "Tóc dài vàng kem", 1, "#fff0be", "long", 0);
hair("h1", "Tóc bob nâu", 0, "#6b4226", "short", 0);
hair("h2", "Tóc bob đen", 0, "#25232b", "short");
hair("h3", "Tóc dài đen", 1, "#25232b", "long");
hair("h4", "Tóc dài hồng", 2, "#f59bc0", "long");
hair("h5", "Hai bím vàng", 1, "#ffe27a", "twin");
hair("h6", "Hai bím xanh", 2, "#7cc4ff", "twin");
hair("h7", "Búi đỏ", 1, "#e05249", "bun");
hair("h8", "Tóc dài bạc", 3, "#dfe5f2", "long");

/* KHUÔN MẶT */
const eye = (x, iris = "#6e5837") => `<ellipse cx="${x}" cy="98" rx="7.5" ry="10.5" fill="#2b2230" stroke="none"/><ellipse cx="${x}" cy="101" rx="5.5" ry="6.5" fill="${iris}" stroke="none"/><circle cx="${x + 2.4}" cy="94" r="2.8" fill="#fff" stroke="none"/><circle cx="${x - 2.2}" cy="102" r="1.5" fill="#fff" stroke="none"/>`;
const eyes2 = eye(79) + eye(121);
const line = (d, w = 3) => `<path d="${d}" stroke="#2b2230" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const smile = `<path d="M93 116Q100 123 107 116" stroke="#b84a42" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
function face(id, name, r, d, p) {
  add(id, "face", name, r, { price: p, d });
}
face("f1", "Mắt to dễ thương", 0, eyes2 + smile, 0);
face("f2", "Cười tít", 0, line("M72 99Q79 89 86 99") + line("M114 99Q121 89 128 99") + `<path d="M90 113Q100 127 110 113Z" fill="#c45149"/>`);
face("f3", "Nháy mắt", 0, eye(79) + line("M114 98Q121 90 128 98") + smile);
face("f4", "Ngạc nhiên", 0, `<circle cx="79" cy="98" r="7.5" fill="#2b2230" stroke="none"/><circle cx="121" cy="98" r="7.5" fill="#2b2230" stroke="none"/><circle cx="81.5" cy="95" r="2.6" fill="#fff" stroke="none"/><circle cx="123.5" cy="95" r="2.6" fill="#fff" stroke="none"/><ellipse cx="100" cy="119" rx="5.5" ry="7.5" fill="#c45149"/>`);
face("f5", "Buồn", 0, eyes2 + line("M69 86L89 90") + line("M131 86L111 90") + `<path d="M92 121Q100 113 108 121" stroke="#b84a42" stroke-width="2.8" fill="none" stroke-linecap="round"/>`);
face("f6", "Má hồng", 1, eyes2 + smile + `<ellipse cx="66" cy="113" rx="10" ry="5.5" fill="#ff8fa3" opacity=".65" stroke="none"/><ellipse cx="134" cy="113" rx="10" ry="5.5" fill="#ff8fa3" opacity=".65" stroke="none"/>`);
face("f7", "Mèo con", 1, eyes2 + line("M89 113Q94.5 120 100 113Q105.5 120 111 113", 2.5) + line("M58 104H70M58 110H70M130 104H142M130 110H142", 2));

/* ÁO */
function top(id, name, r, c, l, d, p) {
  add(id, "top", name, r, { price: p, c, l, d: d || "" });
}
top("t1", "Áo thun kem", 0, "#f7f3eb", 0, "", 0);
top("t2", "Áo thun vàng", 0, "#f7cb4d", 0, `<circle cx="100" cy="162" r="7" fill="#fff"/>`);
top("t3", "Hoodie xanh", 1, "#5b9cf6", 1, `<path d="M86 136Q100 154 114 136" fill="none" stroke="#2f6fd6" stroke-width="5"/>`);
top("t4", "Áo len sọc", 1, "#efe2cf", 1, `<path d="M78 150H122M78 166H122M78 182H122" stroke="#c95b4f" stroke-width="6"/>`);
top("t5", "Áo khoác đỏ", 2, "#e04f46", 1, `<path d="M100 134V192" stroke="#fff" stroke-width="3"/>`);
top("t6", "Áo giáp bạc", 3, "#bfc9da", 1, `<rect x="78" y="150" width="44" height="7" fill="#7b8794"/><rect x="78" y="172" width="44" height="7" fill="#7b8794"/>`);

/* QUẦN / VÁY */
function bot(id, name, r, c, k, p) {
  add(id, "bottom", name, r, { price: p, c, k });
}
bot("b1", "Quần short kem", 0, "#dfd0b5", "short", 0);
bot("b2", "Quần jean", 0, "#4979c4", "pants");
bot("b3", "Quần đen", 0, "#32323c", "pants");
bot("b4", "Chân váy hồng", 1, "#f59bc0", "skirt");
bot("b5", "Chân váy tím", 1, "#9b7be6", "skirt");

/* ĐẦM */
function dress(id, name, r, c, d, p) {
  add(id, "dress", name, r, { price: p, c, d: d || "" });
}
dress("d4", "Đầm xanh nơ bồng", 2, "#9ec5f8", `<path d="M100 144L84 136L88 154ZM100 144L116 136L112 154Z" fill="#29528a"/><circle cx="100" cy="144" r="5" fill="#29528a"/><path d="M56 168C50 184 54 202 68 206L78 184Z" fill="#fff"/><path d="M144 168C150 184 146 202 132 206L122 184Z" fill="#fff"/>`, 0);
dress("d1", "Đầm trắng", 1, "#faf7ff");
dress("d2", "Đầm chấm bi", 2, "#ff9cc2", [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${84 + (i % 3) * 16}" cy="${160 + Math.floor(i / 3) * 30}" r="4" fill="#fff"/>`).join(""));
dress("d3", "Đầm công chúa", 3, "#b496f5", `<path d="M78 150H122" stroke="#ffd34d" stroke-width="5"/><path d="M100 196l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffd34d"/>`);

/* GIÀY */
function shoe(id, name, r, c, k, p) {
  add(id, "shoes", name, r, { price: p, c, k });
}
shoe("s6", "Giày búp bê kem", 1, "#f7f1e3", "low", 0);
shoe("s7", "Giày búp bê xanh", 1, "#9ec5f8", "low");
shoe("s1", "Giày xám", 0, "#9898a8", "low");
shoe("s2", "Giày trắng", 0, "#f7f7f7", "low");
shoe("s3", "Giày đỏ", 1, "#e04f46", "low");
shoe("s4", "Bốt nâu", 1, "#855228", "boot");
shoe("s5", "Bốt đen", 2, "#2b2933", "boot");

/* MŨ & PHỤ KIỆN */
add("ha7", "hat", "Nơ xanh đậm", 0, { d: `<path d="M126 52L152 38V66ZM126 52L100 38V66Z" fill="#29528a"/><circle cx="126" cy="52" r="6.5" fill="#1d3c68"/>` });
add("ha4", "hat", "Nơ hồng", 0, { d: `<path d="M124 50L150 36V64ZM124 50L98 36V64Z" fill="#ff85b8"/><circle cx="124" cy="50" r="7" fill="#e0508a"/>` });
add("ha1", "hat", "Mũ len đỏ", 0, { d: `<path d="M54 76Q56 30 100 30Q144 30 146 76Z" fill="#e5484d"/><rect x="52" y="68" width="96" height="14" rx="7" fill="#b82f35"/><circle cx="100" cy="28" r="8" fill="#fff"/>` });
add("ha2", "hat", "Mũ rơm", 1, { d: `<ellipse cx="100" cy="66" rx="68" ry="12" fill="#e6c46a"/><path d="M60 66Q62 20 100 20Q138 20 140 66Z" fill="#f0d98a"/><rect x="62" y="54" width="76" height="9" fill="#c0392b"/>` });
add("ha3", "hat", "Tai mèo", 2, { d: `<path d="M54 66L58 22L90 46Z" fill="#3a3a48"/><path d="M146 66L142 22L110 46Z" fill="#3a3a48"/><path d="M62 52L64 34L78 46Z" fill="#ff9db8"/><path d="M138 52L136 34L122 46Z" fill="#ff9db8"/>` });
add("ha5", "hat", "Vương miện", 3, { d: `<path d="M62 56L68 28L84 46L100 22L116 46L132 28L138 56Z" fill="#ffc72c" stroke="#d99a00" stroke-width="3"/>` });
add("ha6", "hat", "Kẹp hoa", 1, { d: [0, 72, 144, 216, 288].map(a => `<ellipse cx="140" cy="48" rx="6" ry="10" fill="#ffb3c8" transform="rotate(${a} 140 48) translate(0 -9)"/>`).join("") + `<circle cx="140" cy="48" r="5" fill="#ffd34d"/>` });

add("g1", "glasses", "Kính tròn", 0, { d: `<circle cx="79" cy="98" r="14" fill="none" stroke="#3a3a48" stroke-width="3"/><circle cx="121" cy="98" r="14" fill="none" stroke="#3a3a48" stroke-width="3"/>` + line("M93 98H107", 3) });
add("g2", "glasses", "Kính râm", 1, { d: `<rect x="63" y="88" width="32" height="18" rx="6" fill="#15141b"/><rect x="105" y="88" width="32" height="18" rx="6" fill="#15141b"/><rect x="95" y="94" width="10" height="3" fill="#15141b"/>` });
add("g3", "glasses", "Kính tim", 2, { d: [79, 121].map(x => `<path d="M${x} 108C${x - 20} 94 ${x - 8} 84 ${x} 94C${x + 8} 84 ${x + 20} 94 ${x} 108Z" fill="#ff5d8f" opacity=".85"/>`).join("") });

add("k1", "back", "Balo đỏ", 1, { b: `<rect x="70" y="138" width="60" height="62" rx="16" fill="#d9433a"/><rect x="82" y="168" width="36" height="22" rx="6" fill="#b82f35"/>` });
add("k2", "back", "Cánh thiên thần", 3, { b: `<path d="M80 150Q20 100 14 170Q40 160 52 190Q60 170 82 180Z" fill="#fff" stroke="#cfd6e6" stroke-width="3"/><path d="M120 150Q180 100 186 170Q160 160 148 190Q140 170 118 180Z" fill="#fff" stroke="#cfd6e6" stroke-width="3"/>` });
add("k3", "back", "Áo choàng tím", 2, { b: `<path d="M76 138H124L150 250H50Z" fill="#7a4fd6"/>` });

add("m1", "hand", "Bóng bay", 1, { d: `<path d="M132 192Q150 150 148 96" stroke="#555" stroke-width="2" fill="none"/><ellipse cx="148" cy="76" rx="20" ry="24" fill="#ff5d6c"/>` });
add("m2", "hand", "Bông hoa", 0, { d: `<path d="M132 192L138 150" stroke="#3a9d5d" stroke-width="4"/>` + [0, 72, 144, 216, 288].map(a => `<ellipse cx="138" cy="142" rx="7" ry="11" fill="#ff8fb5" transform="rotate(${a} 138 142) translate(0 -9)"/>`).join("") + `<circle cx="138" cy="142" r="6" fill="#ffd34d"/>` });
add("m3", "hand", "Kiếm gỗ", 1, { d: `<rect x="130" y="130" width="7" height="66" rx="3" fill="#c9a06b"/><rect x="122" y="176" width="23" height="7" rx="3" fill="#7a4a21"/>` });
add("m4", "hand", "Kem ốc quế", 0, { d: `<path d="M126 150L138 150L132 192Z" fill="#e0a64a"/><circle cx="132" cy="144" r="13" fill="#ffb3c8"/><circle cx="132" cy="130" r="9" fill="#fff"/>` });

const imgTag = it => `<image href="${it.img}" x="0" y="0" width="200" height="300"/>`;
items.forEach(it => {
  if (!it.img) return;
  const m = imgTag(it);
  if (it.slot === "hair") { it.b = ""; it.f = m; }
  else if (it.slot === "back") it.b = m;
  else if (["face", "hat", "glasses", "hand"].includes(it.slot)) it.d = m;
});

const getItem = id => items.find(i => i.id === id);

function buildSvg(eq, vb, skinIdx) {
  const g = s => eq[s] && getItem(eq[s]);
  const sk = SK[skinIdx || 0];
  const T = g("top"), B = g("bottom"), D = g("dress"), SH = g("shoes");
  let o = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb || "0 0 200 300"}"><g stroke="#4b3b52" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">`;
  [g("back"), g("hair")].forEach(i => { if (i && i.b) o += i.b; });
  o += `<rect x="83" y="190" width="16" height="60" rx="8" fill="${sk}"/><rect x="101" y="190" width="16" height="60" rx="8" fill="${sk}"/>`;
  if (B && B.img && !D) o += imgTag(B);
  else if (B && !D) {
    if (B.k === "pants") o += `<rect x="83" y="190" width="16" height="58" rx="8" fill="${B.c}"/><rect x="101" y="190" width="16" height="58" rx="8" fill="${B.c}"/>`;
    if (B.k === "short") o += `<rect x="81" y="188" width="19" height="26" rx="6" fill="${B.c}"/><rect x="100" y="188" width="19" height="26" rx="6" fill="${B.c}"/>`;
    if (B.k === "skirt") o += `<path d="M78 184H122L138 226Q100 234 62 226Z" fill="${B.c}"/>`;
  }
  if (SH && SH.img) o += imgTag(SH);
  else if (SH) {
    const h = SH.k === "boot" ? 24 : 10;
    const y = SH.k === "boot" ? 232 : 244;
    o += `<rect x="80" y="${y}" width="20" height="${h}" rx="7" fill="${SH.c}"/><rect x="100" y="${y}" width="20" height="${h}" rx="7" fill="${SH.c}"/><ellipse cx="88" cy="254" rx="15" ry="8" fill="${SH.c}"/><ellipse cx="112" cy="254" rx="15" ry="8" fill="${SH.c}"/>`;
  }
  o += `<rect x="63" y="142" width="16" height="48" rx="8" fill="${sk}"/><rect x="121" y="142" width="16" height="48" rx="8" fill="${sk}"/>`;
  if (g("hand")) o += g("hand").d;
  if (D && D.img) o += imgTag(D);
  else if (D) {
    o += `<path d="M78 134H122L146 234Q100 246 54 234Z" fill="${D.c}"/>` + D.d;
    o += `<rect x="63" y="140" width="16" height="20" rx="8" fill="${D.c}"/><rect x="121" y="140" width="16" height="20" rx="8" fill="${D.c}"/>`;
  } else if (T && T.img) o += imgTag(T);
  else if (T) {
    const L = T.l ? 48 : 22;
    o += `<rect x="63" y="140" width="16" height="${L}" rx="8" fill="${T.c}"/><rect x="121" y="140" width="16" height="${L}" rx="8" fill="${T.c}"/>`;
    o += `<rect x="78" y="134" width="44" height="58" rx="14" fill="${T.c}"/>` + T.d;
  }
  o += `<circle cx="100" cy="88" r="52" fill="${sk}"/><circle cx="49" cy="94" r="7.5" fill="${sk}"/><circle cx="151" cy="94" r="7.5" fill="${sk}"/><ellipse cx="66" cy="113" rx="9" ry="5" fill="#ff9fb0" opacity=".55" stroke="none"/><ellipse cx="134" cy="113" rx="9" ry="5" fill="#ff9fb0" opacity=".55" stroke="none"/><path d="M64 56Q80 40 98 40" stroke="#fff" stroke-width="4" opacity=".45" fill="none"/>`;
  [g("hair") && g("hair").f, g("face") && g("face").d, g("glasses") && g("glasses").d, g("hat") && g("hat").d].forEach(s => { if (s) o += s; });
  return o + "</g></svg>";
}

const VB = { hair: "28 8 144 140", face: "42 44 116 105", hat: "28 0 144 140", glasses: "50 60 100 70", top: "45 120 110 90", dress: "40 120 120 130", bottom: "50 170 100 80", shoes: "60 220 80 50", back: "0 20 200 240", hand: "100 60 80 150" };
const makeIcon = it => buildSvg(Object.assign({ hair: "h9", face: "f1" }, { [it.slot]: it.id }), VB[it.slot], 0);

const KEY = "questlife-v2";
const BASE = { hair: "h9", face: "f1", dress: "d4", shoes: "s6" };
let S = { quests: [], pts: 0, xp: 0, owned: [], eq: Object.assign({}, BASE), skin: 0 };
let cat = "hair", mode = "shop";

try {
  const raw = localStorage.getItem(KEY);
  if (raw) S = Object.assign(S, JSON.parse(raw));
} catch (e) {}

const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
};
const own = it => it.price === 0 || S.owned.includes(it.id);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

let tt;
const toast = m => {
  const t = $("toast");
  t.textContent = m;
  t.className = "toast s";
  clearTimeout(tt);
  tt = setTimeout(() => { t.className = "toast"; }, 1800);
};

function equip(it) {
  if (S.eq[it.slot] === it.id && !["hair", "face", "shoes"].includes(it.slot)) {
    delete S.eq[it.slot];
    return;
  }
  S.eq[it.slot] = it.id;
  if (it.slot === "dress") { delete S.eq.top; delete S.eq.bottom; }
  if (it.slot === "top" || it.slot === "bottom") delete S.eq.dress;
}

function render() {
  $("char").innerHTML = buildSvg(S.eq, null, S.skin);
  $("pts").textContent = S.pts;
  $("lv").textContent = Math.floor(S.xp / 100) + 1;
  $("xp").textContent = S.xp % 100;
  $("xpb").style.width = (S.xp % 100) + "%";
  $("skins").innerHTML = SK.map((c, i) => `<b data-k="${i}" class="${i === S.skin ? "on" : ""}" style="background:${c}"></b>`).join("");
  $("ql").innerHTML = S.quests.length
    ? S.quests.map((q, i) => `<div class="q${q.done ? " d" : ""}"><button class="chk" data-c="${i}">${q.done ? "✓" : ""}</button><span class="n">${esc(q.name)}</span><span class="p">+${q.pts} 🪙</span><button class="x" data-x="${i}">✕</button></div>`).join("")
    : '<div class="empty">Chưa có nhiệm vụ. Hãy tự đặt cho mình nhiệm vụ đầu tiên nhé ✨</div>';
  $("chips").innerHTML = Object.keys(SLOTS).map(k => `<button data-s="${k}" class="${k === cat ? "on" : ""}">${SLOTS[k]}</button>`).join("");
  let list = items.filter(i => i.slot === cat);
  if (mode === "inv") list = list.filter(own);
  $("grid").innerHTML = list.length
    ? list.map(it => {
        const o = own(it), on = S.eq[it.slot] === it.id;
        const btn = o
          ? `<button data-e="${it.id}">${on ? "Đang mặc" : "Mặc vào"}</button>`
          : `<button data-b="${it.id}" ${S.pts < it.price ? "disabled" : ""}>🪙 ${it.price}</button>`;
        return `<div class="it${on ? " eq" : ""}">${makeIcon(it)}<b>${it.name}</b><small style="color:${RC[it.r]}">${RAR[it.r]}</small>${btn}</div>`;
      }).join("")
    : '<div class="empty">Chưa có món nào trong mục này.</div>';
  save();
}

function tab(n) {
  $("v1").hidden = n !== 1;
  $("v2").hidden = n === 1;
  mode = n === 3 ? "inv" : "shop";
  [1, 2, 3].forEach(k => { $("t" + k).className = k === n ? "on" : ""; });
  render();
}
[1, 2, 3].forEach(k => { $("t" + k).onclick = () => tab(k); });

function addQ() {
  const n = $("qn").value.trim();
  const p = Math.max(1, Math.min(999, parseInt($("qp").value, 10) || 1));
  if (!n) return;
  S.quests.unshift({ name: n, pts: p, done: false });
  $("qn").value = "";
  render();
}
$("qa").onclick = addQ;
$("qn").onkeydown = e => { if (e.key === "Enter") addQ(); };

$("ql").onclick = e => {
  const c = e.target.closest("[data-c]"), x = e.target.closest("[data-x]");
  if (c) {
    const q = S.quests[c.dataset.c];
    if (!q.done) { q.done = true; S.pts += q.pts; S.xp += q.pts; toast(`+${q.pts} xu! Làm tốt lắm 🎉`); }
    else { q.done = false; S.pts = Math.max(0, S.pts - q.pts); S.xp = Math.max(0, S.xp - q.pts); }
    render();
  }
  if (x) { S.quests.splice(x.dataset.x, 1); render(); }
};

$("chips").onclick = e => { const b = e.target.closest("[data-s]"); if (b) { cat = b.dataset.s; render(); } };
$("grid").onclick = e => {
  const b = e.target.closest("[data-b]"), q = e.target.closest("[data-e]");
  if (b) {
    const it = getItem(b.dataset.b);
    if (!it || S.pts < it.price) return;
    S.pts -= it.price;
    S.owned.push(it.id);
    equip(it);
    toast(`Đã mua ${it.name} ✨`);
    render();
  }
  if (q) {
    const it = getItem(q.dataset.e);
    if (it) { equip(it); render(); }
  }
};
$("skins").onclick = e => { const b = e.target.closest("[data-k]"); if (b) { S.skin = +b.dataset.k; render(); } };
$("reset").onclick = () => { S.eq = Object.assign({}, BASE); render(); };
$("wipe").onclick = () => {
  if (confirm("Xóa toàn bộ nhiệm vụ, xu và đồ đã mua?")) {
    S = { quests: [], pts: 0, xp: 0, owned: [], eq: Object.assign({}, BASE), skin: 0 };
    render();
  }
};
$("dl").onclick = () => {
  const svgEl = $("char").firstElementChild;
  if (!svgEl) return;
  const s = new XMLSerializer().serializeToString(svgEl);
  const im = new Image();
  im.onload = () => {
    const c = document.createElement("canvas");
    c.width = 400;
    c.height = 600;
    const x = c.getContext("2d");
    x.fillStyle = "#eaf5ff";
    x.fillRect(0, 0, 400, 600);
    x.drawImage(im, 0, 0, 400, 600);
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "nhan-vat.png";
    a.click();
  };
  im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
};

render();
