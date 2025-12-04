/*****************************************************
 *  SCRIPT COMPLETO CORREGIDO
 *  - Corazón de líneas multicolor (después del botón)
 *  - Carta con corazones flotando + typing
 *  - Barras animadas (llenado desde 0)
 *  - Pregunta final: SOLO "Sí" crece; "No" permanece igual
 *  - Inicia con botón "Tócalo amor"
 *****************************************************/

let noClicks = 0;        // cuenta de veces que se pulsa "No" (para hacer crecer "Sí")
let musicEl = null;
let floatingContainer = null;

/* -------------------
   Reproducir música
   ------------------- */
function playMusic() {
  if (musicEl) return;
  const audio = document.createElement("audio");
  audio.src = "https://cdn.pixabay.com/download/audio/2022/03/15/audio_71be6e3cb3.mp3?filename=romantic-music-110247.mp3";
  audio.loop = true;
  audio.volume = 0.35;
  audio.autoplay = true;
  document.body.appendChild(audio);
  musicEl = audio;
}

/* -------------------
   Corazones flotando (solo durante la carta)
   ------------------- */
function startFloatingHearts() {
  if (floatingContainer) return;
  floatingContainer = document.createElement("div");
  floatingContainer.className = "floating-heart-container";
  Object.assign(floatingContainer.style, {
    position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
    pointerEvents: "none", zIndex: 3500
  });
  document.body.appendChild(floatingContainer);

  floatingContainer._interval = setInterval(() => {
    const h = document.createElement("div");
    h.innerHTML = "❤️";
    Object.assign(h.style, {
      position: "absolute",
      left: (Math.random() * 100) + "%",
      top: window.innerHeight + "px",
      fontSize: (Math.random() * 26 + 16) + "px",
      opacity: 0.9,
      transform: "translateY(0)",
      pointerEvents: "none",
      animation: `floatUp ${3 + Math.random()*3}s linear forwards`
    });
    floatingContainer.appendChild(h);
    setTimeout(() => { if (h.parentNode) h.remove(); }, 6000);
  }, 300);
}

function stopFloatingHearts() {
  if (!floatingContainer) return;
  clearInterval(floatingContainer._interval);
  floatingContainer.remove();
  floatingContainer = null;
}

/* -------------------
   Keyframes CSS (floatUp)
   ------------------- */
(function addGlobalStyles(){
  const s = document.createElement("style");
  s.innerHTML = `
    @keyframes floatUp {
      0% { transform: translateY(0) scale(1); opacity: 1; }
      100% { transform: translateY(-120vh) scale(0.6); opacity: 0; }
    }
    /* barras */
    .barContainer { width:100%; background:#eee; height:18px; border-radius:10px; overflow:hidden; margin:8px 0; }
    .barFill { height:100%; background:linear-gradient(90deg,#ff6b8a,#ff9ecb); width:0%; border-radius:10px; box-shadow:0 0 10px rgba(255,100,140,0.25); }
  `;
  document.head.appendChild(s);
})();

/* -------------------
   Corazón multicolor dibujado lento (líneas)
   ------------------- */
function showMulticolorHeart(nextCallback) {
  const canvas = document.createElement("canvas");
  canvas.id = "heartCanvas";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  Object.assign(canvas.style, {
    position: "fixed", left: 0, top: 0, zIndex: 2000, pointerEvents: "none"
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  function heart(t){
    const x = 16 * Math.pow(Math.sin(t),3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
    return { x, y };
  }

  let t = 0;
  const maxT = Math.PI * 2;

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.save();
    ctx.translate(canvas.width/2, canvas.height/2 - 30);
    ctx.scale(13,13);

    ctx.lineWidth = 0.22;
    ctx.shadowBlur = 20;

    for(let a = 0; a < t; a += 0.028){
      const p = heart(a);
      ctx.strokeStyle = `hsl(${(a*80) % 360},90%,60%)`;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(p.x, -p.y);
      // doy un pequeño trazado para aspecto "línea viva"
      ctx.lineTo(p.x + Math.sin(a*3 + t/10)*0.6, -p.y + Math.cos(a*2 + t/12)*0.6);
      ctx.stroke();
    }

    ctx.restore();

    if (t < maxT) {
      t += 0.04; // velocidad lenta y bonita
      requestAnimationFrame(draw);
    } else {
      // pequeño brillo final
      setTimeout(() => {
        canvas.remove();
        if (typeof nextCallback === "function") nextCallback();
      }, 800);
    }
  }

  draw();
}

/* -------------------
   Carta con typing + corazones flotando
   ------------------- */
function showLoveLetter() {
  startFloatingHearts();

  const container = document.createElement("div");
  container.id = "loveLetter";
  Object.assign(container.style, {
    position: "fixed",
    top: "50%", left: "50%",
    transform: "translate(-50%,-50%)",
    width: "90%", maxWidth: "480px",
    background: "rgba(255,255,255,0.96)",
    padding: "28px",
    borderRadius: "16px",
    boxShadow: "0 10px 40px rgba(255,80,140,0.25)",
    fontFamily: "'Dancing Script', cursive",
    fontSize: "26px",
    textAlign: "center",
    zIndex: 3000,
    lineHeight: 1.4
  });
  container.innerHTML = `
    <div id="letterText" style="white-space:pre-wrap; opacity:0;"></div>
    <div style="height:14px"></div>
    <button id="nextBtn" style="
      padding:12px 26px; background:#ff4d6d; color:#fff;
      font-size:18px; border:none; border-radius:12px; cursor:pointer;
      box-shadow:0 6px 20px rgba(255,80,140,0.25); display:none;
    ">Continuar ❤️</button>
  `;
  document.body.appendChild(container);

  const text = `Hoy 4 de diciembre de 2025 quiero celebrar nuestros 5 meses juntos.Decirte lo cuanto te amo y te he amado siempre.
Desde que te conozco, mi amor, siempre has sido esa luz hermosa
que ilumina mis días, el motivo de mis sonrisas y la paz más sincera
que ha sentido mi corazón.

Eres especial… tan especial que mi alma te reconoce incluso con los ojos cerrados.
Gracias por ser mi alegría, mi ternura, mi ojitos de uva… mi todo y todo lo que yo anhelaba en mi vida. ❤️`;

  const letterEl = container.querySelector("#letterText");
  const btn = container.querySelector("#nextBtn");

  // typing efecto
  let i = 0;
  function typeWriter(){
    if (i < text.length){
      letterEl.style.opacity = 1;
      letterEl.innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, 36);
    } else {
      btn.style.display = "inline-block";
    }
  }
  typeWriter();

  btn.onclick = () => {
    // quitar carta y corazones luego de un pequeño fade
    stopFloatingHearts();
    container.remove();
    showProgressBars();
  };
}

/* -------------------
   Barras de progreso (animadas, llenan una por una)
   ------------------- */
function animateFill(element, targetPct, duration=1200) {
  const start = performance.now();
  function frame(now){
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3); // ease out cubic
    element.style.width = (eased * targetPct) + "%";
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function showProgressBars() {
  const wrapper = document.createElement("div");
  Object.assign(wrapper.style, {
    position: "fixed", left: "50%", top: "50%",
    transform: "translate(-50%,-50%)", width: "90%", maxWidth: "520px",
    background: "rgba(255,255,255,0.98)", padding: "26px", borderRadius: "14px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)", textAlign: "center", zIndex: 4000, fontFamily: "Poppins, sans-serif"
  });

  wrapper.innerHTML = `
    <h2 style="color:#ff4d6d">Nuestro camino juntos ❤️</h2>
    <p style="margin:8px 0 6px">Julio → Diciembre 2025</p>
    <div class="barContainer"><div id="fill1" class="barFill"></div></div>

    <p style="margin:14px 0 6px">Meta: 10 años</p>
    <div class="barContainer"><div id="fill2" class="barFill"></div></div>

    <p style="margin:14px 0 6px">Meta: hasta la infinidad 💖</p>
    <div class="barContainer"><div id="fill3" class="barFill"></div></div>

    <div style="height:12px"></div>
    <button id="toQuestion" style="
      padding:12px 22px; background:#ff4d6d; color:white; border:none; border-radius:12px; cursor:pointer;
      box-shadow:0 6px 20px rgba(255,80,140,0.18);
    ">Continuar ❤️</button>
  `;

  document.body.appendChild(wrapper);

  // valores objetivo (ejemplo realista)
  const pct1 = 100;   // julio→dic (ya completado para mostrar)
  const pct2 = 8;     // 10 años (porcentaje simbólico)
  const pct3 = 2;     // infinito (simbólico)

  const f1 = document.getElementById("fill1");
  const f2 = document.getElementById("fill2");
  const f3 = document.getElementById("fill3");

  // animamos secuencialmente
  animateFill(f1, pct1, 1000);
  setTimeout(() => animateFill(f2, pct2, 1400), 800);
  setTimeout(() => animateFill(f3, pct3, 1600), 1500);

  document.getElementById("toQuestion").onclick = () => {
    wrapper.remove();
    askFutureQuestion();
  };
}

/* -------------------
   Pregunta final: SOLO "Sí" crece; "No" se mantiene
   ------------------- */
function askFutureQuestion() {
  noClicks = 0; // reset
  const box = document.createElement("div");
  Object.assign(box.style, {
    position: "fixed", left: "50%", top: "50%", transform: "translate(-50%,-50%)",
    width: "90%", maxWidth: "420px", background: "rgba(255,255,255,0.98)",
    padding: "22px", borderRadius: "12px", textAlign: "center", zIndex: 5000, fontFamily: "Poppins"
  });

  box.innerHTML = `
    <h3 style="color:#ff4d6d; font-size:20px; line-height:1.25;">
      Mi ojitos de uva…<br>¿quieres seguir conmigo el 2026 y el resto de nuestras vidas?
    </h3>
    <div style="margin-top:16px;">
      <button id="yesBtn" style="
        padding:12px 28px; margin-right:10px;
        background:#ff4d6d; color:white; border:none; border-radius:12px;
        font-size:18px; cursor:pointer; box-shadow:0 8px 24px rgba(255,80,140,0.18);
        transform: scale(1);
      ">Sí ❤️</button>

      <button id="noBtn" style="
        padding:12px 28px;
        background:#777; color:white; border:none; border-radius:12px;
        font-size:18px; cursor:pointer; transform: scale(1);
      ">No 💔</button>
    </div>
  `;
  document.body.appendChild(box);

  const yes = box.querySelector("#yesBtn");
  const no = box.querySelector("#noBtn");

  yes.onclick = () => {
    // mensaje bonito final
    box.innerHTML = `
      <h2 style="color:#ff4d6d;">Me haces el hombre más feliz del mundo ❤️</h2>
      <p style="font-size:16px;">Gracias por elegirme, por amarme y estar conmigo en esta bonita historia juntos.</p>
    `;
  };

  no.onclick = () => {
    // cada vez que pulsan NO, SOLO el SI crece un poco
    noClicks++;
    const newScale = 1 + noClicks * 0.35;
    yes.style.transform = `scale(${newScale})`;
    // opcional: hacer que NO se reduzca ligeramente para enfatizar (no crece jamás)
    const noScale = Math.max(0.6, 1 - noClicks * 0.08);
    no.style.transform = `scale(${noScale})`;

    // si quieren forzar final, cuando yes muy grande y pulsan yes, muestra final mensaje
    if (noClicks >= 6) {
      // dejamos NO pequeño y visible; el usuario puede tocar Sí grande
    }
  };
}

/* -------------------
   START: botón inicial "Tócalo amor"
   - Al hacer click: oculta botón, inicia música y corazón multicolor lento
   ------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.createElement("button");
  startBtn.id = "startRomBtn";
  startBtn.innerText = "Tócalo amor ❤️";
  Object.assign(startBtn.style, {
    position: "fixed", left: "50%", top: "50%", transform: "translate(-50%,-50%)",
    padding: "16px 32px", fontSize: "22px", background: "#ff4d6d", color: "#fff",
    border: "none", borderRadius: "14px", cursor: "pointer", zIndex: 1500, boxShadow: "0 10px 30px rgba(255,80,140,0.15)"
  });
  document.body.appendChild(startBtn);

  startBtn.addEventListener("click", () => {
    startBtn.remove();
    playMusic();
    // primero: corazón de líneas multicolor (dibujado lento)
    showMulticolorHeart_thenLetter();
  });
});

/* -------------------
   Helper que muestra corazón multicolor y luego la carta
   Mantengo nombre para compatibilidad con flujos previos
   ------------------- */
function showMulticolorHeart_thenLetter(){
  // reutilizo showMulticolorHeart but named differently to keep code tidy
  showMulticolorHeart(() => {
    // tras corazón, abrimos carta (que activa floating hearts)
    showLoveLetter();
  });
}

/* -------------------
   Implementación de showMulticolorHeart (compatibilidad)
   ------------------- */
function showMulticolorHeart(callback){
  // esto es exactamente la función del corazón multicolor lento
  const canvas = document.createElement("canvas");
  canvas.id = "heartCanvas";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  Object.assign(canvas.style, { position: "fixed", left:0, top:0, zIndex:2000, pointerEvents:'none' });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  function heart(t){
    const x = 16 * Math.pow(Math.sin(t),3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
    return { x, y };
  }

  let t = 0;
  const maxT = Math.PI*2;

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.save();
    ctx.translate(canvas.width/2, canvas.height/2 - 30);
    ctx.scale(13,13);
    ctx.lineWidth = 0.22;
    ctx.shadowBlur = 20;

    for(let a = 0; a < t; a += 0.028){
      const p = heart(a);
      ctx.strokeStyle = `hsl(${(a*80) % 360},90%,60%)`;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(p.x, -p.y);
      ctx.lineTo(p.x + Math.sin(a*3 + t/10)*0.6, -p.y + Math.cos(a*2 + t/12)*0.6);
      ctx.stroke();
    }

    ctx.restore();

    if (t < maxT) {
      t += 0.04;
      requestAnimationFrame(draw);
    } else {
      setTimeout(() => {
        canvas.remove();
        if (typeof callback === 'function') callback();
      }, 700);
    }
  }

  draw();
}

/* -------------------
   Fin del script
   ------------------- */
