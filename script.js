document.addEventListener("DOMContentLoaded", () => {
  // Shaadi / Festive Melodic Tune (Web Audio API - Flute/Shehnai-style Warm Melody)
  let isSoundEnabled = true;
  let audioCtx = null;
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const soundIcon = document.getElementById("soundIcon");
  const soundText = document.getElementById("soundText");

  function playNote(freq, startTime, duration, volume = 0.08) {
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const overtoneGain = audioCtx.createGain();

    // Warm wind/shehnai-like timbre
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(volume * 0.25, startTime + 0.06);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.8);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(audioCtx.destination);
    overtoneGain.connect(audioCtx.destination);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration + 0.05);
  }

  function playShaadiMelody(type = "open") {
    if (!isSoundEnabled) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    // Festive / Royal wedding melodic phrases (frequencies in Hz)
    const openPhrase = [
      { f: 440.0, t: 0.0, d: 0.45 },   // A4
      { f: 523.25, t: 0.25, d: 0.45 }, // C5
      { f: 659.25, t: 0.50, d: 0.55 }, // E5
      { f: 587.33, t: 0.82, d: 0.45 }, // D5
      { f: 659.25, t: 1.12, d: 0.50 }, // E5
      { f: 783.99, t: 1.42, d: 0.85 }  // G5 (celebratory resolve)
    ];

    const revealPhrase = [
      { f: 523.25, t: 0.0, d: 0.4 },   // C5
      { f: 659.25, t: 0.22, d: 0.4 },  // E5
      { f: 783.99, t: 0.44, d: 0.45 }, // G5
      { f: 880.0, t: 0.70, d: 0.5 },   // A5
      { f: 783.99, t: 1.00, d: 0.45 }, // G5
      { f: 1046.5, t: 1.28, d: 0.9 }  // C6 (royal sparkle)
    ];

    const themePhrase = [
      { f: 587.33, t: 0.0, d: 0.35 },
      { f: 783.99, t: 0.20, d: 0.55 }
    ];

    const sequence =
      type === "reveal" ? revealPhrase : type === "theme" ? themePhrase : openPhrase;

    sequence.forEach((n) => {
      playNote(n.f, now + n.t, n.d, type === "theme" ? 0.05 : 0.085);
    });
  }

  soundToggleBtn.addEventListener("click", () => {
    isSoundEnabled = !isSoundEnabled;
    soundToggleBtn.classList.toggle("muted", !isSoundEnabled);
    soundIcon.textContent = isSoundEnabled ? "🔊" : "🔇";
    soundText.textContent = isSoundEnabled ? "Sound" : "Muted";
    if (isSoundEnabled) playShaadiMelody("theme");
  });

  // Golden Sparkle Burst Function
  function spawnGoldenSparkles(container) {
    const symbols = ["✦", "✧", "✨", "❖"];
    for (let i = 0; i < 28; i++) {
      const sparkle = document.createElement("span");
      sparkle.textContent = symbols[i % symbols.length];
      sparkle.style.position = "absolute";
      sparkle.style.left = "50%";
      sparkle.style.top = "50%";
      sparkle.style.color = "#f5dc9f";
      sparkle.style.fontSize = 12 + Math.random() * 13 + "px";
      sparkle.style.pointerEvents = "none";
      sparkle.style.zIndex = "6";

      const angle = (Math.PI * 2 * i) / 28;
      const dist = 55 + Math.random() * 90;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;

      sparkle.animate(
        [
          { transform: "translate(-50%, -50%) scale(0.4)", opacity: 1 },
          {
            transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.25)`,
            opacity: 0
          }
        ],
        { duration: 950, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" }
      );

      container.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 1000);
    }
  }

  // 1. 3D Envelope Opening Logic + Shaadi Melody
  const envelopeOverlay = document.getElementById("envelopeOverlay");
  const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");

  openEnvelopeBtn.addEventListener("click", () => {
    playShaadiMelody("open");
    envelopeOverlay.classList.add("opening");
    setTimeout(() => {
      envelopeOverlay.classList.add("opened");
    }, 850);
  });

  // 2. Theme Switcher (Blush, Emerald, Ivory)
  const themeButtons = document.querySelectorAll(".theme-btn");
  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedTheme = btn.getAttribute("data-theme");
      document.body.className = selectedTheme;

      themeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      playShaadiMelody("theme");
    });
  });

  // 3. Tap to Reveal Date Interaction + Festive Melody + Sparkle Burst
  const dateRevealCard = document.getElementById("dateRevealCard");
  dateRevealCard.addEventListener("click", () => {
    dateRevealCard.classList.add("revealed");
    playShaadiMelody("reveal");
    spawnGoldenSparkles(dateRevealCard);
  });

  // 4. Live Countdown Timer to 29 Dec 2026 (7:30 PM)
  const weddingDate = new Date("December 29, 2026 19:30:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
      document.getElementById("countdownTimer").innerHTML =
        "<p style='font-size:1.2rem; color:var(--accent-gold);'>Mubarak! The Wedding Celebrations Have Begun ✨</p>";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 5. Scroll Reveal Animation
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // 6. Floating Rose/Gold Petals Generator
  const particlesContainer = document.getElementById("particles");
  for (let i = 0; i < 18; i++) {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = 7 + Math.random() * 8 + "s";
    petal.style.animationDelay = Math.random() * 5 + "s";
    petal.style.width = 8 + Math.random() * 8 + "px";
    petal.style.height = 8 + Math.random() * 8 + "px";
    particlesContainer.appendChild(petal);
  }
});