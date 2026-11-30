(function () {
  function byId(id) {
    return document.getElementById(id);
  }

  var SKINS = ["#ffffff", "#ffe8d6", "#f4c7a1", "#dfa072", "#b8794e", "#7d4e31"];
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
    var fringe =
      '<path d="M52 84C52 46 72 34 100 34C128 34 148 46 148 84L142 82L139 70L135 83L128 81L125 69L121 82L113 80L110 68L106 81L98 80L95 68L91 81L83 80L80 68L76 81L68 80L65 69L61 82Z" fill="' + color + '"/>' +
      '<path d="M54 78C56 106 58 134 62 156L65 155C63 130 62 104 61 80Z" fill="' + color + '"/>' +
      '<path d="M146 78C144 106 142 134 138 156L135 155C137 130 138 104 139 80Z" fill="' + color + '"/>';

    var backSvg = "";
    var frontSvg = fringe;

    if (styleType === "buns") {
      frontSvg +=
        '<circle cx="54" cy="40" r="21" fill="' + color + '"/>' +
        '<circle cx="146" cy="40" r="21" fill="' + color + '"/>' +
        '<path d="M50 58C46 66 46 76 50 84" stroke="' + color + '" stroke-width="3" fill="none"/>' +
        '<path d="M150 58C154 66 154 76 150 84" stroke="' + color + '" stroke-width="3" fill="none"/>';
    } else if (styleType === "long") {
      backSvg =
        '<path d="M48 82C46 40 68 30 100 30C132 30 154 40 152 82C158 112 146 134 152 162C155 174 162 182 156 190C144 186 136 174 134 156C131 132 136 112 132 88H68C64 112 69 132 66 156C64 174 56 186 44 190C38 182 45 174 48 162C54 134 42 112 48 82Z" fill="' + color + '"/>';
    } else if (styleType === "short") {
      backSvg =
        '<path d="M50 80C48 42 70 32 100 32C130 32 152 42 150 80C152 104 146 120 134 126L130 86H70L66 126C54 120 48 104 50 80Z" fill="' + color + '"/>';
    } else if (styleType === "twin") {
      backSvg =
        '<path d="M54 56C34 62 28 96 34 138C36 152 44 162 42 172C52 166 56 152 54 134C50 104 52 78 60 66Z" fill="' + color + '"/>' +
        '<path d="M146 56C166 62 172 96 166 138C164 152 156 162 158 172C148 166 144 152 146 134C150 104 148 78 140 66Z" fill="' + color + '"/>';
    }

    addItem(id, "hair", name, rarity, { price: price, b: backSvg, f: frontSvg });
  }

  function makeEye(cx) {
    return (
      '<path d="M' + (cx - 12) + ' 95Q' + cx + ' 84 ' + (cx + 12) + ' 95" stroke="#2f2226" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="' + cx + '" cy="99" rx="8.2" ry="9.5" fill="#2f2226" stroke="none"/>' +
      '<ellipse cx="' + cx + '" cy="102" rx="6.2" ry="6.5" fill="#6b4b38" stroke="none"/>' +
      '<ellipse cx="' + cx + '" cy="104" rx="4" ry="3.5" fill="#462e22" stroke="none"/>' +
      '<circle cx="' + (cx + 2.8) + '" cy="95.5" r="2.8" fill="#ffffff" stroke="none"/>' +
      '<circle cx="' + (cx - 2.5) + '" cy="103" r="1.4" fill="#ffffff" stroke="none"/>' +
      '<path d="M' + (cx - 6) + ' 86Q' + cx + ' 83 ' + (cx + 6) + ' 86" stroke="#c78585" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
    );
  }

  function makeLine(d, w) {
    return '<path d="' + d + '" stroke="#2f2226" stroke-width="' + (w || 2.8) + '" fill="none" stroke-linecap="round"/>';
  }

  var eyesCute = makeEye(78) + makeEye(122);
  var faceDetail =
    '<path d="M71 80Q78 77 85 80" stroke="#3c2b2e" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
    '<path d="M115 80Q122 77 129 80" stroke="#3c2b2e" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
    '<circle cx="100" cy="108" r="1.4" fill="#d97b7b" stroke="none"/>' +
    '<path d="M94 115Q100 121 106 115" stroke="#c25959" stroke-width="2.3" fill="none" stroke-linecap="round"/>';

  /* TÓC */
  addHair("h10", "Búi đôi nâu", 0, "#5c3824", "buns", 0);
  addHair("h9", "Dài gợn sóng kem", 1, "#fffaf0", "long", 0);
  addHair("h1", "Tóc ngắn nâu", 0, "#5c3824", "short", 0);
  addHair("h2", "Tóc ngắn đen", 0, "#26232b", "short");
  addHair("h3", "Tóc dài đen", 1, "#26232b", "long");
  addHair("h4", "Tóc dài hồng", 2, "#f497bc", "long");
  addHair("h5", "Hai bím vàng", 1, "#ffe07d", "twin");
  addHair("h6", "Hai bím xanh", 2, "#7ec4ff", "twin");
  addHair("h7", "Búi đôi kem", 1, "#fffaf0", "buns");
  addHair("h8", "Tóc dài bạc", 3, "#e4e8f2", "long");

  /* KHUÔN MẶT */
  addItem("f1", "face", "Mắt to ngây thơ", 0, { price: 0, d: eyesCute + faceDetail });
  addItem("f2", "face", "Cười tươi", 0, {
    d:
      makeLine("M71 97Q78 88 85 97") +
      makeLine("M115 97Q122 88 129 97") +
      '<circle cx="100" cy="108" r="1.4" fill="#d97b7b" stroke="none"/>' +
      '<path d="M92 114Q100 125 108 114Z" fill="#c95b5b" stroke="#b34747" stroke-width="1.6"/>'
  });
  addItem("f3", "face", "Nháy mắt", 0, {
    d:
      makeEye(78) +
      makeLine("M115 96Q122 89 129 96") +
      '<circle cx="100" cy="108" r="1.4" fill="#d97b7b" stroke="none"/>' +
      '<path d="M94 115Q100 121 106 115" stroke="#c25959" stroke-width="2.3" fill="none" stroke-linecap="round"/>'
  });
  addItem("f4", "face", "Ngạc nhiên", 0, {
    d:
      eyesCute +
      '<circle cx="100" cy="108" r="1.4" fill="#d97b7b" stroke="none"/>' +
      '<ellipse cx="100" cy="117" rx="4.5" ry="6" fill="#c95b5b" stroke="none"/>'
  });
  addItem("f6", "face", "Má hồng", 1, {
    d:
      eyesCute +
      faceDetail +
      '<ellipse cx="64" cy="110" rx="9" ry="4.5" fill="#ff94a8" opacity=".55" stroke="none"/>' +
      '<ellipse cx="136" cy="110" rx="9" ry="4.5" fill="#ff94a8" opacity=".55" stroke="none"/>'
  });

  /* ÁO */
  addItem("t7", "top", "Áo sọc hồng trắng", 0, {
    price: 0,
    c: "#ffffff",
    l: 1,
    d:
      '<path d="M76 144H124L127 154H73Z" fill="#f78ca2" stroke="none"/>' +
      '<path d="M72 162H128L130 172H70Z" fill="#f78ca2" stroke="none"/>' +
      '<path d="M69 180H131L132 189H68Z" fill="#f78ca2" stroke="none"/>' +
      '<rect x="61" y="156" width="16" height="8" fill="#f78ca2" stroke="none"/>' +
      '<rect x="123" y="156" width="16" height="8" fill="#f78ca2" stroke="none"/>' +
      '<rect x="61" y="176" width="16" height="7" fill="#f78ca2" stroke="none"/>' +
      '<rect x="123" y="176" width="16" height="7" fill="#f78ca2" stroke="none"/>'
  });
  addItem("t1", "top", "Áo thun kem", 0, { c: "#fffaf0", l: 0, d: "" });
  addItem("t2", "top", "Áo thun vàng", 0, { c: "#f7cb4d", l: 0, d: '<circle cx="100" cy="162" r="6" fill="#fff"/>' });
  addItem("t3", "top", "Hoodie xanh", 1, { c: "#6ba4f8", l: 1, d: '<path d="M86 136Q100 152 114 136" fill="none" stroke="#3a75d4" stroke-width="4"/>' });
  addItem("t4", "top", "Áo len sọc", 1, { c: "#f5e8d6", l: 1, d: '<path d="M78 150H122M78 166H122M78 182H122" stroke="#d4665b" stroke-width="5"/>' });

  /* QUẦN / VÁY */
  addItem("b6", "bottom", "Short xanh bèo", 0, {
    price: 0,
    c: "#458de6",
    k: "short",
    d: '<path d="M78 184H122L124 193Q100 198 76 193Z" fill="#28c7c9" stroke="none"/>'
  });
  addItem("b1", "bottom", "Quần short kem", 0, { c: "#dfd0b5", k: "short", d: "" });
  addItem("b2", "bottom", "Quần jean", 0, { c: "#4979c4", k: "pants", d: "" });
  addItem("b4", "bottom", "Chân váy hồng", 1, { c: "#f78ca2", k: "skirt", d: "" });
  addItem("b5", "bottom", "Chân váy tím", 1, { c: "#9b7be6", k: "skirt", d: "" });

  /* ĐẦM */
  addItem("d4", "dress", "Đầm xanh nơ bồng", 2, {
    c: "#9ec5f8",
    d: '<path d="M100 144L84 136L88 154ZM100 144L116 136L112 154Z" fill="#29528a"/><circle cx="100" cy="144" r="5" fill="#29528a"/>'
  });
  addItem("d1", "dress", "Đầm trắng", 1, { c: "#faf7ff", d: "" });
  addItem("d2", "dress", "Đầm chấm bi", 2, { c: "#ff9cc2", d: '<circle cx="84" cy="160" r="3.5" fill="#fff"/><circle cx="100" cy="160" r="3.5" fill="#fff"/><circle cx="116" cy="160" r="3.5" fill="#fff"/>' });

  /* GIÀY */
  addItem("s8", "shoes", "Giày quai đen", 0, {
    price: 0,
    c: "#25232b",
    k: "low",
    d: '<ellipse cx="88" cy="252" rx="9" ry="5" fill="#ffffff" stroke="none"/><ellipse cx="112" cy="252" rx="9" ry="5" fill="#ffffff" stroke="none"/><path d="M78 249H98M102 249H122" stroke="#ffffff" stroke-width="2.5"/>'
  });
  addItem("s6", "shoes", "Giày búp bê kem", 1, { c: "#fffaf0", k: "low", d: "" });
  addItem("s7", "shoes", "Giày búp bê xanh", 1, { c: "#9ec5f8", k: "low", d: "" });
  addItem("s4", "shoes", "Bốt nâu", 1, { c: "#855228", k: "boot", d: "" });

  /* PHỤ KIỆN */
  addItem("ha7", "hat", "Nơ xanh đậm", 0, { d: '<path d="M126 52L152 38V66ZM126 52L100 38V66Z" fill="#29528a"/><circle cx="126" cy="52" r="6.5" fill="#1d3c68"/>' });
  addItem("ha4", "hat", "Nơ hồng", 0, { d: '<path d="M124 50L150 36V64ZM124 50L98 36V64Z" fill="#ff85b8"/><circle cx="124" cy="50" r="7" fill="#e0508a"/>' });
  addItem("ha3", "hat", "Tai mèo", 2, { d: '<path d="M54 66L58 22L90 46Z" fill="#3a3a48"/><path d="M146 66L142 22L110 46Z" fill="#3a3a48"/>' });
  addItem("ha5", "hat", "Vương miện", 3, { d: '<path d="M62 56L68 28L84 46L100 22L116 46L132 28L138 56Z" fill="#ffc72c"/>' });
  addItem("g1", "glasses", "Kính tròn", 0, { d: '<circle cx="78" cy="99" r="13.5" fill="none" stroke="#3a3a48" stroke-width="2.6"/><circle cx="122" cy="99" r="13.5" fill="none" stroke="#3a3a48" stroke-width="2.6"/>' + makeLine("M91.5 99H108.5", 2.6) });
  addItem("k2", "back", "Cánh thiên thần", 3, { b: '<path d="M80 150Q20 100 14 170Q40 160 52 190Q60 170 82 180Z" fill="#fff"/><path d="M120 150Q180 100 186 170Q160 160 148 190Q140 170 118 180Z" fill="#fff"/>' });
  addItem("m2", "hand", "Bông hoa", 0, { d: '<path d="M134 192L140 154" stroke="#3a9d5d" stroke-width="3.5"/><circle cx="140" cy="146" r="9" fill="#ff8fb5"/><circle cx="140" cy="146" r="4" fill="#ffd34d"/>' });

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
    s += '<g stroke="#3c2b33" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">';

    if (backIt && backIt.b) s += backIt.b;
    if (hairIt && hairIt.b) s += hairIt.b;

    /* Chân thon dài kiểu chibi */
    s += '<path d="M84 192L81 248H93L95 192Z" fill="' + sk + '"/>';
    s += '<path d="M105 192L107 248H119L116 192Z" fill="' + sk + '"/>';

    /* Quần / Váy */
    if (botIt && !dressIt) {
      if (botIt.k === "pants") {
        s += '<path d="M79 184H121L123 226H104L100 198L96 226H77Z" fill="' + botIt.c + '"/>';
      } else if (botIt.k === "short") {
        s += '<path d="M77 182H123L126 202L104 205L100 194L96 205L74 202Z" fill="' + botIt.c + '"/>' + (botIt.d || "");
      } else if (botIt.k === "skirt") {
        s += '<path d="M78 182H122L138 222Q100 230 62 222Z" fill="' + botIt.c + '"/>';
      }
    }

    /* Giày */
    if (shoeIt) {
      if (shoeIt.k === "boot") {
        s += '<path d="M80 228H94L96 254H76C74 246 78 242 80 228Z" fill="' + shoeIt.c + '"/>';
        s += '<path d="M106 228H120C122 242 126 246 124 254H104Z" fill="' + shoeIt.c + '"/>';
      } else {
        s += '<path d="M79 242H95C98 246 98 254 93 255H78C74 254 75 246 79 242Z" fill="' + shoeIt.c + '"/>';
        s += '<path d="M105 242H121C125 246 126 254 122 255H107C102 254 102 246 105 242Z" fill="' + shoeIt.c + '"/>';
      }
      if (shoeIt.d) s += shoeIt.d;
    }

    /* Tay thanh mảnh */
    s += '<path d="M76 142L60 184L57 196L64 198L68 188L82 152Z" fill="' + sk + '"/>';
    s += '<path d="M124 142L140 184L143 196L136 198L132 188L118 152Z" fill="' + sk + '"/>';

    if (handIt && handIt.d) s += handIt.d;

    /* Đầm hoặc Áo */
    if (dressIt) {
      s += '<path d="M78 134H122L146 232Q100 244 54 232Z" fill="' + dressIt.c + '"/>' + (dressIt.d || "");
      s += '<path d="M78 136L62 158L70 164L82 148Z" fill="' + dressIt.c + '"/>';
      s += '<path d="M122 136L138 158L130 164L118 148Z" fill="' + dressIt.c + '"/>';
    } else if (topIt) {
      s += '<path d="M76 134H124L132 188Q100 194 68 188Z" fill="' + topIt.c + '"/>' + (topIt.d || "");
      if (topIt.l) {
        s += '<path d="M76 136L61 174L70 178L82 148Z" fill="' + topIt.c + '"/>';
        s += '<path d="M124 136L139 174L130 178L118 148Z" fill="' + topIt.c + '"/>';
      } else {
        s += '<path d="M76 136L68 154L76 158L82 146Z" fill="' + topIt.c + '"/>';
        s += '<path d="M124 136L132 154L124 158L118 146Z" fill="' + topIt.c + '"/>';
      }
    }

    /* Cổ + Đầu chibi + Tai */
    s += '<rect x="93" y="122" width="14" height="16" rx="4" fill="' + sk + '"/>';
    s += '<ellipse cx="48" cy="96" rx="6.5" ry="9" fill="' + sk + '"/>';
    s += '<ellipse cx="152" cy="96" rx="6.5" ry="9" fill="' + sk + '"/>';
    s += '<path d="M50 86C50 44 72 34 100 34C128 34 150 44 150 86C150 112 130 128 100 128C70 128 50 112 50 86Z" fill="' + sk + '"/>';

    if (hairIt && hairIt.f) s += hairIt.f;
    if (faceIt && faceIt.d) s += faceIt.d;
    if (glassIt && glassIt.d) s += glassIt.d;
    if (hatIt && hatIt.d) s += hatIt.d;

    return s + "</g></svg>";
  }

  var VB = {
    hair: "24 12 152 150",
    face: "44 50 112 85",
    hat: "24 10 152 110",
    glasses: "52 72 96 50",
    top: "48 128 104 74",
    dress: "44 128 112 112",
    bottom: "56 178 88 56",
    shoes: "66 222 68 40",
    back: "8 30 184 200",
    hand: "110 130 60 80"
  };

  function makeIcon(it) {
    var miniEq = { hair: "h10", face: "f1" };
    miniEq[it.slot] = it.id;
    return buildSvg(miniEq, VB[it.slot], 0);
  }

  var KEY = "questlife-v3";
  var BASE = { hair: "h10", face: "f1", top: "t7", bottom: "b6", shoes: "s8" };
  var state = {
    quests: [],
    pts: 0,
    xp: 0,
    owned: [],
    eq: { hair: "h10", face: "f1", top: "t7", bottom: "b6", shoes: "s8" },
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
        state.eq = parsed.eq && typeof parsed.eq === "object" ? parsed.eq : { hair: "h10", face: "f1", top: "t7", bottom: "b6", shoes: "s8" };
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
    state.eq = { hair: BASE.hair, face: BASE.face, top: BASE.top, bottom: BASE.bottom, shoes: BASE.shoes };
    render();
  };

  byId("wipe").onclick = function () {
    if (confirm("Xóa toàn bộ nhiệm vụ, xu và đồ đã mua?")) {
      state = {
        quests: [],
        pts: 0,
        xp: 0,
        owned: [],
        eq: { hair: BASE.hair, face: BASE.face, top: BASE.top, bottom: BASE.bottom, shoes: BASE.shoes },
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
