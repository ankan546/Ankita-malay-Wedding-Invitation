
// Cinematic Bengali wedding invitation interactions

const opening = document.getElementById("opening");
const gateScene = document.getElementById("gateScene");
const enterButton = document.getElementById("enterButton");
const skipButton = document.getElementById("skipButton");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = musicToggle.querySelector(".music-label");

let opened = false;

// Open the wedding invitation
function beginOpening() {
  if (opened) return;

  opened = true;
  gateScene.classList.add("open");
  enterButton.disabled = true;
  enterButton.querySelector("span").textContent = "স্বাগতম";

  // Let the doors open and the illustrated couple enter
  // before fading to the invitation.
  window.setTimeout(() => {
    opening.classList.add("entered");
    document.body.classList.add("invitation-opened");

    window.setTimeout(() => opening.remove(), 1800);

    document.getElementById("mainContent").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 3600);
}

// MODIFIED: Start music when visitor clicks Open Invitation
enterButton.addEventListener("click", () => {
  music.volume = 0.5;

  music.play()
    .then(() => {
      musicLabel.textContent = "গান বন্ধ করুন";
    })
    .catch(error => {
      console.log("Music playback failed:", error);
      musicLabel.textContent = "গান চালু করুন";
    });

  beginOpening();
});

// Skip opening animation
skipButton.addEventListener("click", () => {
  if (opened) return;

  opened = true;
  opening.classList.add("entered");

  window.setTimeout(() => opening.remove(), 1600);
});

// Music toggle button
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "গান বন্ধ করুন";
    } catch (e) {
      console.log("Music playback failed:", e);
      musicLabel.textContent = "assets/music.mp3 দিন";
    }
  } else {
    music.pause();
    musicLabel.textContent = "গান চালু করুন";
  }
});

music.addEventListener("pause", () => {
  musicLabel.textContent = "গান চালু করুন";
});

music.addEventListener("play", () => {
  musicLabel.textContent = "গান বন্ধ করুন";
});

// Petals: a gentle, continuous shower
const petalLayer = document.getElementById("petalLayer");
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function makePetal() {
  if (reducedMotion || !petalLayer) return;

  const petal = document.createElement("i");
  petal.className = "petal";
  petal.style.left = Math.random() * 100 + "vw";

  petal.style.setProperty(
    "--drift",
    (Math.random() * 180 - 90) + "px"
  );

  petal.style.setProperty(
    "--spin",
    (Math.random() * 900 + 240) + "deg"
  );

  petal.style.animationDuration = (8 + Math.random() * 8) + "s";
  petal.style.animationDelay = (Math.random() * 1.5) + "s";

  petal.style.transform = `scale(${0.55 + Math.random() * 0.9})`;

  petalLayer.appendChild(petal);

  setTimeout(() => petal.remove(), 18000);
}

if (!reducedMotion) {
  for (let i = 0; i < 18; i++) {
    setTimeout(makePetal, i * 260);
  }

  setInterval(makePetal, 650);
}

// Ambient gold dust
const sparkleLayer = document.getElementById("sparkleLayer");

if (!reducedMotion && sparkleLayer) {
  for (let i = 0; i < 35; i++) {
    const dot = document.createElement("i");

    dot.className = "sparkle";
    dot.style.left = Math.random() * 100 + "vw";
    dot.style.top = Math.random() * 100 + "vh";
    dot.style.animationDelay = Math.random() * 3 + "s";
    dot.style.animationDuration = (1.7 + Math.random() * 2.3) + "s";

    sparkleLayer.appendChild(dot);
  }
}

// Scroll reveal
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.13 }
);

document.querySelectorAll(".reveal").forEach(el => {
  revealObserver.observe(el);
});

// Countdown: wedding date 26 January 2027, 6:00 PM India time
const weddingAt = new Date(
  "2027-01-26T18:00:00+05:30"
).getTime();

function updateCountdown() {
  const remaining = weddingAt - Date.now();

  const ids = ["days", "hours", "minutes", "seconds"];

  if (remaining <= 0) {
    ["000", "00", "00", "00"].forEach((v, i) => {
      document.getElementById(ids[i]).textContent = v;
    });
    return;
  }

  const values = [
    Math.floor(remaining / 86400000),
    Math.floor((remaining % 86400000) / 3600000),
    Math.floor((remaining % 3600000) / 60000),
    Math.floor((remaining % 60000) / 1000)
  ];

  values.forEach((v, i) => {
    document.getElementById(ids[i]).textContent =
      String(v).padStart(i === 0 ? 3 : 2, "0");
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Heart-shaped scratch card
const canvas = document.getElementById("scratchCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d", {
    willReadFrequently: true
  });

  const heart = new Path2D(
    "M150 260 C120 230 5 150 5 78 C5 10 90 -5 150 62 C210 -5 295 10 295 78 C295 150 180 230 150 260 Z"
  );

  function paintScratchSurface() {
    ctx.clearRect(0, 0, 600, 540);

    ctx.save();
    ctx.scale(2, 2);
    ctx.save();

    ctx.clip(heart);

    const grad = ctx.createLinearGradient(0, 0, 300, 270);

    grad.addColorStop(0, "#f7e6bf");
    grad.addColorStop(0.35, "#b98443");
    grad.addColorStop(0.7, "#f0d49c");
    grad.addColorStop(1, "#98602f");

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 300, 270);

    for (let i = 0; i < 170; i++) {
      ctx.fillStyle = i % 2 ? "#fff0c5" : "#7c4b29";
      ctx.globalAlpha = 0.32;

      ctx.beginPath();
      ctx.arc(
        Math.random() * 300,
        Math.random() * 270,
        Math.random() * 1.5,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.fillStyle = "#542333";
    ctx.textAlign = "center";

    ctx.font = "bold 15px serif";
    ctx.fillText("✦ SCRATCH HERE ✦", 150, 115);

    ctx.font = "12px serif";
    ctx.fillText("একটি সুন্দর মুহূর্ত", 150, 145);

    ctx.restore();

    ctx.strokeStyle = "#f9e4b4";
    ctx.lineWidth = 2;
    ctx.stroke(heart);

    ctx.restore();
  }

  paintScratchSurface();

  let scratching = false;
  let completed = false;

  function pointFromEvent(e) {
    const r = canvas.getBoundingClientRect();

    return {
      x: (e.clientX - r.left) * canvas.width / r.width,
      y: (e.clientY - r.top) * canvas.height / r.height
    };
  }

  function eraseAt(e) {
    if (!scratching || completed) return;

    const p = pointFromEvent(e);

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();
    ctx.arc(p.x, p.y, 38, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function progress() {
    const pixels = ctx.getImageData(
      0, 0, canvas.width, canvas.height
    ).data;

    let cleared = 0;
    let total = 0;

    for (let y = 0; y < canvas.height; y += 10) {
      for (let x = 0; x < canvas.width; x += 10) {
        if (ctx.isPointInPath(heart, x / 2, y / 2)) {
          total++;

          if (pixels[(y * canvas.width + x) * 4 + 3] < 40) {
            cleared++;
          }
        }
      }
    }

    return total ? cleared / total : 0;
  }

  canvas.addEventListener("pointerdown", e => {
    if (completed) return;

    scratching = true;
    canvas.setPointerCapture(e.pointerId);
    eraseAt(e);
  });

  canvas.addEventListener("pointermove", eraseAt);

  function stopScratch() {
    if (!scratching) return;

    scratching = false;

    if (progress() > 0.48) {
      completed = true;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  canvas.addEventListener("pointerup", stopScratch);

  canvas.addEventListener("pointercancel", () => {
    scratching = false;
  });
}
