
(() => {
  const LEVELS = [null, {"name": "나무검", "s": 98, "f": 2, "d": 0, "sell": 10, "cost": 5}, {"name": "조잡한 돌검", "s": 95, "f": 3, "d": 2, "sell": 50, "cost": 10}, {"name": "반짝이는 돌검", "s": 92, "f": 6, "d": 2, "sell": 70, "cost": 40}, {"name": "조잡한 철검", "s": 89, "f": 9, "d": 2, "sell": 100, "cost": 60}, {"name": "반짝이는 철검", "s": 88, "f": 7, "d": 5, "sell": 120, "cost": 90}, {"name": "조잡한 다이아검", "s": 82, "f": 9, "d": 9, "sell": 200, "cost": 120}, {"name": "반짝이는 다이아검", "s": 80, "f": 5, "d": 10, "sell": 220, "cost": 140}, {"name": "옵시디언검", "s": 75, "f": 13, "d": 12, "sell": 250, "cost": 170}, {"name": "신성한 백금 검", "s": 73, "f": 11, "d": 16, "sell": 300, "cost": 200}, {"name": "불의 검", "s": 70, "f": 13, "d": 17, "sell": 400, "cost": 220}, {"name": "물의 검", "s": 69, "f": 11, "d": 20, "sell": 500, "cost": 250}, {"name": "헤이즈세이버", "s": 67, "f": 13, "d": 20, "sell": 700, "cost": 270}, {"name": "도살자의 검", "s": 63, "f": 14, "d": 23, "sell": 750, "cost": 300}, {"name": "자연의 검", "s": 60, "f": 15, "d": 25, "sell": 800, "cost": 330}, {"name": "볼케이노", "s": 58, "f": 12, "d": 30, "sell": 900, "cost": 370}, {"name": "봉인된 엑스칼리버", "s": 55, "f": 15, "d": 30, "sell": 1000, "cost": 400}, {"name": "봉인이 풀릴듯 말듯한 엑스칼리버", "s": 50, "f": 20, "d": 30, "sell": 1200, "cost": 3000}, {"name": "엑스칼리버", "s": 48, "f": 37, "d": 15, "sell": 1300, "cost": 2000}, {"name": "인플럭스 광선검", "s": 45, "f": 37, "d": 18, "sell": 1800, "cost": 3000}, {"name": "어둠의 대검", "s": 43, "f": 39, "d": 18, "sell": 2500, "cost": 3500}, {"name": "빛에 잠식된 대검", "s": 40, "f": 20, "d": 40, "sell": 5000, "cost": 4500}, {"name": "광명의 검", "s": 39, "f": 41, "d": 20, "sell": 7000, "cost": 6500}, {"name": "우주원기의 응집검", "s": 35, "f": 45, "d": 20, "sell": 10000, "cost": 8000}, {"name": "별의 분노검", "s": 30, "f": 45, "d": 25, "sell": 30000, "cost": 10000}, {"name": "최종의 검", "s": 0, "f": 0, "d": 0, "sell": 100000, "cost": 0, "final": true}];
  const STORE_KEY = "sword_game_state_v4";
  const START_MONEY = 2000;

  const $ = (id)=>document.getElementById(id);

  const moneyText = $("moneyText");
  const lvlText = $("lvlText");
  const nameText = $("nameText");
  const metaText = $("metaText");
  const swordImg = $("swordImg");
  const logBox = $("logBox");
  const enhanceBtn = $("enhanceBtn");
  const sellBtn = $("sellBtn");
  const keepBtn = $("keepBtn");
  const spark = $("spark");
  const fx = $("fx");

  const invBack = $("invBack");
  const invCard = $("invCard");
  const invClose = $("invClose");
  const invTake = $("invTake");
  const inventoryBtn = $("inventoryBtn");

  const battleBack = $("battleBack");
  const battleCard = $("battleCard");
  const battleClose = $("battleClose");
  const battleStart = $("battleStart");
  const battleBtn = $("battleBtn");

  const helpBack = $("helpBack");
  const helpBtn = $("helpBtn");
  const helpClose = $("helpClose");
  const helpTable = $("helpTable");

  let money = START_MONEY;
  let currentLevel = 1;
  let inventoryLevel = null;

  const fmt = (n)=> (n|0).toLocaleString("ko-KR") + "원";
  const clamp = (v,min,max)=>Math.max(min,Math.min(max,v));
  const randInt = (a,b)=>Math.floor(Math.random()*(b-a+1))+a;

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({money, currentLevel, inventoryLevel}));
    } catch(e){}
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if(!raw) return;
      const s = JSON.parse(raw);
      if(typeof s.money === "number") money = s.money;
      if(typeof s.currentLevel === "number") currentLevel = clamp(s.currentLevel,1,25);
      if(s.inventoryLevel === null || typeof s.inventoryLevel === "number") inventoryLevel = s.inventoryLevel;
    } catch(e){}
  }

  function log(msg) {
    logBox.innerHTML = msg;
  }

  function rebuildSpark() {
    spark.innerHTML = "";
    const count = clamp(10 + Math.floor(currentLevel*0.9), 10, 34);
    for(let i=0;i<count;i++) {
      const dot = document.createElement("i");
      dot.style.left = (Math.random()*100) + "%";
      dot.style.top = (Math.random()*100) + "%";
      dot.style.animationDuration = (Math.random()*1.7 + .9).toFixed(2) + "s";
      dot.style.animationDelay = (Math.random()*1.8).toFixed(2) + "s";
      spark.appendChild(dot);
    }
  }

  function setSwordImage() {
    swordImg.src = `assets/sword_${String(currentLevel).padStart(2,"0")}.png`;
  }

  function updateUI() {
    const p = LEVELS[currentLevel];
    moneyText.textContent = fmt(money);
    lvlText.textContent = `Lv. ${currentLevel}`;
    nameText.textContent = p.name;

    const parts = [];
    if(p.final) {
      parts.push(`<span>최종 단계</span>`);
      parts.push(`<span>판매가: ${fmt(p.sell)}</span>`);
      parts.push(`<span>강화: 불가</span>`);
    } else {
      parts.push(`<span>성공 ${p.s}% / 실패 ${p.f}%${p.d?` / 파괴 ${p.d}%`:``}</span>`);
      parts.push(`<span>판매가: ${fmt(p.sell)}</span>`);
      parts.push(`<span>강화비용: ${fmt(p.cost)}</span>`);
    }
    metaText.innerHTML = parts.join("");

    setSwordImage();
    rebuildSpark();

    enhanceBtn.disabled = p.final || money < p.cost;
    keepBtn.disabled = (inventoryLevel !== null);
    enhanceBtn.title = (!p.final && money < p.cost) ? "돈이 부족해서 강화할 수 없어!" : "";
  }

  // ===== Fullscreen FX =====
  function clearFx() {
    fx.className = "fx";
    fx.innerHTML = "";
    fx.style.display = "none";
    fx.setAttribute("aria-hidden","true");
    document.body.classList.remove("shakeSmall","shakeFail","shakeDestroy");
  }

  function spawnShards(count, color, power) {
    const wrap = document.createElement("div");
    wrap.className = "shards";
    fx.appendChild(wrap);
    const cx = window.innerWidth/2;
    const cy = window.innerHeight*0.46;

    for(let i=0;i<count;i++) {
      const s = document.createElement("div");
      s.className = "shard";
      s.style.background = color;
      const ang = Math.random()*Math.PI*2;
      const dist = (Math.random()*power + power*0.35);
      const x = cx + Math.cos(ang)*dist;
      const y = cy + Math.sin(ang)*dist;
      const rot = (Math.random()*360)|0;
      const dur = (0.45 + Math.random()*0.55).toFixed(2);
      const w = (6 + Math.random()*10).toFixed(1);
      const h = (16 + Math.random()*34).toFixed(1);
      s.style.width = w+"px";
      s.style.height = h+"px";
      s.style.left = cx + "px";
      s.style.top = cy + "px";
      s.style.opacity = "0.95";
      s.animate([
        { transform:`translate(-50%,-50%) rotate(${rot}deg) scale(1)`, opacity:0.95 },
        { transform:`translate(${x-cx}px, ${y-cy}px) rotate(${rot+220}deg) scale(0.7)`, opacity:0.0 }
      ], { duration: dur*1000, easing:"cubic-bezier(.08,.7,.12,1)", fill:"forwards" });
      wrap.appendChild(s);
    }
  }

  function playFx(type) {
    clearFx();
    fx.style.display = "block";
    fx.classList.add("show");
    fx.setAttribute("aria-hidden","false");

    const flash = document.createElement("div");
    flash.className = "flash";
    fx.appendChild(flash);

    const ring = document.createElement("div");
    ring.className = "ring";
    fx.appendChild(ring);

    const text = document.createElement("div");
    text.className = "text";
    fx.appendChild(text);

    if(type === "success") {
      // ✅ 성공 모션: "작게" (요청 반영)
      document.body.classList.add("shakeSmall"); // 아주 약한 흔들림
      flash.style.background = "radial-gradient(900px 520px at 50% 45%, rgba(56,255,177,.22), transparent 70%)";
      ring.style.borderColor = "rgba(56,255,177,.65)";
      ring.style.borderWidth = "3px";
      text.textContent = "성공";
      text.style.color = "rgba(56,255,177,.92)";
      text.style.fontSize = "42px";
      text.style.letterSpacing = "10px";

      // Flash (약하게)
      flash.animate([
        {opacity:0},
        {opacity:1},
        {opacity:0}
      ], {duration: 420, easing:"ease-out"});

      // Ring (작게)
      ring.animate([
        {opacity:0, transform:"translate(-50%,-50%) scale(10)"},
        {opacity:0.55, transform:"translate(-50%,-50%) scale(16)"},
        {opacity:0, transform:"translate(-50%,-50%) scale(20)"}
      ], {duration: 520, easing:"ease-out"});

      // Text (짧게)
      text.animate([
        {opacity:0, transform:"translate(-50%,-50%) scale(0.96)"},
        {opacity:1, transform:"translate(-50%,-50%) scale(1.0)"},
        {opacity:0, transform:"translate(-50%,-50%) scale(1.02)"}
      ], {duration: 520, easing:"ease-out"});

      // Shards (조금만)
      spawnShards(18, "rgba(56,255,177,.85)", 220);

      setTimeout(clearFx, 650);
      return;
    }

    if(type === "fail") {
      document.body.classList.add("shakeFail");
      flash.style.background = "radial-gradient(900px 520px at 50% 45%, rgba(255,216,74,.35), rgba(0,0,0,.25) 75%)";
      ring.style.borderColor = "rgba(255,216,74,.85)";
      text.textContent = "실패";
      text.style.color = "rgba(255,216,74,.95)";
      text.style.fontSize = "56px";

      flash.animate([{opacity:0},{opacity:1},{opacity:0}], {duration: 520, easing:"ease-out"});
      ring.animate([
        {opacity:0, transform:"translate(-50%,-50%) scale(12)"},
        {opacity:0.7, transform:"translate(-50%,-50%) scale(26)"},
        {opacity:0, transform:"translate(-50%,-50%) scale(34)"}
      ], {duration: 720, easing:"ease-out"});
      text.animate([
        {opacity:0, transform:"translate(-50%,-50%) scale(.92)"},
        {opacity:1, transform:"translate(-50%,-50%) scale(1.02)"},
        {opacity:0, transform:"translate(-50%,-50%) scale(1.08)"}
      ], {duration: 720, easing:"ease-out"});

      spawnShards(28, "rgba(255,216,74,.9)", 320);
      setTimeout(clearFx, 860);
      return;
    }

    if(type === "destroy") {
      document.body.classList.add("shakeDestroy");
      text.textContent = "파  괴";
      text.style.color = "rgba(255,77,109,.98)";
      text.style.fontSize = "78px";
      text.style.letterSpacing = "18px";

      // Double flash (violent)
      flash.style.background = "radial-gradient(1000px 600px at 50% 45%, rgba(255,255,255,.92), rgba(255,77,109,.55) 40%, rgba(0,0,0,.55) 75%)";
      flash.animate([
        {opacity:0},
        {opacity:1},
        {opacity:0},
        {opacity:1},
        {opacity:0}
      ], {duration: 820, easing:"cubic-bezier(.1,.8,.1,1)"});

      // Ring burst
      ring.style.borderColor = "rgba(255,77,109,.95)";
      ring.style.borderWidth = "6px";
      ring.animate([
        {opacity:0, transform:"translate(-50%,-50%) scale(10)"},
        {opacity:0.95, transform:"translate(-50%,-50%) scale(34)"},
        {opacity:0.0, transform:"translate(-50%,-50%) scale(58)"}
      ], {duration: 980, easing:"cubic-bezier(.08,.7,.12,1)"});

      // Text slam
      text.animate([
        {opacity:0, transform:"translate(-50%,-50%) scale(.78)"},
        {opacity:1, transform:"translate(-50%,-50%) scale(1.08)"},
        {opacity:1, transform:"translate(-50%,-50%) scale(1.02)"},
        {opacity:0, transform:"translate(-50%,-50%) scale(1.14)"}
      ], {duration: 980, easing:"cubic-bezier(.08,.7,.12,1)"});

      // Shards shower (very intense)
      spawnShards(96, "rgba(255,255,255,.95)", 760);
      spawnShards(72, "rgba(255,77,109,.95)", 700);

      setTimeout(clearFx, 1100);
      return;
    }
  }

  // ===== 강화/판매/킵 =====
  function enhance() {
    const p = LEVELS[currentLevel];
    if(p.final) {
      log(`<b>최종 단계!</b> 더 이상 강화할 수 없어 😼`);
      return;
    }
    if(money < p.cost) {
      log(`<b style="color:var(--danger)">돈 부족!</b> 강화비용 ${fmt(p.cost)} 필요한데 현재 ${fmt(money)}야.`);
      return;
    }

    money -= p.cost;

    const roll = Math.random()*100;
    const sCut = p.s;
    const fCut = p.s + p.f;

    if(roll < sCut) {
      currentLevel = Math.min(25, currentLevel + 1);
      playFx("success");
      log(`<b style="color:var(--ok)">성공!</b> → Lv. ${currentLevel} <b>${LEVELS[currentLevel].name}</b> ✨<br><span style="color:rgba(255,255,255,.75)">(-${fmt(p.cost)} 사용)</span>`);
    } else if(roll < fCut) {
      /* battle: no fullscreen fx */
      log(`<b>실패…</b> 하지만 단계는 유지! (Lv. ${currentLevel}) 😼<br><span style="color:rgba(255,255,255,.75)">(-${fmt(p.cost)} 사용)</span>`);
    } else {
      currentLevel = 1;
      playFx("destroy");
      log(`<b style="color:var(--danger)">파괴!!</b> 1단계로 초기화… 🥲💥<br><span style="color:rgba(255,255,255,.75)">(-${fmt(p.cost)} 사용)</span>`);
    }

    save();
    updateUI();
  }

  function sell() {
    const p = LEVELS[currentLevel];
    money += p.sell;
    currentLevel = 1;
    playFx("success"); // 판매는 성공처럼 "작게" 처리
    log(`<b>판매 완료!</b> +${fmt(p.sell)} 획득 😼💰<br>검은 1단계로 돌아감.`);
    save();
    updateUI();
  }

  function keep() {
    if(inventoryLevel !== null) {
      log(`<b style="color:var(--danger)">인벤이 이미 차 있어!</b> (1칸 한정)`);
      return;
    }
    inventoryLevel = currentLevel;
    currentLevel = 1;
    playFx("success"); // 킵도 성공처럼 작게
    log(`<b>킵 성공!</b> Lv. ${inventoryLevel} <b>${LEVELS[inventoryLevel].name}</b> 를 인벤에 저장했어 😼📦<br>검은 1단계로 돌아감.`);
    save();
    updateUI();
  }

  // ===== 인벤 =====
  function openInv() {
    invBack.style.display = "flex";
    invBack.setAttribute("aria-hidden","false");

    if(inventoryLevel === null) {
      invCard.innerHTML = `<div class="hint">인벤토리가 비어있어. (킵해두기로 저장할 수 있어)</div>`;
      invTake.disabled = true;
      return;
    }
    const p = LEVELS[inventoryLevel];
    invCard.innerHTML = `
      <div style="display:flex; gap:12px; align-items:center;">
        <div style="width:72px;height:72px;border-radius:16px;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center;overflow:hidden;">
          <img src="assets/sword_${String(inventoryLevel).padStart(2,"0")}_icon.png" style="width:100%;height:100%;object-fit:cover" alt="아이콘">
        </div>
        <div style="flex:1">
          <div style="font-weight:900; font-size:14px">Lv. ${inventoryLevel} · ${p.name}</div>
          <div style="margin-top:6px; color:rgba(255,255,255,.78); font-size:13px; line-height:1.35">
            <span style="display:inline-flex;gap:6px; padding:5px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background: rgba(255,255,255,.06);margin-right:6px;">판매가 ${fmt(p.sell)}</span>
            ${p.final ? `<span style="display:inline-flex;gap:6px; padding:5px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background: rgba(255,255,255,.06);">최종</span>`
                      : `<span style="display:inline-flex;gap:6px; padding:5px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background: rgba(255,255,255,.06);">강화비용 ${fmt(p.cost)}</span>`}
          </div>
        </div>
      </div>
    `;

    invTake.disabled = (currentLevel !== 1);
    invTake.title = invTake.disabled ? "현재 검이 1단계일 때만 꺼낼 수 있어!" : "";
  }
  function closeInv() {
    invBack.style.display = "none";
    invBack.setAttribute("aria-hidden","true");
  }
  function takeFromInv() {
    if(inventoryLevel === null) return;
    if(currentLevel !== 1) {
      log(`<b style="color:var(--danger)">꺼내기 실패!</b> 현재 검이 1단계일 때만 꺼낼 수 있어.`);
      return;
    }
    const saved = inventoryLevel;
    inventoryLevel = null;
    currentLevel = saved;
    playFx("success"); // 작게
    log(`<b>꺼내기 완료!</b> 인벤의 Lv. ${saved} <b>${LEVELS[saved].name}</b> 를 꺼내왔어 😼✨`);
    save();
    closeInv();
    updateUI();
  }

  // ===== 배틀 =====
  function openBattle() {
    battleBack.style.display = "flex";
    battleBack.setAttribute("aria-hidden","false");
    renderBattleCard(null);
  }
  function closeBattle() {
    battleBack.style.display = "none";
    battleBack.setAttribute("aria-hidden","true");
  }
  function renderBattleCard(enemyLevel) {
    if(enemyLevel === null) {
      battleCard.innerHTML = `
        <div class="hint">배틀 시작을 누르면 상대 검이 랜덤으로 등장해!</div>
        <div style="margin-top:12px; display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
          <div style="display:flex; gap:10px; align-items:center; padding:10px 12px; border-radius:16px; border:1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.06);">
            <div style="width:64px;height:64px;border-radius:14px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center;overflow:hidden;">
              <div style="font-weight:1000; color:rgba(255,255,255,.7);">?</div>
            </div>
            <div>
              <div style="font-weight:1000; font-size:12px; color:rgba(255,255,255,.7);">상대</div>
              <div style="font-weight:900; font-size:14px;">랜덤 (1~25)</div>
            </div>
          </div>

          <div style="display:flex; gap:10px; align-items:center; padding:10px 12px; border-radius:16px; border:1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.06);">
            <div style="width:64px;height:64px;border-radius:14px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center;overflow:hidden;">
              <img src="assets/sword_${String(currentLevel).padStart(2,"0")}_icon.png" style="width:100%;height:100%;object-fit:cover" alt="내 아이콘">
            </div>
            <div>
              <div style="font-weight:1000; font-size:12px; color:rgba(255,255,255,.7);">내 검</div>
              <div style="font-weight:900; font-size:14px;">Lv. ${currentLevel} · ${LEVELS[currentLevel].name}</div>
            </div>
          </div>

          <div style="display:inline-flex; padding:8px 12px; border-radius:999px; border:1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.06);">승리 보상: ${fmt(LEVELS[currentLevel].sell*2)}</div>
        </div>
      `;
      return;
    }

    const e = LEVELS[enemyLevel];
    const win = (currentLevel >= enemyLevel);

    // mini battle animation (simple)
    const mySell = LEVELS[currentLevel].sell;
    const reward = mySell * 2;

    battleCard.innerHTML = `
      <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin-bottom:10px;">
        <div style="display:flex; gap:10px; align-items:center; padding:10px 12px; border-radius:16px; border:1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.06);">
          <div style="width:64px;height:64px;border-radius:14px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center;overflow:hidden;">
            <img src="assets/sword_${String(enemyLevel).padStart(2,"0")}_icon.png" style="width:100%;height:100%;object-fit:cover" alt="상대 아이콘">
          </div>
          <div>
            <div style="font-weight:1000; font-size:12px; color:rgba(255,255,255,.7);">상대</div>
            <div style="font-weight:900; font-size:14px;">Lv. ${enemyLevel} · ${e.name}</div>
          </div>
        </div>

        <div style="display:flex; gap:10px; align-items:center; padding:10px 12px; border-radius:16px; border:1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.06);">
          <div style="width:64px;height:64px;border-radius:14px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center;overflow:hidden;">
            <img src="assets/sword_${String(currentLevel).padStart(2,"0")}_icon.png" style="width:100%;height:100%;object-fit:cover" alt="내 아이콘">
          </div>
          <div>
            <div style="font-weight:1000; font-size:12px; color:rgba(255,255,255,.7);">내 검</div>
            <div style="font-weight:900; font-size:14px;">Lv. ${currentLevel} · ${LEVELS[currentLevel].name}</div>
          </div>
        </div>
      </div>
      <div style="display:grid; gap:10px;">
        <div style="height:12px; background: rgba(255,255,255,.10); border-radius:999px; overflow:hidden;">
          <div id="hpMe" style="height:100%; width:100%; background: rgba(56,255,177,.65)"></div>
        </div>
        <div style="height:12px; background: rgba(255,255,255,.10); border-radius:999px; overflow:hidden;">
          <div id="hpEn" style="height:100%; width:100%; background: rgba(255,77,109,.70)"></div>
        </div>
        <div id="battleText" style="font-weight:900; font-size:15px; margin-top:6px;">대치 중…</div>
      </div>
    `;

    const hpMe = document.getElementById("hpMe");
    const hpEn = document.getElementById("hpEn");
    const bt = document.getElementById("battleText");

    const steps = [
      () => { bt.textContent = "1타!"; hpEn.style.width = "65%"; /* battle: no fullscreen fx */ },
      () => { bt.textContent = "2타!"; hpMe.style.width = win ? "80%" : "45%"; /* battle: no fullscreen fx */ },
      () => { bt.textContent = "마지막 일격!"; hpEn.style.width = win ? "0%" : "20%"; /* battle: no fullscreen fx */ },
    ];
    let i=0;
    const timer = setInterval(()=>{
      steps[i]();
      i++;
      if(i>=steps.length){
        clearInterval(timer);
        setTimeout(()=>{
          if(win){
            money += reward;
            /* battle: no fullscreen fx */
            bt.innerHTML = `<span style="color:var(--ok)">승리!</span> +${fmt(reward)}`;
            log(`<b style="color:var(--ok)">배틀 승리!</b> +${fmt(reward)} 획득 😼🏆`);
          } else {
            money = 0;
            /* battle: no fullscreen fx */
            bt.innerHTML = `<span style="color:var(--danger)">패배…</span> 보유 금액 0원`;
            log(`<b style="color:var(--danger)">배틀 패배…</b> 보유 금액이 0원이 됐어 🥲💥`);
          }
          save();
          updateUI();
        }, 380);
      }
    }, 380);
  }
  function startBattle() {
    renderBattleCard(randInt(1,25));
  }

  // ===== 도움말 =====
  function buildHelp() {
    let html = `
      <thead>
        <tr>
          <th style="width:70px">단계</th>
          <th>이름</th>
          <th style="width:210px">확률</th>
          <th style="width:120px">판매가</th>
          <th style="width:120px">강화비용</th>
        </tr>
      </thead>
      <tbody>
    `;
    for(let lv=1; lv<=25; lv++) {
      const p = LEVELS[lv];
      const prob = p.final ? "최종" : `성공 ${p.s}% / 실패 ${p.f}%${p.d?` / 파괴 ${p.d}%`:``}`;
      const cost = p.final ? "강화불가" : fmt(p.cost);
      html += `
        <tr>
          <td><b>Lv. ${lv}</b></td>
          <td>${p.name}</td>
          <td>${prob}</td>
          <td>${fmt(p.sell)}</td>
          <td>${cost}</td>
        </tr>
      `;
    }
    html += `</tbody>`;
    helpTable.innerHTML = html;
  }

  // ===== 이벤트 =====
  enhanceBtn.addEventListener("click", enhance);
  sellBtn.addEventListener("click", sell);
  keepBtn.addEventListener("click", keep);

  inventoryBtn.addEventListener("click", openInv);
  invClose.addEventListener("click", closeInv);
  invTake.addEventListener("click", takeFromInv);
  invBack.addEventListener("click", (e)=>{ if(e.target===invBack) closeInv(); });

  battleBtn.addEventListener("click", openBattle);
  battleClose.addEventListener("click", closeBattle);
  battleStart.addEventListener("click", startBattle);
  battleBack.addEventListener("click", (e)=>{ if(e.target===battleBack) closeBattle(); });

  helpBtn.addEventListener("click", ()=>{ helpBack.style.display="flex"; helpBack.setAttribute("aria-hidden","false"); });
  helpClose.addEventListener("click", ()=>{ helpBack.style.display="none"; helpBack.setAttribute("aria-hidden","true"); });
  helpBack.addEventListener("click", (e)=>{ if(e.target===helpBack) { helpBack.style.display="none"; helpBack.setAttribute("aria-hidden","true"); } });

  // ===== 시작 =====
  load();
  buildHelp();
  updateUI();
  save();
})();
