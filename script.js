document.addEventListener("DOMContentLoaded", () => {
  // 00:00 -> 00:02: Olive Gate Opens & Cream Pleated Curtains Part
  const botanicalGate = document.getElementById("botanicalGate");
  const openGateBtn = document.getElementById("openGateBtn");
  const pleatCurtains = document.getElementById("pleatCurtains");
  const bgMusic = document.getElementById("bgMusic");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicLabel = document.getElementById("musicLabel");

  let isPlaying = false;

  function toggleMusic(forcePlay = null) {
    if (!bgMusic) return;
    const shouldPlay = forcePlay !== null ? forcePlay : !isPlaying;
    if (shouldPlay) {
      bgMusic.play().then(() => {
        isPlaying = true;
        musicLabel.textContent = "Pause";
      }).catch(() => {
        isPlaying = false;
        musicLabel.textContent = "Music";
      });
    } else {
      bgMusic.pause();
      isPlaying = false;
      musicLabel.textContent = "Music";
    }
  }

  musicToggleBtn.addEventListener("click", () => toggleMusic());

  function startOpeningSequence() {
    botanicalGate.classList.add("opening");
    toggleMusic(true);

    setTimeout(() => {
      pleatCurtains.classList.add("open");
    }, 160);

    setTimeout(() => {
      botanicalGate.classList.add("gone");
    }, 950);

    setTimeout(() => {
      pleatCurtains.classList.add("done");
    }, 1500);
  }

  openGateBtn.addEventListener("click", startOpeningSequence);
  openGateBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      startOpeningSequence();
    }
  });

  // Golden Sparkle Burst on Date Reveal
  function burstSparkles(container) {
    const glyphs = ["✦", "✧", "☪", "✨"];
    for (let i = 0; i < 24; i++) {
      const sp = document.createElement("span");
      sp.textContent = glyphs[i % glyphs.length];
      sp.style.position = "absolute";
      sp.style.left = "50%";
      sp.style.top = "50%";
      sp.style.color = "#b38436";
      sp.style.fontSize = 13 + Math.random() * 10 + "px";
      sp.style.pointerEvents = "none";
      sp.style.zIndex = "5";

      const angle = (Math.PI * 2 * i) / 24;
      const dist = 55 + Math.random() * 75;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;

      sp.animate(
        [
          { transform: "translate(-50%, -50%) scale(0.5)", opacity: 1 },
          {
            transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.2)`,
            opacity: 0
          }
        ],
        { duration: 850, easing: "ease-out", fill: "forwards" }
      );

      container.appendChild(sp);
      setTimeout(() => sp.remove(), 900);
    }
  }

  // 00:05: Scratch to Reveal Heart Canvas
  const canvas = document.getElementById("heartScratchCanvas");
  const ctx = canvas.getContext("2d");
  const heartStage = document.querySelector(".heart-stage");
  const saveDatePill = document.getElementById("saveDatePill");
  let scratching = false;
  let isRevealed = false;

  function traceHeart(c, w, h) {
    c.beginPath();
    const topY = h * 0.28;
    c.moveTo(w / 2, topY);
    c.bezierCurveTo(w / 2, 0, 0, 0, 0, topY);
    c.bezierCurveTo(0, (h + topY) / 2, w / 2, (h + topY) / 1.12, w / 2, h);
    c.bezierCurveTo(w / 2, (h + topY) / 1.12, w, (h + topY) / 2, w, topY);
    c.bezierCurveTo(w, 0, w / 2, 0, w / 2, topY);
    c.closePath();
  }

  function paintHeartCover() {
    ctx.save();
    traceHeart(ctx, canvas.width, canvas.height);
    ctx.clip();

    const grad = ctx.createLinearGradient(30, 15, 270, 255);
    grad.addColorStop(0, "#7f926d");
    grad.addColorStop(1, "#4c5c3e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle gold inner border inside heart
    ctx.strokeStyle = "#e9d5a7";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#fffdf8";
    ctx.font = "600 12px 'Montserrat', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH TO REVEAL", canvas.width / 2, canvas.height / 2 + 4);
    ctx.restore();
  }

  paintHeartCover();

  function finishReveal() {
    if (isRevealed) return;
    isRevealed = true;
    canvas.classList.add("revealed");
    if (heartStage) burstSparkles(heartStage);
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  }

  function eraseAt(x, y) {
    if (isRevealed) return;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < pixels.length; i += 16) {
      total++;
      if (pixels[i] < 128) cleared++;
    }
    if (cleared / total > 0.32) {
      finishReveal();
    }
  }

  canvas.addEventListener("pointerdown", (e) => {
    scratching = true;
    const pt = getPoint(e);
    eraseAt(pt.x, pt.y);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!scratching) return;
    const pt = getPoint(e);
    eraseAt(pt.x, pt.y);
  });

  window.addEventListener("pointerup", () => {
    scratching = false;
  });

  saveDatePill.addEventListener("click", finishReveal);
});