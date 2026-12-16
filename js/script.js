/* =========================================================
   PERSONALIZATION CONFIG — EDIT THIS SECTION EASILY
   Ganti nama, tanggal, foto, caption, surat, timeline,
   dan lagu sesuai keinginanmu.
========================================================= */
const CONFIG = {
  girlfriendName: "[FARRAH NADINA ATHALLAH SAYANG]",
  birthdayDate: "[17 Desember]",
  heroQuote:
    "Every day with you feels like a quiet blessing, and today is my favorite day to celebrate your existence.",
  heroPhoto: "assets/images/hero.jpg",

  music: {
    // Pilih "local" untuk file MP3 di assets/music/ (direkomendasikan)
    // atau "youtube" jika ingin memakai ID video YouTube.
    mode: "local",
    localSrc: "assets/music/birthday-song.mp3",
    youtubeId: "", // Contoh: "dQw4w9WgXcQ"
    songTitle: "KLIK. LAGU KITA SAYANG.",
  },

  gallery: [
    {
      src: "assets/images/photo1.jpg",
      caption: "Senyummu yang selalu bikin hari terasa ringan.",
      tilt: "-2.5deg",
    },
    {
      src: "assets/images/photo2.jpg",
      caption: "Momen sederhana yang selalu ingin kuulang.",
      tilt: "2deg",
    },
    {
      src: "assets/images/photo3.jpg",
      caption: "Salah satu hari favoritku bersamamu.",
      tilt: "-1.5deg",
    },
    {
      src: "assets/images/photo4.jpg",
      caption: "Terima kasih sudah selalu ada di sisiku.",
      tilt: "2.5deg",
    },
  ],

  letter: {
    paragraphs: [
      "Happy birthday, sayangku.",
      "Hari ini adalah hari spesial karena seseorang yang begitu berarti dalam hidupku dilahirkan ke dunia.",
      "Terima kasih sudah hadir dan menjadi bagian dari cerita hidupku. Terima kasih untuk setiap senyuman, tawa, cerita, dan momen sederhana yang menjadi begitu berharga ketika bersamamu.",
      "Aku mungkin tidak selalu bisa memberikan sesuatu yang sempurna, tetapi aku akan selalu berusaha memberikan yang terbaik untukmu.",
      "Semoga di umur yang baru ini, semua hal baik selalu datang kepadamu. Semoga semua impianmu satu per satu menjadi kenyataan.",
      "Keep smiling, keep shining, and never forget how special you are.",
      "I love you, more than words can explain.",
    ],
    signature: "With all my love",
  },

  timeline: [
    {
      date: "[Wanita yang selalu membuatku nyaman]",
      title: "love",
      description:
        "Hari di mana semuanya dimulai pertemuan singkat yang ternyata mengubah banyak hal dalam hidupku.",
      photo: "assets/images/photo1.jpg",
    },
    {
      date: "[Wanita yang selalu aku sayang]",
      title: "love",
      description:
        "Foto kita bersama penuh cerita yang selalu bikin tersenyum kalau dilihat lagi.",
      photo: "assets/images/photo2.jpg",
    },
    {
      date: "[Wanita yang selalu centil dan ceria]",
      title: "MAMANYA SENNA WIRA DHYAKSA MAHARDIKA",
      description:
        "Dari tawa kecil sampai obrolan larut malam, setiap momen bersamamu selalu terasa hangat dan berarti.",
      photo: "assets/images/photo3.jpg",
    },
    {
      date: "[Wanita yang selalu menemaniku]",
      title: "Today  Your Special Day",
      description:
        "Selamat ulang tahun, sayang. Semoga hari ini dan hari-hari berikutnya selalu dipenuhi kebahagiaan untukmu.",
      photo: "assets/images/photo4.jpg",
    },
  ],
};

/* =========================================================
   APPLICATION LOGIC
========================================================= */
(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // DOM Elements
  const introScreen = document.getElementById("intro-screen");
  const openSurpriseBtn = document.getElementById("open-surprise-btn");
  const mainContent = document.getElementById("main-content");

  const introNameEl = document.getElementById("intro-name");
  const heroNameEl = document.getElementById("hero-name");
  const heroDateEl = document.getElementById("hero-date");
  const heroQuoteEl = document.getElementById("hero-quote");
  const heroPhotoEl = document.getElementById("hero-photo");

  const galleryGrid = document.getElementById("gallery-grid");
  const timelineList = document.getElementById("timeline-list");
  const letterBody = document.getElementById("letter-body");
  const letterSign = document.getElementById("letter-sign");

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let currentPhotoIndex = 0;

  // Envelope
  const envelope = document.getElementById("envelope");
  const toggleLetterBtn = document.getElementById("toggle-letter-btn");

  // Music Player
  const musicPlayer = document.getElementById("music-player");
  const musicToggle = document.getElementById("music-toggle");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  const musicTitle = document.getElementById("music-title");
  const musicStatus = document.getElementById("music-status");
  const musicEqualizer = document.getElementById("music-equalizer");
  const musicVolume = document.getElementById("music-volume");
  const bgAudio = document.getElementById("bg-audio");

  let isPlaying = false;
  let ytPlayer = null;
  let useYouTube = false;

  // Final Surprise
  const finalSurpriseBtn = document.getElementById("final-surprise-btn");
  const finalMessageBox = document.getElementById("final-message-box");

  /* -------------------------------------------------------
     1. POPULATE CONTENT FROM CONFIG
  ------------------------------------------------------- */
  function hydrateContent() {
    introNameEl.textContent = CONFIG.girlfriendName;
    heroNameEl.textContent = CONFIG.girlfriendName;
    heroDateEl.textContent = CONFIG.birthdayDate;
    heroQuoteEl.textContent = CONFIG.heroQuote;
    heroPhotoEl.src = CONFIG.heroPhoto;
    heroPhotoEl.alt = `Foto ${CONFIG.girlfriendName}`;

    musicTitle.textContent = CONFIG.music.songTitle;

    // Gallery
    galleryGrid.innerHTML = "";
    CONFIG.gallery.forEach((item, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card reveal";
      card.style.setProperty("--tilt", item.tilt || "0deg");
      card.setAttribute("aria-label", `Lihat foto: ${item.caption}`);
      card.innerHTML = `
        <div class="polaroid-img-wrap">
          <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        </div>
        <p class="polaroid-caption">${item.caption}</p>
      `;
      card.addEventListener("click", () => openLightbox(index));
      galleryGrid.appendChild(card);
    });

    // Love Letter
    letterBody.innerHTML = "";
    CONFIG.letter.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterBody.appendChild(p);
    });
    letterSign.textContent = CONFIG.letter.signature;

    // Timeline
    timelineList.innerHTML = "";
    CONFIG.timeline.forEach((item) => {
      const article = document.createElement("article");
      article.className = "timeline-item reveal";
      article.innerHTML = `
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-card">
          <img class="timeline-thumb" src="${item.photo}" alt="${item.title}" loading="lazy" />
          <div>
            <p class="timeline-date">${item.date}</p>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-desc">${item.description}</p>
          </div>
        </div>
      `;
      timelineList.appendChild(article);
    });
  }

  /* -------------------------------------------------------
     2. MUSIC PLAYER (HTML5 AUDIO + YOUTUBE FALLBACK)
  ------------------------------------------------------- */
  function setupMusic() {
    bgAudio.src = CONFIG.music.localSrc;
    bgAudio.volume = parseFloat(musicVolume.value);

    bgAudio.addEventListener("error", () => {
      if (!useYouTube) {
        musicStatus.textContent = "Add MP3 to play";
      }
    });

    if (CONFIG.music.mode === "youtube" && CONFIG.music.youtubeId) {
      useYouTube = true;
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.onerror = () => {
        useYouTube = false;
      };
      document.head.appendChild(tag);

      window.onYouTubeIframeAPIReady = () => {
        ytPlayer = new YT.Player("yt-player", {
          height: "0",
          width: "0",
          videoId: CONFIG.music.youtubeId,
          playerVars: { autoplay: 0, loop: 1, playlist: CONFIG.music.youtubeId },
          events: {
            onError: () => {
              useYouTube = false;
            },
          },
        });
      };
    }
  }

  function updateMusicUI(playing) {
    isPlaying = playing;
    iconPlay.hidden = playing;
    iconPause.hidden = !playing;
    musicEqualizer.classList.toggle("is-playing", playing);
    musicStatus.textContent = playing ? "Playing" : "Paused";
  }

  function playMusic() {
    if (useYouTube && ytPlayer && typeof ytPlayer.playVideo === "function") {
      ytPlayer.setVolume(parseFloat(musicVolume.value) * 100);
      ytPlayer.playVideo();
      updateMusicUI(true);
      return;
    }

    bgAudio
      .play()
      .then(() => updateMusicUI(true))
      .catch(() => {
        updateMusicUI(false);
      });
  }

  function pauseMusic() {
    if (useYouTube && ytPlayer && typeof ytPlayer.pauseVideo === "function") {
      ytPlayer.pauseVideo();
    }
    bgAudio.pause();
    updateMusicUI(false);
  }

  musicToggle.addEventListener("click", () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });

  musicVolume.addEventListener("input", (e) => {
    const vol = parseFloat(e.target.value);
    bgAudio.volume = vol;
    if (useYouTube && ytPlayer && typeof ytPlayer.setVolume === "function") {
      ytPlayer.setVolume(vol * 100);
    }
  });

  /* -------------------------------------------------------
     3. INTRO TRANSITION
  ------------------------------------------------------- */
  openSurpriseBtn.addEventListener("click", () => {
    introScreen.classList.add("is-leaving");
    mainContent.hidden = false;
    musicPlayer.hidden = false;

    requestAnimationFrame(() => {
      mainContent.classList.add("is-visible");
    });

    // Start music only after explicit user interaction
    playMusic();

    setTimeout(() => {
      introScreen.style.display = "none";
      initScrollReveal();
    }, 850);
  });

  /* -------------------------------------------------------
     4. LIGHTBOX GALLERY
  ------------------------------------------------------- */
  function openLightbox(index) {
    currentPhotoIndex = index;
    updateLightboxContent();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightboxContent() {
    const item = CONFIG.gallery[currentPhotoIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
  }

  function showPrevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + CONFIG.gallery.length) % CONFIG.gallery.length;
    updateLightboxContent();
  }

  function showNextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % CONFIG.gallery.length;
    updateLightboxContent();
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", showPrevPhoto);
  lightboxNext.addEventListener("click", showNextPhoto);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrevPhoto();
    if (e.key === "ArrowRight") showNextPhoto();
  });

  /* -------------------------------------------------------
     5. INTERACTIVE LOVE LETTER ENVELOPE
  ------------------------------------------------------- */
  function toggleEnvelope() {
    const isOpen = envelope.classList.toggle("is-open");
    envelope.setAttribute("aria-expanded", String(isOpen));
    toggleLetterBtn.textContent = isOpen ? "Close Letter" : "Open Letter";
  }

  envelope.addEventListener("click", toggleEnvelope);
  toggleLetterBtn.addEventListener("click", toggleEnvelope);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleEnvelope();
    }
  });

  /* -------------------------------------------------------
     6. SCROLL REVEAL
  ------------------------------------------------------- */
  function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* -------------------------------------------------------
     7. SUBTLE PARTICLES, FLOATING HEARTS & PETALS
  ------------------------------------------------------- */
  function initIntroParticles() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById("intro-particles");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      alpha: Math.random() * 0.6 + 0.2,
      speed: Math.random() * 0.015 + 0.005,
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      stars.forEach((s) => {
        s.alpha += s.speed;
        if (s.alpha > 0.85 || s.alpha < 0.15) s.speed *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(143, 45, 75, ${s.alpha * 0.45})`;
        ctx.fill();
      });
      if (introScreen.style.display !== "none") {
        requestAnimationFrame(draw);
      }
    }
    draw();
  }

  function initFloatingHearts() {
    if (prefersReducedMotion) return;
    const layer = document.getElementById("floating-hearts-layer");
    setInterval(() => {
      if (mainContent.hidden) return;
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = Math.random() > 0.4 ? "♥" : "✿";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${Math.random() * 12 + 12}px`;
      heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 80}px`);
      heart.style.animationDuration = `${Math.random() * 6 + 8}s`;
      layer.appendChild(heart);
      setTimeout(() => heart.remove(), 14500);
    }, 1300);
  }

  function initFallingPetals() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById("petals-canvas");
    const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const petals = Array.from({ length: 20 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 6 + 5,
      speedY: Math.random() * 0.8 + 0.4,
      speedX: Math.random() * 0.6 - 0.3,
      angle: Math.random() * Math.PI * 2,
    }));

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.3;
        p.angle += 0.02;
        if (p.y > canvas.height + 10) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = "rgba(222, 146, 173, 0.45)";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* -------------------------------------------------------
     8. FINAL SURPRISE BURST
  ------------------------------------------------------- */
  function triggerHeartBurst() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById("burst-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 48 }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 9,
      vy: (Math.random() - 0.7) * 9,
      size: Math.random() * 12 + 12,
      alpha: 1,
      char: Math.random() > 0.35 ? "❤️" : "🌸",
    }));

    function drawBurst() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.alpha -= 0.012;
        if (p.alpha > 0) {
          alive = true;
          ctx.globalAlpha = p.alpha;
          ctx.font = `${p.size}px sans-serif`;
          ctx.fillText(p.char, p.x, p.y);
        }
      });
      ctx.globalAlpha = 1;
      if (alive) requestAnimationFrame(drawBurst);
    }
    drawBurst();
  }

  finalSurpriseBtn.addEventListener("click", () => {
    finalSurpriseBtn.hidden = true;
    finalMessageBox.hidden = false;
    triggerHeartBurst();
  });

  // Initialize
  hydrateContent();
  setupMusic();
  initIntroParticles();
  initFloatingHearts();
  initFallingPetals();
})();
