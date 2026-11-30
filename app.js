(function () {
  function byId(id) {
    return document.getElementById(id);
  }

  var SKINS = ["#ffe4cc", "#f5cfa9", "#e3ad7e", "#c98d5c", "#915c3d", "#5e3b29"];
  var SLOTS = {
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
  var RAR = ["Thường", "Hiếm", "Cao cấp", "VIP"];
  var RC = ["#8a8a9a", "#2aa9c9", "#22a06b", "#a855f7"];
  var PR = [25, 45, 75, 120];
  var items = [];

  function addItem(id, slot, name, rarity, extra) {
    var obj = extra || {};
    items.push({
      id: id,
      slot: slot,
      name: name,
      r: rarity,
      price: typeof obj.price === "number" ? obj.price : PR[rarity],
      b: obj.b || "",
      f: obj.f || "",
      d: obj.d || "",
      c: obj.c || "",
      l: obj.l || 0,
      k: obj.k || ""
    });
  }

  function addHair(id, name, rarity, color, styleType, price) {
    var bang = '<path d="M54 88C54 50 74 36 100 36C126 36 146 50 146 88C136 74 124 68 112 76C106 67 94 67 88 76C76 68 64 74 54 88Z" fill="' + color + '"/>';
    var backSvg = "";
    var frontSvg = bang;

    if (styleType === "long") {
      backSvg = '<path d="M50 86C48 42 70 32 100 32C130 32 152 42 150 86L158 174C138 182 118 176 100 178C82 176 62 182 42 174Z" fill="' + color + '"/>';
    } else if (styleType === "twin") {
      backSvg = '<ellipse cx="44" cy="130" rx="16" ry="38" fill="' + color + '"/><ellipse cx="156" cy="130" rx="16" ry="38" fill="' + color + '"/>';
    }

    if (styleType === "bun") {
      frontSvg += '<circle cx="100" cy="26" r="17" fill="' + color + '"/>';
    } else if (styleType === "short") {
      frontSvg += '<path d="M52 84C52 98 56 112 64 116L68 86Z" fill="' + color + '"/><path d="M148 84C148 98 144 112 136 116L132 86Z" fill="' + color + '"/>';
    }

    addItem(id, "hair", name, rarity, { price: price, b: backSvg, f: frontSvg });
  }

  function makeEye(cx) {
    return '<ellipse cx="' + cx + '" cy="98" rx="7.5" ry="10.5" fill="#2b2230" stroke="none"/>' +
      '<ellipse cx="' + cx + '" cy="101" rx="5.5" ry="6.5" fill="#6e5837" stroke="none"/>' +
      '<circle cx="' + (cx + 2.4) + '" cy="94" r="2.8" fill="#fff" stroke="none"/>' +
      '<circle cx="' + (cx - 2.2) + '" cy="102" r="1.5" fill="#fff" stroke="none"/>';
  }

  function makeLine(d, w) {
    return '<path d="' + d + '" stroke="#2b2230" stroke-width="' + (w || 3) + '" fill="none" stroke-linecap="round"/>';
  }

  var eyesBoth = makeEye(79) + makeEye(121);
  var mouthSmile = '<path d="M93 116Q100 123 107 116" stroke="#b84a42" stroke-width="2.8" fill="none" stroke-linecap="round"/>';

  /* TÓC */
  addHair("h9", "Tóc dài vàng kem", 1, "#fff0be", "long", 0);
  addHair("h1", "Tóc bob nâu", 0, "#6b4226", "short", 0);
  addHair("h2", "Tóc bob đen", 0, "#25232b", "short");
  addHair("h3", "Tóc dài đen", 1, "#25232b", "long");
  addHair("h4", "Tóc dài hồng", 2, "#f59bc0", "long");
  addHair("h5", "Hai bím vàng", 1, "#ffe27a", "twin");
  addHair("h6", "Hai bím xanh", 2, "#7cc4ff", "twin");
  addHair("h7", "Búi đỏ", 1, "#e05249", "bun");
  addHair("h8", "Tóc dài bạc", 3, "#dfe5f2", "long");

  /* MẶT */
  addItem("f1", "face", "Mắt to dễ thương", 0, { price: 0, d: eyesBoth + mouthSmile });
  addItem("f2", "face", "Cười tít", 0, { d: makeLine("M72 99Q79 89 86 99") + makeLine("M114 99Q121 89 128 99") + '<path d="M90 113Q100 127 110 113Z" fill="#c45149"/>' });
  addItem("f3", "face", "Nháy mắt", 0, { d: makeEye(79) + makeLine("M114 98Q121 90 128 98") + mouthSmile });
  addItem("f4", "face", "Ngạc nhiên", 0, { d: '<circle cx="79" cy="98" r="7.5" fill="#2b2230" stroke="none"/><circle cx="121" cy="98" r="7.5" fill="#2b2230" stroke="none"/><circle cx="81.5" cy="95" r="2.6" fill="#fff" stroke="none"/><circle cx="123.5" cy="95" r="2.6" fill="#fff" stroke="none"/><ellipse cx="100" cy="119" rx="5.5" ry="7.5" fill="#c45149"/>' });
  addItem("f5", "face", "Buồn", 0, { d: eyesBoth + makeLine("M69 86L89 90") + makeLine("M131 86L111 90") + '<path d="M92 121Q100 113 108 121" stroke="#b84a42" stroke-width="2.8" fill="none" stroke-linecap="round"/>' });
  addItem("f6", "face", "Má hồng", 1, { d: eyesBoth + mouthSmile + '<ellipse cx="66" cy="113" rx="10" ry="5.5" fill="#ff8fa3" opacity=".65" stroke="none"/><ellipse cx="134" cy="113" rx="10" ry="5.5" fill="#ff8fa3" opacity=".65" stroke="none"/>' });
  addItem("f7", "face", "Mèo con", 1, { d: eyesBoth + makeLine("M89 113Q94.5 120 100 113Q105.5 120 111 113", 2.5) + makeLine("M58 104H70M58 110H70M130 104H142M130 110H142", 2) });

  /* ÁO */
  addItem("t1", "top", "Áo thun kem", 0, { price: 0, c: "#f7f3eb", l: 0, d: "" });
  addItem("t2", "top", "Áo thun vàng", 0, { c: "#f7cb4d", l: 0, d: '<circle cx="100" cy="162" r="7" fill="#fff"/>' });
  addItem("t3", "top", "Hoodie xanh", 1, { c: "#5b9cf6", l: 1, d: '<path d="M86 136Q100 154 114 136" fill="none" stroke="#2f6fd6" stroke-width="5"/>' });
  addItem("t4", "top", "Áo len sọc", 1, { c: "#efe2cf", l: 1, d: '<path d="M78 150H122M78 166H122M78 182H122" stroke="#c95b4f" stroke-width="6"/>' });
  addItem("t5", "top", "Áo khoác đỏ", 2, { c: "#e04f46", l: 1, d: '<path d="M100 134V192" stroke="#fff" stroke-width="3"/>' });
  addItem("t6", "top", "Áo giáp bạc", 3, { c: "#bfc9da", l: 1, d: '<rect x="78" y="150" width="44" height="7" fill="#7b8794"/><rect x="78" y="172" width="44" height="7" fill="#7b8794"/>' });

  /* QUẦN / VÁY */
  addItem("b1", "bottom", "Quần short kem", 0, { price: 0, c: "#dfd0b5", k: "short" });
  addItem("b2", "bottom", "Quần jean", 0, { c: "#4979c4", k: "pants" });
  addItem("b3", "bottom", "Quần đen", 0, { c: "#32323c", k: "pants" });
  addItem("b4", "bottom", "Chân váy hồng", 1, { c: "#f59bc0", k: "skirt" });
  addItem("b5", "bottom", "Chân váy tím", 1, { c: "#9b7be6", k: "skirt" });

  /* ĐẦM */
  addItem("d4", "dress", "Đầm xanh nơ bồng", 2, {
    price: 0,
    c: "#9ec5f8",
    d: '<path d="M100 144L84 136L88 154ZM100 144L116 136L112 154Z" fill="#29528a"/><circle cx="100" cy="144" r="5" fill="#29528a"/><path d="M56 168C50 184 54 202 68 206L78 184Z" fill="#fff"/><path d="M144 168C150 184 146 202 132 206L122 184Z" fill="#fff"/>'
  });
  addItem("d1", "dress", "Đầm trắng", 1, { c: "#faf7ff", d: "" });
  addItem("d2", "dress", "Đầm chấm bi", 2, {
    c: "#ff9cc2",
    d: '<circle cx="84" cy="160" r="4" fill="#fff"/><circle cx="100" cy="160" r="4" fill="#fff"/><circle cx="116" cy="160" r="4" fill="#fff"/><circle cx="84" cy="190" r="4" fill="#fff"/><circle cx="100" cy="190" r="4" fill="#fff"/><circle cx="116" cy="190" r="4" fill="#fff"/>'
  });
  addItem("d3", "dress", "Đầm công chúa", 3, { c: "#b496f5", d: '<path d="M78 150H122" stroke="#ffd34d" stroke-width="5"/><path d="M100 196l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffd34d"/>' });

  /* GIÀY */
  addItem("s6", "shoes", "Giày búp bê kem", 1, { price: 0, c: "#f7f1e3", k: "low" });
  addItem("s7", "shoes", "Giày búp bê xanh", 1, { c: "#9ec5f8", k: "low" });
  addItem("s1", "shoes", "Giày xám", 0, { price: 0, c: "#9898a8", k: "low" });
  addItem("s2", "shoes", "Giày trắng", 0, { c: "#f7f7f7", k: "low" });
  addItem("s3", "shoes", "Giày đỏ", 1, { c: "#e04f46", k: "low" });
  addItem("s4", "shoes", "Bốt nâu", 1, { c: "#855228", k: "boot" });
  addItem("s5", "shoes", "Bốt đen", 2, { c: "#2b2933", k: "boot" });

  /* PHỤ KIỆN */
  addItem("ha7", "hat", "Nơ xanh đậm", 0, { d: '<path d="M126 52L152 38V66ZM126 52L100 38V66Z" fill="#29528a"/><circle cx="126" cy="52" r="6.5" fill="#1d3c68"/>' });
  addItem("ha4", "hat", "Nơ hồng", 0, { d: '<path d="M124 50L150 36V64ZM124 50L98 36V64Z" fill="#ff85b8"/><circle cx="124" cy="50" r="7" fill="#e0508a"/>' });
  addItem("ha1", "hat", "Mũ len đỏ", 0, { d: '<path d="M54 76Q56 30 100 30Q144 30 146 76Z" fill="#e5484d"/><rect x="52" y="68" width="96" height="14" rx="7" fill="#b82f35"/><circle cx="100" cy="28" r="8" fill="#fff"/>' });
  addItem("ha2", "hat", "Mũ rơm", 1, { d: '<ellipse cx="100" cy="66" rx="68" ry="12" fill="#e6c46a"/><path d="M60 66Q62 20 100 20Q138 20 140 66Z" fill="#f0d98a"/><rect x="62" y="54" width="76" height="9" fill="#c0392b"/>' });
  addItem("ha3", "hat", "Tai mèo", 2, { d: '<path d="M54 66L58 22L90 46Z" fill="#3a3a48"/><path d="M146 66L142 22L110 46Z" fill="#3a3a48"/><path d="M62 52L64 34L78 46Z" fill="#ff9db8"/><path d="M138 52L136 34L122 46Z" fill="#ff9db8"/>' });
  addItem("ha5", "hat", "Vương miện", 3, { d: '<path d="M62 56L68 28L84 46L100 22L116 46L132 28L138 56Z" fill="#ffc72c" stroke="#d99a00" stroke-width="3"/>' });

  addItem("g1", "glasses", "Kính tròn", 0, { d: '<circle cx="79" cy="98" r="14" fill="none" stroke="#3a3a48" stroke-width="3"/><circle cx="121" cy="98" r="14" fill="none" stroke="#3a3a48" stroke-width="3"/>' + makeLine("M93 98H107", 3) });
  addItem("g2", "glasses", "Kính râm", 1, { d: '<rect x="63" y="88" width="32" height="18" rx="6" fill="#15141b"/><rect x="105" y="88" width="32" height="18" rx="6" fill="#15141b"/><rect x="95" y="94" width="10" height="3" fill="#15141b"/>' });

  addItem("k1", "back", "Balo đỏ", 1, { b: '<rect x="70" y="138" width="60" height="62" rx="16" fill="#d9433a"/><rect x="82" y="168" width="36" height="22" rx="6" fill="#b82f35"/>' });
  addItem("k2", "back", "Cánh thiên thần", 3, { b: '<path d="M80 150Q20 100 14 170Q40 160 52 190Q60 170 82 180Z" fill="#fff" stroke="#cfd6e6" stroke-width="3"/><path d="M120 150Q180 100 186 170Q160 160 148 190Q140 170 118 180Z" fill="#fff" stroke="#cfd6e6" stroke-width="3"/>' });

  addItem("m1", "hand", "Bóng bay", 1, { d: '<path d="M132 192Q150 150 148 96" stroke="#555" stroke-width="2" fill="none"/><ellipse cx="148" cy="76" rx="20" ry="24" fill="#ff5d6c"/>' });
  addItem("m4", "hand", "Kem ốc quế", 0, { d: '<path d="M126 150L138 150L132 192Z" fill="#e0a64a"/><circle cx="132" cy="144" r="13" fill="#ffb3c8"/><circle cx="132" cy="130" r="9" fill="#fff"/>' });

  function getItem(id) {
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) return items[i];
    }
    return null;
  }

  function buildSvg(eq, vb, skinIdx) {
    var sk = SKINS[skinIdx || 0];
    var hairIt = eq.hair ? getItem(eq.hair) : null;
    var faceIt = eq.face ? getItem(eq.face) : null;
    var topIt = eq.top ? getItem(eq.top) : null;
    var botIt = eq.bottom ? getItem(eq.bottom) : null;
    var dressIt = eq.dress ? getItem(eq.dress) : null;
    var shoeIt = eq.shoes ? getItem(eq.shoes) : null;
    var hatIt = eq.hat ? getItem(eq.hat) : null;
    var glassIt = eq.glasses ? getItem(eq.glasses) : null;
    var backIt = eq.back ? getItem(eq.back) : null;
    var handIt = eq.hand ? getItem(eq.hand) : null;

    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (vb || "0 0 200 300") + '">';
    s += '<g stroke="#4b3b52" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">';

    if (backIt && backIt.b) s += backIt.b;
    if (hairIt && hairIt.b) s += hairIt.b;

    s += '<rect x="83" y="190" width="16" height="60" rx="8" fill="' + sk + '"/><rect x="101" y="190" width="16" height="60" rx="8" fill="' + sk + '"/>';

    if (botIt && !dressIt) {
      if (botIt.k === "pants") s += '<rect x="83" y="190" width="16" height="58" rx="8" fill="' + botIt.c + '"/><rect x="101" y="190" width="16" height="58" rx="8" fill="' + botIt.c + '"/>';
      if (botIt.k === "short") s += '<rect x="81" y="188" width="19" height="26" rx="6" fill="' + botIt.c + '"/><rect x="100" y="188" width="19" height="26" rx="6" fill="' + botIt.c + '"/>';
      if (botIt.k === "skirt") s += '<path d="M78 184H122L138 226Q100 234 62 226Z" fill="' + botIt.c + '"/>';
    }

    if (shoeIt) {
      var h = shoeIt.k === "boot" ? 24 : 10;
      var y = shoeIt.k === "boot" ? 232 : 244;
      s += '<rect x="80" y="' + y + '" width="20" height="' + h + '" rx="7" fill="' + shoeIt.c + '"/><rect x="100" y="' + y + '" width="20" height="' + h + '" rx="7" fill="' + shoeIt.c + '"/><ellipse cx="88" cy="254" rx="15" ry="8" fill="' + shoeIt.c + '"/><ellipse cx="112" cy="254" rx="15" ry="8" fill="' + shoeIt.c + '"/>';
    }

    s += '<rect x="63" y="142" width="16" height="48" rx="8" fill="' + sk + '"/><rect x="121" y="142" width="16" height="48" rx="8" fill="' + sk + '"/>';
    if (handIt && handIt.d) s += handIt.d;

    if (dressIt) {
      s += '<path d="M78 134H122L146 234Q100 246 54 234Z" fill="' + dressIt.c + '"/>' + (dressIt.d || "");
      s += '<rect x="63" y="140" width="16" height="20" rx="8" fill="' + dressIt.c + '"/><rect x="121" y="140" width="16" height="20" rx="8" fill="' + dressIt.c + '"/>';
    } else if (topIt) {
      var armLen = topIt.l ? 48 : 22;
      s += '<rect x="63" y="140" width="16" height="' + armLen + '" rx="8" fill="' + topIt.c + '"/><rect x="121" y="140" width="16" height="' + armLen + '" rx="8" fill="' + topIt.c + '"/>';
      s += '<rect x="78" y="134" width="44" height="58" rx="14" fill="' + topIt.c + '"/>' + (topIt.d || "");
    }

    s += '<circle cx="100" cy="88" r="52" fill="' + sk + '"/><circle cx="49" cy="94" r="7.5" fill="' + sk + '"/><circle cx="151" cy="94" r="7.5" fill="' + sk + '"/>';
    s += '<ellipse cx="66" cy="113" rx="9" ry="5" fill="#ff9fb0" opacity=".55" stroke="none"/><ellipse cx="134" cy="113" rx="9" ry="5" fill="#ff9fb0" opacity=".55" stroke="none"/>';
    s += '<path d="M64 56Q80 40 98 40" stroke="#fff" stroke-width="4" opacity=".45" fill="none"/>';

    if (hairIt && hairIt.f) s += hairIt.f;
    if (faceIt && faceIt.d) s += faceIt.d;
    if (glassIt && glassIt.d) s += glassIt.d;
    if (hatIt && hatIt.d) s += hatIt.d;

    return s + "</g></svg>";
  }

  var VB = {
    hair: "28 8 144 140",
    face: "42 44 116 105",
    hat: "28 0 144 140",
    glasses: "50 60 100 70",
    top: "45 120 110 90",
    dress: "40 120 120 130",
    bottom: "50 170 100 80",
    shoes: "60 220 80 50",
    back: "0 20 200 240",
    hand: "100 60 80 150"
  };

  function makeIcon(it) {
    var miniEq = { hair: "h9", face: "f1" };
    miniEq[it.slot] = it.id;
    return buildSvg(miniEq, VB[it.slot], 0);
  }

  var KEY = "questlife-v2";
  var BASE = { hair: "h9", face: "f1", dress: "d4", shoes: "s6" };
  var state = {
    quests: [],
    pts: 0,
    xp: 0,
    owned: [],
    eq: { hair: "h9", face: "f1", dress: "d4", shoes: "s6" },
    skin: 0
  };
  var cat = "hair";
  var mode = "shop";

  try {
    var saved = localStorage.getItem(KEY);
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") {
        state.quests = Array.isArray(parsed.quests) ? parsed.quests : [];
        state.pts = typeof parsed.pts === "number" ? parsed.pts : 0;
        state.xp = typeof parsed.xp === "number" ? parsed.xp : 0;
        state.owned = Array.isArray(parsed.owned) ? parsed.owned : [];
        state.eq = parsed.eq && typeof parsed.eq === "object" ? parsed.eq : { hair: "h9", face: "f1", dress: "d4", shoes: "s6" };
        state.skin = typeof parsed.skin === "number" ? parsed.skin : 0;
      }
    }
  } catch (e) {}

  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function isOwned(it) {
    return it.price === 0 || state.owned.indexOf(it.id) !== -1;
  }

  function esc(str) {
    return String(str).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }

  var toastTimer = null;
  function showToast(msg) {
    var t = byId("toast");
    if (!t) return;
    t.textContent = msg;
    t.className = "toast s";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.className = "toast"; }, 1800);
  }

  function equipItem(it) {
    if (!it) return;
    var fixedSlots = ["hair", "face", "shoes"];
    if (state.eq[it.slot] === it.id && fixedSlots.indexOf(it.slot) === -1) {
      delete state.eq[it.slot];
      return;
    }
    state.eq[it.slot] = it.id;
    if (it.slot === "dress") {
      delete state.eq.top;
      delete state.eq.bottom;
    }
    if (it.slot === "top" || it.slot === "bottom") {
      delete state.eq.dress;
    }
  }

  function render() {
    var charBox = byId("char");
    if (charBox) charBox.innerHTML = buildSvg(state.eq, null, state.skin);

    if (byId("pts")) byId("pts").textContent = state.pts;
    if (byId("lv")) byId("lv").textContent = Math.floor(state.xp / 100) + 1;
    if (byId("xp")) byId("xp").textContent = state.xp % 100;
    if (byId("xpb")) byId("xpb").style.width = (state.xp % 100) + "%";

    var skinsBox = byId("skins");
    if (skinsBox) {
      skinsBox.innerHTML = SKINS.map(function (c, i) {
        return '<b data-k="' + i + '" class="' + (i === state.skin ? "on" : "") + '" style="background:' + c + '"></b>';
      }).join("");
    }

    var ql = byId("ql");
    if (ql) {
      ql.innerHTML = state.quests.length
        ? state.quests.map(function (q, i) {
            return '<div class="q' + (q.done ? " d" : "") + '">' +
              '<button class="chk" data-c="' + i + '">' + (q.done ? "✓" : "") + "</button>" +
              '<span class="n">' + esc(q.name) + "</span>" +
              '<span class="p">+' + q.pts + " 🪙</span>" +
              '<button class="x" data-x="' + i + '">✕</button>' +
              "</div>";
          }).join("")
        : '<div class="empty">Chưa có nhiệm vụ. Hãy tự đặt cho mình nhiệm vụ đầu tiên nhé ✨</div>';
    }

    var chips = byId("chips");
    if (chips) {
      chips.innerHTML = Object.keys(SLOTS).map(function (k) {
        return '<button data-s="' + k + '" class="' + (k === cat ? "on" : "") + '">' + SLOTS[k] + "</button>";
      }).join("");
    }

    var grid = byId("grid");
    if (grid) {
      var list = items.filter(function (i) { return i.slot === cat; });
      if (mode === "inv") list = list.filter(isOwned);
      grid.innerHTML = list.length
        ? list.map(function (it) {
            var owned = isOwned(it);
            var on = state.eq[it.slot] === it.id;
            var btn = owned
              ? '<button data-e="' + it.id + '">' + (on ? "Đang mặc" : "Mặc vào") + "</button>"
              : '<button data-b="' + it.id + '" ' + (state.pts < it.price ? "disabled" : "") + ">🪙 " + it.price + "</button>";
            return '<div class="it' + (on ? " eq" : "") + '">' +
              makeIcon(it) +
              "<b>" + esc(it.name) + "</b>" +
              '<small style="color:' + RC[it.r] + '">' + RAR[it.r] + "</small>" +
              btn +
              "</div>";
          }).join("")
        : '<div class="empty">Chưa có món nào trong mục này.</div>';
    }

    saveState();
  }

  function setTab(n) {
    byId("v1").hidden = n !== 1;
    byId("v2").hidden = n === 1;
    mode = n === 3 ? "inv" : "shop";
    [1, 2, 3].forEach(function (k) {
      byId("t" + k).className = k === n ? "on" : "";
    });
    render();
  }

  [1, 2, 3].forEach(function (k) {
    byId("t" + k).onclick = function () { setTab(k); };
  });

  function addQuest() {
    var nameInput = byId("qn");
    var ptsInput = byId("qp");
    var name = nameInput.value.trim();
    var pts = Math.max(1, Math.min(999, parseInt(ptsInput.value, 10) || 1));
    if (!name) return;
    state.quests.unshift({ name: name, pts: pts, done: false });
    nameInput.value = "";
    render();
  }

  byId("qa").onclick = addQuest;
  byId("qn").onkeydown = function (e) {
    if (e.key === "Enter") addQuest();
  };

  byId("ql").onclick = function (e) {
    var chk = e.target.closest("[data-c]");
    var del = e.target.closest("[data-x]");
    if (chk) {
      var q = state.quests[Number(chk.dataset.c)];
      if (!q) return;
      if (!q.done) {
        q.done = true;
        state.pts += q.pts;
        state.xp += q.pts;
        showToast("+" + q.pts + " xu! Làm tốt lắm 🎉");
      } else {
        q.done = false;
        state.pts = Math.max(0, state.pts - q.pts);
        state.xp = Math.max(0, state.xp - q.pts);
      }
      render();
    }
    if (del) {
      state.quests.splice(Number(del.dataset.x), 1);
      render();
    }
  };

  byId("chips").onclick = function (e) {
    var btn = e.target.closest("[data-s]");
    if (btn) {
      cat = btn.dataset.s;
      render();
    }
  };

  byId("grid").onclick = function (e) {
    var buyBtn = e.target.closest("[data-b]");
    var eqBtn = e.target.closest("[data-e]");
    if (buyBtn) {
      var itBuy = getItem(buyBtn.dataset.b);
      if (!itBuy || state.pts < itBuy.price) return;
      state.pts -= itBuy.price;
      state.owned.push(itBuy.id);
      equipItem(itBuy);
      showToast("Đã mua " + itBuy.name + " ✨");
      render();
    }
    if (eqBtn) {
      equipItem(getItem(eqBtn.dataset.e));
      render();
    }
  };

  byId("skins").onclick = function (e) {
    var btn = e.target.closest("[data-k]");
    if (btn) {
      state.skin = Number(btn.dataset.k);
      render();
    }
  };

  byId("reset").onclick = function () {
    state.eq = { hair: BASE.hair, face: BASE.face, dress: BASE.dress, shoes: BASE.shoes };
    render();
  };

  byId("wipe").onclick = function () {
    if (confirm("Xóa toàn bộ nhiệm vụ, xu và đồ đã mua?")) {
      state = {
        quests: [],
        pts: 0,
        xp: 0,
        owned: [],
        eq: { hair: BASE.hair, face: BASE.face, dress: BASE.dress, shoes: BASE.shoes },
        skin: 0
      };
      render();
    }
  };

  byId("dl").onclick = function () {
    var box = byId("char");
    if (!box || !box.firstElementChild) return;
    var svgStr = new XMLSerializer().serializeToString(box.firstElementChild);
    var img = new Image();
    img.onload = function () {
      var canvas = document.createElement("canvas");
      canvas.width = 400;
      canvas.height = 600;
      var ctx = canvas.getContext("2d");
      ctx.fillStyle = "#eaf5ff";
      ctx.fillRect(0, 0, 400, 600);
      ctx.drawImage(img, 0, 0, 400, 600);
      var link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = "nhan-vat.png";
      link.click();
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
  };

  render();
})();
