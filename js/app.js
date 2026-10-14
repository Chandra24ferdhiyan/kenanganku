// Default Configuration for Chandra & Reva
    const DEFAULT_CONFIG = {
      partner1: "Chandra",
      partner2: "Reva",
      startDate: "2018-10-02T00:00:00",
      quote: "Do you think I have forgotten about you?",
      music: {
        title: "About You",
        artist: "The 1975",
        album: "Being Funny in a Foreign Language",
        url: "assets/The 1975  About You.mp3"
      }
    };

    // Default Curated Memories for Chandra & Reva
    const DEFAULT_MEMORIES = [
      {
        id: "mem-first-date",
        title: "First Date Kita",
        category: "first-date",
        date: "2018-10-02",
        locationName: "Cafe Lestari, Maguwoharjo, Sleman",
        lat: -7.7681,
        lng: 110.4312,
        photos: [
          "assets/first date.jpeg"
        ],
        photo: "assets/first date.jpeg",
        caption: "Hari pertama di mana semua cerita indah ini berawal.",
        note: "02 Oktober 2018 di Cafe Lestari, Maguwoharjo, Sleman. Momen yang tak akan pernah kulupakan. Hari di mana langkah kita mulai berjalan bersisian dan mengawali lembaran kisah terbaik bersama, Reva.",
        likes: 42
      },
      {
        id: "mem-blora",
        title: "Kenangan Manis di Blora",
        category: "perjalanan",
        date: "2020-09-12",
        locationName: "Blora, Jawa Tengah",
        lat: -6.9697,
        lng: 111.4184,
        photos: [
          "assets/blora.jpeg",
          "assets/blora 1.jpeg",
          "assets/blora 2.jpeg",
          "assets/blora 3.jpeg",
          "assets/blora 4.jpeg",
          "assets/blora 5.jpeg",
          "assets/sempro.jpeg"
        ],
        photo: "assets/blora.jpeg",
        caption: "Setiap sudut Blora selalu menyimpan hangatnya cerita kita.",
        note: "Menikmati waktu bersama di Blora, Jawa Tengah. Menatap senyummu yang selalu teduh dan tawa lepas yang membuat setiap langkah perjalanan terasa begitu berharga.",
        likes: 56
      },
      {
        id: "mem-home",
        title: "Pulang ke Rumah",
        category: "momen-manis",
        date: "2021-05-18",
        locationName: "Paranggupito, Wonogiri",
        lat: -8.2256,
        lng: 110.8752,
        photos: [
          "assets/home.jpeg",
          "assets/Home 1.jpeg",
          "assets/home 2.jpeg"
        ],
        photo: "assets/home.jpeg",
        caption: "Rumah adalah tempat ternyaman untuk selalu pulang bersamamu.",
        note: "Paranggupito, Wonogiri. Suasana damai dan ketenangan yang selalu kita rindukan. Tak butuh tempat mewah, bersamamu sudah terasa seperti pulang ke rumah yang sesungguhnya.",
        likes: 61
      },
      {
        id: "mem-jogja",
        title: "Romansa Sudut Yogyakarta",
        category: "perjalanan",
        date: "2021-12-24",
        locationName: "Yogyakarta",
        lat: -7.7956,
        lng: 110.3695,
        photos: [
          "assets/jogja.jpeg",
          "assets/jogja (2).jpeg",
          "assets/jogja 3.jpeg",
          "assets/jogja 4.jpeg",
          "assets/jogja 5.jpeg",
          "assets/jogja 6.jpeg",
          "assets/jogja 7.jpeg"
        ],
        photo: "assets/jogja.jpeg",
        caption: "Yogyakarta selalu punya seribu cara membuat kita jatuh cinta.",
        note: "Menyusuri malam di Yogyakarta, dari aroma kopi jalanan hingga hembusan angin malam yang menenangkan. Setiap sudut Jogja selalu punya melodi cinta tentang kita berdua.",
        likes: 74
      },
      {
        id: "mem-prau",
        title: "Negeri di Atas Awan, Gunung Prau",
        category: "perjalanan",
        date: "2022-07-30",
        locationName: "Gunung Prau, Wonosobo, Jawa Tengah",
        lat: -7.1873,
        lng: 109.9234,
        photos: [
          "assets/prau.jpeg",
          "assets/prau (2).jpeg",
          "assets/prau (3).jpeg",
          "assets/prau (4).jpeg",
          "assets/prau (5).jpeg",
          "assets/prau (6).jpeg"
        ],
        photo: "assets/prau.jpeg",
        caption: "Mendaki bersama hingga menyentuh awan dan mentari terbit.",
        note: "Gunung Prau, Wonosobo, Jawa Tengah. Dinginnya angin puncak dan lelahnya langkah terbayar lunas saat menyaksikan golden sunrise terindah bersamamu di atas awan.",
        likes: 85
      },
      {
        id: "mem-semarang",
        title: "Jelajah Kota Semarang",
        category: "perjalanan",
        date: "2023-02-14",
        locationName: "Semarang, Jawa Tengah",
        lat: -6.9667,
        lng: 110.4167,
        photos: [
          "assets/semarang.jpeg",
          "assets/semarang 1.jpeg",
          "assets/semarang 2.jpeg",
          "assets/semarang 3.jpeg",
          "assets/semarang 4.jpeg",
          "assets/semarang 5.jpeg"
        ],
        photo: "assets/semarang.jpeg",
        caption: "Keceriaan menyusuri setiap sudut Kota Semarang.",
        note: "Semarang, Jawa Tengah. Jalan-jalan santai, berburu kuliner, dan mengukir tawa di setiap destinasi kota yang kita singgahi bersama.",
        likes: 53
      },
      {
        id: "mem-telomoyo",
        title: "Triangel Sky View Gunung Telomoyo",
        category: "perjalanan",
        date: "2023-06-22",
        locationName: "Triangel Sky View Gunung Telomoyo Dalangan",
        lat: -7.3686,
        lng: 110.3986,
        photos: [
          "assets/telomoyo.jpeg",
          "assets/telomoyo (2).jpeg",
          "assets/telomoyo (3).jpeg"
        ],
        photo: "assets/telomoyo.jpeg",
        caption: "Menatap luasnya cakrawala dari ketinggian puncak Telomoyo.",
        note: "Triangel Sky View Gunung Telomoyo Dalangan. Pemandangan hamparan awan spektakuler dan udara sejuk yang melengkapi momen kebersamaan kita.",
        likes: 67
      },
      {
        id: "mem-ultah",
        title: "Perayaan Ulang Tahun Spesial",
        category: "momen-manis",
        date: "2023-10-18",
        locationName: "Blora, Jawa Tengah",
        lat: -6.9720,
        lng: 111.4220,
        photos: [
          "assets/ultah.jpeg",
          "assets/ultah (2).jpeg",
          "assets/ultah 3.jpeg"
        ],
        photo: "assets/ultah.jpeg",
        caption: "Merayakan hari lahirmu dengan penuh rasa syukur dan cinta.",
        note: "Blora, Jawa Tengah. Bertambahnya usiamu yang kurayakan dengan sejuta doa terbaik. Terima kasih telah selalu menjadi alasan di balik senyumku.",
        likes: 70
      },
      {
        id: "mem-wisuda",
        title: "Momen Wisuda di Semarang",
        category: "momen-manis",
        date: "2024-03-08",
        locationName: "Semarang",
        lat: -7.0506,
        lng: 110.4398,
        photos: [
          "assets/wisuda semarang.jpeg",
          "assets/wisuda semarang 1.jpeg",
          "assets/wisuda semarang 2.jpeg"
        ],
        photo: "assets/wisuda semarang.jpeg",
        caption: "Senyum kebanggaan di hari kelulusan yang luar biasa.",
        note: "Semarang. Hari wisuda yang penuh haru dan kebanggaan saat toga wisuda disematkan. Aku selalu menjadi saksi dan pendukung setiamu. Sangat bangga atas prestasimu, Reva!",
        likes: 95
      }
    ];

    // App State Management & Safe Migration
    let appConfig;
    let memories;

    try {
      const storedConfig = localStorage.getItem('love_story_config_v3');
      if (storedConfig) {
        appConfig = JSON.parse(storedConfig);
      } else {
        appConfig = DEFAULT_CONFIG;
        localStorage.setItem('love_story_config_v3', JSON.stringify(appConfig));
      }
    } catch (e) {
      appConfig = DEFAULT_CONFIG;
    }

    // Force override if old placeholder names are cached, outdated anniversary date, or outdated music url
    if (appConfig.partner1 === "Rian" || !appConfig.partner1 || !appConfig.partner2 || !appConfig.startDate || appConfig.startDate.includes("2025") || appConfig.startDate.includes("2024") || !appConfig.music || appConfig.music.url === "genuine" || (appConfig.music.url && appConfig.music.url.includes("about-you.mp3"))) {
      appConfig.partner1 = "Chandra";
      appConfig.partner2 = "Reva";
      appConfig.startDate = "2018-10-02T00:00:00";
      appConfig.music = DEFAULT_CONFIG.music;
      localStorage.setItem('love_story_config_v3', JSON.stringify(appConfig));
    } else if (appConfig.music && appConfig.music.title === "About You") {
      appConfig.music.url = DEFAULT_CONFIG.music.url;
      localStorage.setItem('love_story_config_v3', JSON.stringify(appConfig));
    }

    try {
      const storedMems = localStorage.getItem('love_story_memories_v4');
      memories = storedMems ? JSON.parse(storedMems) : null;

      // If no stored memories, still has old unsplash images, sempro is still in wisuda, or blora is missing sempro, update to real local photos
      const wisudaMem = memories && memories.find(m => m.id === 'mem-wisuda');
      const bloraMem = memories && memories.find(m => m.id === 'mem-blora');
      if (!memories || !Array.isArray(memories) || memories.length === 0 || 
          memories.some(m => m.locationName === 'Wait' || (m.photos && m.photos.some(p => p.includes('unsplash')))) || 
          (wisudaMem && wisudaMem.photos && wisudaMem.photos.includes('assets/sempro.jpeg')) ||
          (bloraMem && bloraMem.photos && !bloraMem.photos.includes('assets/sempro.jpeg'))) {
        memories = DEFAULT_MEMORIES;
        localStorage.setItem('love_story_memories_v4', JSON.stringify(memories));
      }
    } catch (e) {
      memories = DEFAULT_MEMORIES;
    }

    let currentFilter = 'all';

    function saveState() {
      localStorage.setItem('love_story_config_v3', JSON.stringify(appConfig));
      localStorage.setItem('love_story_memories_v4', JSON.stringify(memories));
    }

    // Clean Toast Notification
    function showToast(message, icon = "fa-check") {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'pointer-events-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-900 text-white text-[11px] shadow-xl border border-surface-800 transform transition-all duration-300 translate-y-2 opacity-0';
      toast.innerHTML = `<i class="fa-solid ${icon} text-accent-400 text-xs"></i><span class="font-medium">${message}</span>`;
      container.appendChild(toast);

      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
      });

      setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-1');
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    // Ambient & Gold Flake Particles
    let ambientActive = true;

    // Gold & Rose-Gold Flake Particle Canvas
    const goldCanvas = document.getElementById('gold-flake-canvas');
    const gCtx = goldCanvas ? goldCanvas.getContext('2d') : null;
    let flakesArray = [];

    function resizeGoldCanvas() {
      if (!goldCanvas) return;
      goldCanvas.width = window.innerWidth;
      goldCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeGoldCanvas);
    resizeGoldCanvas();

    class GoldFlake {
      constructor() { this.reset(); }
      reset() {
        const w = goldCanvas ? goldCanvas.width : (window.innerWidth || 1000);
        const h = goldCanvas ? goldCanvas.height : (window.innerHeight || 800);
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.size = Math.random() * 2.2 + 0.8;
        this.speedY = Math.random() * 0.25 + 0.08;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.opacity = Math.random() * 0.55 + 0.2;
        this.shimmerSpeed = Math.random() * 0.035 + 0.015;
        this.phase = Math.random() * Math.PI * 2;
        const colors = [
          '212, 175, 55',   // Classic Gold
          '232, 197, 186',  // Rose Gold
          '245, 222, 179',  // Champagne
          '196, 124, 108'   // Warm Terracotta Gold
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }
      update() {
        if (!goldCanvas) return;
        this.y += this.speedY;
        this.x += Math.sin(this.phase) * 0.3 + this.speedX;
        this.phase += this.shimmerSpeed;
        if (this.y > goldCanvas.height + 15) { this.reset(); this.y = -10; }
        if (this.x < -15) this.x = goldCanvas.width + 10;
        if (this.x > goldCanvas.width + 15) this.x = -10;
      }
      draw() {
        if (!gCtx) return;
        const currentOpacity = this.opacity * (0.6 + 0.4 * Math.sin(this.phase));
        gCtx.save();
        gCtx.beginPath();
        gCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        gCtx.fillStyle = `rgba(${this.color}, ${currentOpacity})`;
        gCtx.shadowColor = `rgba(${this.color}, 0.6)`;
        gCtx.shadowBlur = this.size * 2;
        gCtx.fill();
        gCtx.restore();
      }
    }

    if (goldCanvas && gCtx) {
      for (let i = 0; i < 42; i++) { flakesArray.push(new GoldFlake()); }
    }

    function animateGoldFlakes() {
      if (!gCtx || !goldCanvas) return;
      gCtx.clearRect(0, 0, goldCanvas.width, goldCanvas.height);
      if (ambientActive) {
        flakesArray.forEach(f => { f.update(); f.draw(); });
      }
      requestAnimationFrame(animateGoldFlakes);
    }
    if (goldCanvas && gCtx) {
      animateGoldFlakes();
    }

    // Ambient Falling Particle Canvas
    const canvas = document.getElementById('ambient-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let particlesArray = [];

    function resizeCanvas() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class AmbientParticle {
      constructor() { this.reset(); }
      reset() {
        const w = canvas ? canvas.width : (window.innerWidth || 1000);
        const h = canvas ? canvas.height : (window.innerHeight || 800);
        this.x = Math.random() * w;
        this.y = Math.random() * -h;
        this.size = Math.random() * 4 + 2.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.6 + 0.4;
        this.rotation = Math.random() * 360;
        this.rotSpeed = Math.random() * 1.2 - 0.6;
        this.opacity = Math.random() * 0.2 + 0.1;
        this.color = Math.random() > 0.5 ? 'rgba(196, 95, 75,' : 'rgba(217, 137, 120,';
      }
      update() {
        if (!canvas) return;
        this.y += this.speedY;
        this.x += Math.sin(this.y * 0.008) + this.speedX;
        this.rotation += this.rotSpeed;
        if (this.y > canvas.height + 15) { this.reset(); this.y = -10; }
      }
      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = `${this.color}${this.opacity})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    if (canvas && ctx) {
      for (let i = 0; i < 16; i++) { particlesArray.push(new AmbientParticle()); }
    }

    function animateAmbient() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (ambientActive) {
        particlesArray.forEach(p => { p.update(); p.draw(); });
      }
      requestAnimationFrame(animateAmbient);
    }
    if (canvas && ctx) {
      animateAmbient();
    }

    const toggleAmbientBtn = document.getElementById('toggle-ambient-btn');
    if (toggleAmbientBtn) {
      toggleAmbientBtn.addEventListener('click', () => {
        ambientActive = !ambientActive;
        if (ambientActive) {
          toggleAmbientBtn.classList.add('text-[#B25E4D]');
          showToast("Kilau serpihan emas diaktifkan", "fa-wand-magic-sparkles");
        } else {
          toggleAmbientBtn.classList.remove('text-[#B25E4D]');
          if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
          if (gCtx && goldCanvas) gCtx.clearRect(0, 0, goldCanvas.width, goldCanvas.height);
          showToast("Kilau visual dinonaktifkan", "fa-eye-slash");
        }
      });
    }

    // Hero & Live Counter Logic
    function updateHeroUI() {
      const p1 = document.getElementById('hero-partner-1');
      const p2 = document.getElementById('hero-partner-2');
      const quote = document.getElementById('hero-quote');
      if (p1) p1.innerText = (appConfig && appConfig.partner1) ? appConfig.partner1 : "Chandra";
      if (p2) p2.innerText = (appConfig && appConfig.partner2) ? appConfig.partner2 : "Reva";
      if (quote) quote.innerText = `"${(appConfig && appConfig.quote) ? appConfig.quote : "Do you think I have forgotten about you?"}"`;
    }

    function tickLoveCounter() {
      const now = new Date();
      const start = new Date(appConfig.startDate);
      const diffMs = now - start;

      const isCountdown = diffMs < 0;
      const absDiff = Math.abs(diffMs);

      const totalSeconds = Math.floor(absDiff / 1000);
      const days = Math.floor(totalSeconds / (3600 * 24));
      const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      const daysEl = document.getElementById('counter-days');
      const hoursEl = document.getElementById('counter-hours');
      const minsEl = document.getElementById('counter-minutes');
      const secsEl = document.getElementById('counter-seconds');
      if (daysEl) daysEl.innerText = days.toLocaleString('id-ID');
      if (hoursEl) hoursEl.innerText = String(hours).padStart(2, '0');
      if (minsEl) minsEl.innerText = String(minutes).padStart(2, '0');
      if (secsEl) secsEl.innerText = String(seconds).padStart(2, '0');
    }

    setInterval(tickLoveCounter, 1000);
    tickLoveCounter();
    updateHeroUI();

    // =========================================================================
    // AUDIO PLAYER & DREAM POP SYNTH ENGINE ("About You" by The 1975)
    // =========================================================================
    const audio = document.getElementById('romantic-audio');
    const heroVinylDisc = document.getElementById('hero-vinyl-disc');
    const heroPlayBtn = document.getElementById('hero-play-toggle-btn');
    const heroPlayIcon = document.getElementById('hero-play-icon');
    const heroPlayLabel = document.getElementById('hero-play-label');
    const heroSongTitle = document.getElementById('hero-song-title');
    const heroSongArtist = document.getElementById('hero-song-artist');
    const heroEqualizerBars = document.querySelectorAll('#hero-equalizer .sound-bar');
    const heroSeekBar = document.getElementById('hero-seek-bar');
    const heroSeekContainer = document.getElementById('hero-seek-container');
    const heroCurrentTime = document.getElementById('hero-current-time');
    const heroDuration = document.getElementById('hero-duration');

    let isPlaying = false;
    let audioContext = null;
    let synthInterval = null;
    let synthTimer = 0;

    // YouTube IFrame Player for Genuine "About You" by The 1975
    let ytPlayer = null;
    let ytReady = false;
    let ytProgressInterval = null;

    window.onYouTubeIframeAPIReady = function() {
      ytPlayer = new YT.Player('youtube-player', {
        height: '100',
        width: '100',
        videoId: 'tGv7CUutzqU',
        playerVars: {
          autoplay: 0, controls: 0, disablekb: 1,
          fs: 0, playsinline: 1, rel: 0
        },
        events: {
          'onReady': () => { ytReady = true; },
          'onStateChange': (event) => {
            if (event.data === YT.PlayerState.PLAYING) {
              setPlayingUIState(true);
              startTrackingProgress();
            } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
              setPlayingUIState(false);
              stopTrackingProgress();
            }
          }
        }
      });
    };

    function startTrackingProgress() {
      stopTrackingProgress();
      ytProgressInterval = setInterval(() => {
        if (ytPlayer && ytPlayer.getCurrentTime && ytPlayer.getDuration) {
          const cur = ytPlayer.getCurrentTime();
          const dur = ytPlayer.getDuration() || 326;
          if (heroCurrentTime) heroCurrentTime.innerText = formatTime(cur);
          if (heroDuration) heroDuration.innerText = formatTime(dur);
          if (heroSeekBar) heroSeekBar.style.width = `${(cur / dur) * 100}%`;
        }
      }, 500);
    }

    function stopTrackingProgress() {
      if (ytProgressInterval) clearInterval(ytProgressInterval);
    }

    function initAudioTrack(track) {
      if (!track) return;
      if (heroSongTitle) heroSongTitle.innerText = track.title || 'About You';
      if (heroSongArtist) heroSongArtist.innerText = track.artist || 'The 1975';
      if (audio) {
        if (track.url && track.url !== 'synth' && track.url !== 'synth-piano') {
          audio.src = encodeURI(track.url);
          if (typeof audio.load === 'function') audio.load();
        } else {
          audio.removeAttribute('src');
        }
      }
    }
    initAudioTrack(appConfig.music);

    function formatTime(secs) {
      if (isNaN(secs) || secs < 0) return "0:00";
      const m = Math.floor(secs / 60);
      const s = Math.floor(secs % 60);
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    function setPlayingUIState(playing) {
      isPlaying = playing;
      if (playing) {
        if (heroVinylDisc) heroVinylDisc.classList.remove('spin-vinyl-paused');
        if (heroPlayIcon) heroPlayIcon.className = "fa-solid fa-pause text-[10px]";
        if (heroPlayLabel) heroPlayLabel.innerText = "PAUSE";
        if (heroEqualizerBars) heroEqualizerBars.forEach(b => b.classList.remove('sound-bar-paused'));
      } else {
        if (heroVinylDisc) heroVinylDisc.classList.add('spin-vinyl-paused');
        if (heroPlayIcon) heroPlayIcon.className = "fa-solid fa-play text-[10px]";
        if (heroPlayLabel) heroPlayLabel.innerText = "PLAY";
        if (heroEqualizerBars) heroEqualizerBars.forEach(b => b.classList.add('sound-bar-paused'));
      }
    }

    function togglePlay() {
      if (isPlaying) {
        if (audio.src && !audio.paused) { audio.pause(); }
        if (ytPlayer && ytReady && ytPlayer.pauseVideo) {
          try { ytPlayer.pauseVideo(); } catch (e) {}
        }
        stopDreamPopSynth();
        stopTrackingProgress();
        setPlayingUIState(false);
      } else {
        if (audio.src && audio.src !== window.location.href && !appConfig.music.url.startsWith('synth')) {
          audio.play().then(() => {
            setPlayingUIState(true);
            const title = appConfig.music && appConfig.music.title ? appConfig.music.title : 'About You';
            const artist = appConfig.music && appConfig.music.artist ? appConfig.music.artist : 'The 1975';
            showToast(`Memutar '${title}' — ${artist}`, "fa-music");
          }).catch((err) => {
            console.warn("Audio playback issue, attempting fallback:", err);
            if (audio.src && audio.src.includes('about-you.mp3')) {
              audio.src = encodeURI('assets/The 1975  About You.mp3');
              audio.load();
              audio.play().then(() => {
                setPlayingUIState(true);
                showToast("Memutar 'About You' — The 1975", "fa-music");
              }).catch(() => playGenuineTrack());
            } else {
              playGenuineTrack();
            }
          });
        } else {
          playGenuineTrack();
        }
      }
    }

    function playGenuineTrack() {
      if (ytPlayer && ytReady && ytPlayer.playVideo) {
        try {
          ytPlayer.playVideo();
          setPlayingUIState(true);
          showToast("Memutar 'About You' — The 1975", "fa-music");
        } catch(e) {
          startDreamPopSynth();
          setPlayingUIState(true);
        }
      } else {
        startDreamPopSynth();
        setPlayingUIState(true);
        showToast("Memutar musik...", "fa-music");
      }
    }

    const heroVinylBtn = document.getElementById('hero-vinyl-btn');
    if (heroVinylBtn) heroVinylBtn.addEventListener('click', togglePlay);
    if (heroPlayBtn) heroPlayBtn.addEventListener('click', togglePlay);

    audio.addEventListener('loadedmetadata', () => {
      if (audio.duration && !isNaN(audio.duration)) {
        if (heroDuration) heroDuration.innerText = formatTime(audio.duration);
      }
    });

    audio.addEventListener('ended', () => {
      setPlayingUIState(false);
      if (heroSeekBar) heroSeekBar.style.width = '0%';
      if (heroCurrentTime) heroCurrentTime.innerText = '0:00';
    });

    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        const pct = `${(audio.currentTime / audio.duration) * 100}%`;
        if (heroSeekBar) heroSeekBar.style.width = pct;
        if (heroCurrentTime) heroCurrentTime.innerText = formatTime(audio.currentTime);
        if (heroDuration) heroDuration.innerText = formatTime(audio.duration);
      }
    });

    if (heroSeekContainer) {
      heroSeekContainer.addEventListener('click', (e) => {
        const rect = heroSeekContainer.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        if (audio.src && audio.duration) {
          audio.currentTime = ratio * audio.duration;
        } else if (ytPlayer && ytReady && ytPlayer.getDuration) {
          const dur = ytPlayer.getDuration() || 326;
          ytPlayer.seekTo(ratio * dur, true);
          if (heroCurrentTime) heroCurrentTime.innerText = formatTime(ratio * dur);
          if (heroSeekBar) heroSeekBar.style.width = `${ratio * 100}%`;
        }
      });
    }

    // Dream Pop Synthesizer Engine
    function startDreamPopSynth() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioContext) audioContext = new AudioCtx();
        if (audioContext.state === 'suspended') audioContext.resume();

        const chordProgressions = [
          [146.83, 220.00, 293.66, 369.99],
          [174.61, 220.00, 277.18, 369.99],
          [123.47, 185.00, 246.94, 293.66],
          [196.00, 246.94, 293.66, 392.00]
        ];

        let chordIdx = 0;
        synthTimer = 0;

        function playChord(chord) {
          if (!isPlaying) return;
          const now = audioContext.currentTime;
          chord.forEach((freq, idx) => {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            const filter = audioContext.createBiquadFilter();
            osc.type = idx === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, now);
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(900, now);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.045, now + 0.4);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
            osc.connect(filter);
            filter.connect(gain);
            gain.connect(audioContext.destination);
            osc.start(now);
            osc.stop(now + 2.9);
          });
        }

        playChord(chordProgressions[0]);
        synthInterval = setInterval(() => {
          if (!isPlaying) return;
          chordIdx = (chordIdx + 1) % chordProgressions.length;
          playChord(chordProgressions[chordIdx]);
          synthTimer += 2;
          if (heroCurrentTime) heroCurrentTime.innerText = formatTime(synthTimer % 225);
          if (heroDuration) heroDuration.innerText = "3:45";
          if (heroSeekBar) heroSeekBar.style.width = `${((synthTimer % 225) / 225) * 100}%`;
        }, 2000);
      } catch (err) {
        console.warn("Web Audio API not supported", err);
      }
    }

    // iOS Audio Context & Touch Unlock Handler
    const unlockAudioForIOS = () => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx && !audioContext) {
          audioContext = new AudioCtx();
        }
        if (audioContext && audioContext.state === 'suspended') {
          audioContext.resume().catch(() => {});
        }
      } catch (e) {}
      window.removeEventListener('touchstart', unlockAudioForIOS);
      window.removeEventListener('touchend', unlockAudioForIOS);
      window.removeEventListener('click', unlockAudioForIOS);
    };
    window.addEventListener('touchstart', unlockAudioForIOS, { passive: true });
    window.addEventListener('touchend', unlockAudioForIOS, { passive: true });
    window.addEventListener('click', unlockAudioForIOS, { passive: true });

    function stopDreamPopSynth() {
      if (synthInterval) clearInterval(synthInterval);
    }

    // Spotify Embed Toggle
    const spotifyWrapper = document.getElementById('spotify-embed-wrapper');
    document.getElementById('toggle-spotify-embed-btn').addEventListener('click', () => {
      spotifyWrapper.classList.toggle('hidden');
      if (!spotifyWrapper.classList.contains('hidden')) {
        showToast("Spotify player dibuka", "fa-brands fa-spotify");
      }
    });
    document.getElementById('close-spotify-btn').addEventListener('click', () => {
      spotifyWrapper.classList.add('hidden');
    });

    // Local MP3 Upload
    document.getElementById('local-audio-file-input').addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (!file) return;
      const fileUrl = URL.createObjectURL(file);
      appConfig.music = {
        title: file.name.replace(/\.[^/.]+$/, "") || "About You",
        artist: "The 1975 (File Pribadi)",
        album: "Koleksi Chandra & Reva",
        url: fileUrl
      };
      saveState();
      initAudioTrack(appConfig.music);
      document.getElementById('music-modal').classList.add('hidden');
      if (isPlaying) togglePlay();
      togglePlay();
      showToast("Lagu dimuat dari perangkat", "fa-file-audio");
    });

    // =========================================================================
    // GALLERY & LIGHTBOX
    // =========================================================================
    const polaroidGrid = document.getElementById('polaroid-grid');
    const emptyState = document.getElementById('gallery-empty-state');

    function renderMemories() {
      polaroidGrid.innerHTML = '';
      const filtered = memories.filter(m => currentFilter === 'all' || m.category === currentFilter);

      document.getElementById('count-all').innerText = memories.length;

      if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
      } else {
        emptyState.classList.add('hidden');
      }

      filtered.forEach((item, cardIdx) => {
        const photos = (item.photos && item.photos.length > 0) ? item.photos : [item.photo || 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80'];
        const hasMultiple = photos.length > 1;

        const card = document.createElement('div');
        card.className = "perspective-1000 group card-enter";
        card.style.animationDelay = `${cardIdx * 80}ms`;

        card.innerHTML = `
          <div id="card-inner-${item.id}" class="transform-style-3d transition-transform duration-700 relative w-full h-[430px] rounded-2xl">

            <!-- FRONT -->
            <div class="backface-hidden absolute inset-0 w-full h-full bg-white/95 p-3.5 pb-4 rounded-2xl border border-[#E8C5BA]/80 flex flex-col justify-between shadow-[0_4px_20px_rgba(180,140,120,0.06)] hover:shadow-[0_8px_30px_rgba(180,140,120,0.12)] transition-all select-none">

              <!-- Photo -->
              <div class="relative w-full h-[230px] xs:h-[240px] bg-surface-100 rounded-xl overflow-hidden group/img select-none">
                <img id="card-img-${item.id}" src="${photos[0]}" alt="${item.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-105" onerror="this.src='https://placehold.co/600x400/F5F5F4/44403C?text=Kenangan'">

                <div class="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition flex items-center justify-center pointer-events-none z-10">
                  <button class="view-lightbox-btn pointer-events-auto min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-xl bg-white/95 text-surface-900 text-xs font-semibold shadow hover:bg-white flex items-center justify-center gap-1.5" data-id="${item.id}">
                    <i class="fa-solid fa-expand text-[11px]"></i> Perbesar
                  </button>
                </div>

                <!-- Counter Badge -->
                ${hasMultiple ? `
                  <span class="absolute top-2 left-2 z-20 text-[9px] font-bold px-2 py-1 rounded-md bg-black/55 text-white backdrop-blur-sm flex items-center gap-1 pointer-events-none">
                    <i class="fa-regular fa-images text-[8px]"></i> <span id="counter-text-${item.id}">1/${photos.length}</span>
                  </span>
                ` : ''}

                <!-- Category -->
                <span class="absolute top-2 right-2 text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-md bg-white/90 text-surface-700 shadow-sm backdrop-blur-sm z-20">
                  ${getCategoryLabel(item.category)}
                </span>

                <!-- Carousel Arrows (Min touch area) -->
                ${hasMultiple ? `
                  <button class="prev-photo-btn absolute left-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-surface-900 flex items-center justify-center text-xs shadow-md transition z-20 active:scale-95 cursor-pointer" data-id="${item.id}" aria-label="Foto sebelumnya">
                    <i class="fa-solid fa-chevron-left"></i>
                  </button>
                  <button class="next-photo-btn absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-surface-900 flex items-center justify-center text-xs shadow-md transition z-20 active:scale-95 cursor-pointer" data-id="${item.id}" aria-label="Foto selanjutnya">
                    <i class="fa-solid fa-chevron-right"></i>
                  </button>
                  <div class="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 z-20 bg-black/35 backdrop-blur-sm px-2 py-1 rounded-full">
                    ${photos.map((_, pIdx) => `
                      <span id="dot-${item.id}-${pIdx}" class="w-1.5 h-1.5 rounded-full transition-all duration-200 ${pIdx === 0 ? 'bg-white w-3' : 'bg-white/40'}"></span>
                    `).join('')}
                  </div>
                ` : ''}
              </div>

              <!-- Caption -->
              <div class="pt-2.5 px-0.5 flex-1 min-h-0">
                <h4 class="font-semibold text-sm sm:text-base text-surface-900 truncate">${item.title}</h4>
                <p class="font-handwriting text-lg sm:text-xl text-surface-600 line-clamp-1 leading-snug mt-0.5">"${item.caption}"</p>
                <p class="text-[11px] text-surface-400 mt-1 flex items-center gap-1.5 font-medium truncate">
                  <i class="fa-solid fa-location-dot text-accent-500 text-[10px]"></i> ${item.locationName}
                </p>
              </div>

              <!-- Action Bar (Thumb-friendly >= 44px) -->
              <div class="pt-2 border-t border-surface-100 flex items-center justify-end">
                <button class="flip-card-btn w-full min-h-[44px] text-xs text-surface-700 hover:text-surface-900 font-semibold flex items-center justify-center gap-1.5 bg-surface-50 hover:bg-surface-100 active:bg-surface-200 px-3.5 py-2 rounded-xl transition cursor-pointer" data-id="${item.id}">
                  Buka Catatan <i class="fa-solid fa-arrow-right text-[10px]"></i>
                </button>
              </div>
            </div>

            <!-- BACK -->
            <div class="backface-hidden rotate-y-180 absolute inset-0 w-full h-full bg-[#FAF6F0] p-4 sm:p-5 rounded-2xl border border-[#E8C5BA]/80 flex flex-col justify-between shadow-sm">
              <div>
                <div class="flex items-center justify-between pb-2.5 border-b border-surface-200">
                  <span class="text-[11px] font-semibold text-surface-500 uppercase tracking-widest">Catatan Pribadi</span>
                  <button class="flip-card-btn min-w-[44px] min-h-[44px] flex items-center justify-center text-surface-400 hover:text-surface-700 p-1" data-id="${item.id}">
                    <i class="fa-solid fa-xmark text-base"></i>
                  </button>
                </div>

                <div class="mt-3">
                  <h4 class="font-serif text-lg font-bold text-surface-900 mb-1.5">${item.title}</h4>
                  <div class="max-h-[200px] overflow-y-auto pr-1">
                    <p class="font-handwriting text-xl text-surface-700 leading-relaxed whitespace-pre-line">
                      ${item.note}
                    </p>
                  </div>
                </div>
              </div>

              <div class="pt-2.5 border-t border-surface-200 flex items-center justify-between">
                <button class="fly-to-map-btn min-h-[44px] text-xs font-semibold text-surface-600 hover:text-surface-900 flex items-center gap-1.5 transition px-2 rounded-lg" data-id="${item.id}">
                  <i class="fa-solid fa-location-crosshairs text-accent-500 text-xs"></i> Lihat di Peta
                </button>
                <button class="delete-memory-btn min-w-[44px] min-h-[44px] flex items-center justify-center text-xs text-surface-400 hover:text-red-500 transition rounded-lg" data-id="${item.id}" title="Hapus">
                  <i class="fa-regular fa-trash-can text-sm"></i>
                </button>
              </div>
            </div>

          </div>
        `;
        polaroidGrid.appendChild(card);
      });

      attachGalleryEventListeners();
    }

    function getCategoryLabel(cat) {
      switch(cat) {
        case 'first-date':
        case 'kencan': return 'First Date';
        case 'perjalanan':
        case 'liburan': return 'Perjalanan';
        case 'momen-manis':
        case 'random':
        case 'kuliner': return 'Momen Manis';
        default: return 'Momen Manis';
      }
    }

    function formatDateIndo(dateStr) {
      if (!dateStr) return '';
      const d = new Date(dateStr);
      return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    }

    const cardPhotoIndices = {};

    function attachGalleryEventListeners() {
      document.querySelectorAll('.flip-card-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const id = btn.getAttribute('data-id');
          const inner = document.getElementById(`card-inner-${id}`);
          if (inner) inner.classList.toggle('card-flipped');
        };
      });

      document.querySelectorAll('.prev-photo-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const id = btn.getAttribute('data-id');
          const item = memories.find(m => m.id === id);
          if (!item || !item.photos || item.photos.length <= 1) return;
          if (cardPhotoIndices[id] === undefined) cardPhotoIndices[id] = 0;
          cardPhotoIndices[id] = (cardPhotoIndices[id] - 1 + item.photos.length) % item.photos.length;
          updateCardPhotoDisplay(id, item, cardPhotoIndices[id]);
        };
      });

      document.querySelectorAll('.next-photo-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const id = btn.getAttribute('data-id');
          const item = memories.find(m => m.id === id);
          if (!item || !item.photos || item.photos.length <= 1) return;
          if (cardPhotoIndices[id] === undefined) cardPhotoIndices[id] = 0;
          cardPhotoIndices[id] = (cardPhotoIndices[id] + 1) % item.photos.length;
          updateCardPhotoDisplay(id, item, cardPhotoIndices[id]);
        };
      });

      function updateCardPhotoDisplay(id, item, curIdx) {
        const img = document.getElementById(`card-img-${id}`);
        const counterText = document.getElementById(`counter-text-${id}`);
        if (img) img.src = item.photos[curIdx];
        if (counterText) counterText.innerText = `${curIdx + 1}/${item.photos.length}`;
        item.photos.forEach((_, pIdx) => {
          const dot = document.getElementById(`dot-${id}-${pIdx}`);
          if (dot) {
            dot.className = `w-1 h-1 rounded-full transition-all duration-200 ${pIdx === curIdx ? 'bg-white w-2.5' : 'bg-white/40'}`;
          }
        });
      }

      document.querySelectorAll('.view-lightbox-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const id = btn.getAttribute('data-id');
          const item = memories.find(m => m.id === id);
          const curIdx = cardPhotoIndices[id] || 0;
          if (item) openLightbox(item, curIdx);
        };
      });

      document.querySelectorAll('.delete-memory-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          deleteMemory(btn.getAttribute('data-id'));
        };
      });

      document.querySelectorAll('.fly-to-map-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const item = memories.find(m => m.id === btn.getAttribute('data-id'));
          if (item) jumpToMapLocation(item);
        };
      });
    }

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => {
          b.className = "filter-btn px-3.5 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-wider transition bg-white text-surface-600 hover:bg-surface-100 border border-surface-200";
        });
        btn.className = "filter-btn active px-3.5 py-1.5 rounded-lg text-[11px] font-semibold uppercase tracking-wider transition bg-surface-900 text-white";
        currentFilter = btn.getAttribute('data-category');
        renderMemories();
      });
    });

    // Multi-Photo Lightbox
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxThumbnails = document.getElementById('lightbox-thumbnails');
    const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
    const lightboxNextBtn = document.getElementById('lightbox-next-btn');

    let activeLightboxMemory = null;
    let activeLightboxIndex = 0;

    function openLightbox(item, startIdx = 0) {
      activeLightboxMemory = item;
      const photos = (item.photos && item.photos.length > 0) ? item.photos : [item.photo];
      activeLightboxIndex = Math.max(0, Math.min(photos.length - 1, startIdx));
      updateLightboxContent();
      lightboxModal.classList.remove('hidden');
    }

    function updateLightboxContent() {
      if (!activeLightboxMemory) return;
      const photos = (activeLightboxMemory.photos && activeLightboxMemory.photos.length > 0) ? activeLightboxMemory.photos : [activeLightboxMemory.photo];

      lightboxImg.src = photos[activeLightboxIndex];
      lightboxTitle.innerText = activeLightboxMemory.title;
      lightboxCaption.innerText = activeLightboxMemory.caption;
      lightboxCounter.innerText = `Foto ${activeLightboxIndex + 1} dari ${photos.length}`;

      lightboxPrevBtn.classList.toggle('hidden', photos.length <= 1);
      lightboxNextBtn.classList.toggle('hidden', photos.length <= 1);

      lightboxThumbnails.innerHTML = '';
      if (photos.length > 1) {
        photos.forEach((src, idx) => {
          const thumb = document.createElement('img');
          thumb.src = src;
          thumb.className = `w-10 h-10 rounded-lg object-cover cursor-pointer transition border-2 flex-shrink-0 ${idx === activeLightboxIndex ? 'border-accent-400 scale-105 opacity-100' : 'border-white/20 opacity-50 hover:opacity-80'}`;
          thumb.onclick = (e) => { e.stopPropagation(); activeLightboxIndex = idx; updateLightboxContent(); };
          lightboxThumbnails.appendChild(thumb);
        });
      }
    }

    lightboxPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!activeLightboxMemory) return;
      const photos = activeLightboxMemory.photos || [activeLightboxMemory.photo];
      activeLightboxIndex = (activeLightboxIndex - 1 + photos.length) % photos.length;
      updateLightboxContent();
    });

    lightboxNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!activeLightboxMemory) return;
      const photos = activeLightboxMemory.photos || [activeLightboxMemory.photo];
      activeLightboxIndex = (activeLightboxIndex + 1) % photos.length;
      updateLightboxContent();
    });

    window.addEventListener('keydown', (e) => {
      if (lightboxModal.classList.contains('hidden')) return;
      if (e.key === 'ArrowLeft') lightboxPrevBtn.click();
      else if (e.key === 'ArrowRight') lightboxNextBtn.click();
      else if (e.key === 'Escape') lightboxModal.classList.add('hidden');
    });

    document.getElementById('close-lightbox-btn').addEventListener('click', () => {
      lightboxModal.classList.add('hidden');
    });
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) lightboxModal.classList.add('hidden');
    });

    // =========================================================================
    // LEAFLET REAL SATELLITE INTERACTIVE MAP (Active Satellite Only & Search)
    // =========================================================================
    let map;
    let markersLayer;
    let satelliteLayer;

    function initMap() {
      if (typeof L === 'undefined') {
        console.warn("Leaflet library not yet loaded, retrying in 250ms...");
        setTimeout(initMap, 250);
        return;
      }
      const mapContainer = document.getElementById('journey-map');
      if (!mapContainer) return;

      if (map) {
        map.invalidateSize();
        renderMapMarkers();
        return;
      }

      map = L.map('journey-map', {
        zoomControl: false,
        attributionControl: false,
        fadeAnimation: true,
        zoomAnimation: true,
        tap: false // Crucial for iOS Safari / iPhone touch tap handling
      }).setView([-7.25, 110.50], 8);

      if (L.control && L.control.zoom) {
        L.control.zoom({ position: 'topright' }).addTo(map);
      }

      // Esri World Imagery (Pure Real High-Resolution Satellite Photography)
      satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: '',
        maxZoom: 19,
        crossOrigin: true
      }).addTo(map);

      // Fallback in case of tile load error
      satelliteLayer.on('tileerror', function() {
        if (!map._hasOsmFallback) {
          map._hasOsmFallback = true;
          L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19
          }).addTo(map);
        }
      });

      markersLayer = L.layerGroup().addTo(map);

      // Real Location Search (Nominatim Geocoding API)
      const searchForm = document.getElementById('map-search-form');
      const searchInput = document.getElementById('map-search-input');
      if (searchForm && searchInput) {
        searchForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const query = searchInput.value.trim();
          if (query) searchRealLocation(query);
        });
      }

      map.on('click', function(e) {
        const { lat, lng } = e.latlng;
        document.getElementById('input-lat').value = lat.toFixed(5);
        document.getElementById('input-lng').value = lng.toFixed(5);
        openAddMemoryModal();
        showToast("Koordinat terpilih dari peta", "fa-location-dot");
      });

      renderMapMarkers();

      // Trigger size invalidation multiple times to guarantee tiles render seamlessly
      setTimeout(() => { if (map) map.invalidateSize(); }, 200);
      setTimeout(() => { if (map) map.invalidateSize(); }, 600);
      setTimeout(() => { if (map) map.invalidateSize(); }, 1500);
    }

    async function searchRealLocation(query) {
      showToast(`Mencari "${query}"...`, "fa-magnifying-glass");
      try {
        const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`);
        const data = await resp.json();
        if (data && data.length > 0) {
          const lat = parseFloat(data[0].lat);
          const lon = parseFloat(data[0].lon);
          map.flyTo([lat, lon], 16, { duration: 1.5 });

          L.popup()
            .setLatLng([lat, lon])
            .setContent(`<div class="p-1.5 font-sans text-xs"><b>${data[0].display_name.split(',')[0]}</b><br><span class="text-stone-500 text-[10px]">${data[0].display_name}</span></div>`)
            .openOn(map);

          document.getElementById('input-lat').value = lat.toFixed(5);
          document.getElementById('input-lng').value = lon.toFixed(5);
          document.getElementById('input-location').value = data[0].display_name.split(',').slice(0, 2).join(', ');
          showToast(`Ditemukan: ${data[0].display_name.split(',')[0]}`, "fa-location-dot");
        } else {
          showToast("Lokasi tidak ditemukan", "fa-triangle-exclamation");
        }
      } catch (err) {
        showToast("Gagal memuat pencarian", "fa-triangle-exclamation");
      }
    }

    function createCustomPin() {
      return L.divIcon({
        html: `<div class="map-pin-pulse flex items-center justify-center cursor-pointer">
          <div class="w-7 h-7 rounded-full bg-gradient-to-tr from-surface-900 to-accent-600 shadow border-2 border-white flex items-center justify-center text-white text-[10px]">
            <i class="fa-solid fa-location-dot"></i>
          </div>
        </div>`,
        className: 'custom-map-pin',
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        popupAnchor: [0, -28]
      });
    }

    function renderMapMarkers() {
      if (!map || !markersLayer) return;
      markersLayer.clearLayers();

      const placesList = document.getElementById('places-list');
      placesList.innerHTML = '';
      document.getElementById('places-count-badge').innerText = `${memories.length} Lokasi`;

      const bounds = [];

      memories.forEach(item => {
        if (item.lat && item.lng) {
          bounds.push([item.lat, item.lng]);

          const marker = L.marker([item.lat, item.lng], { icon: createCustomPin() });
          const firstPhoto = (item.photos && item.photos[0]) || item.photo || 'https://placehold.co/400x250/F5F5F4/44403C?text=Foto';

          marker.bindPopup(`
            <div class="p-1.5 max-w-[200px]">
              <img src="${firstPhoto}" class="w-full h-20 object-cover rounded-lg mb-1.5" onerror="this.src='https://placehold.co/400x250/F5F5F4/44403C?text=Foto'">
              <span class="text-[9px] font-bold uppercase tracking-wider text-accent-600">${getCategoryLabel(item.category)}</span>
              <h5 class="font-serif font-bold text-xs text-surface-900 mt-0.5">${item.title}</h5>
              <p class="font-handwriting text-sm text-surface-600 mt-1 line-clamp-2">"${item.caption}"</p>
            </div>
          `);
          markersLayer.addLayer(marker);

          const placeCard = document.createElement('div');
          placeCard.className = "p-3 min-h-[50px] rounded-xl bg-surface-50 hover:bg-surface-100 border border-surface-200/70 cursor-pointer transition-all flex items-center justify-between group hover:-translate-y-px active:scale-[0.99]";
          placeCard.innerHTML = `
            <div class="flex items-center gap-2.5 min-w-0">
              <img src="${firstPhoto}" class="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-surface-200" onerror="this.src='https://placehold.co/80/F5F5F4/44403C?text=Foto'">
              <div class="truncate">
                <h5 class="text-[11px] font-semibold text-surface-900 group-hover:text-accent-600 transition truncate">${item.title}</h5>
                <p class="text-[10px] text-surface-500 truncate"><i class="fa-solid fa-location-dot text-accent-400 text-[8px] mr-0.5"></i>${item.locationName}</p>
              </div>
            </div>
            <i class="fa-solid fa-chevron-right text-[10px] text-surface-300 group-hover:text-surface-700 transition ml-1.5"></i>
          `;
          placeCard.addEventListener('click', () => jumpToMapLocation(item));
          placesList.appendChild(placeCard);
        }
      });

      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
      }
    }

    function jumpToMapLocation(item) {
      if (!map) return;
      document.getElementById('section-map').scrollIntoView({ behavior: 'smooth' });
      map.flyTo([item.lat, item.lng], 15, { duration: 1.5 });
      setTimeout(() => {
        markersLayer.eachLayer(layer => {
          const latLng = layer.getLatLng();
          if (latLng.lat.toFixed(4) === item.lat.toFixed(4) && latLng.lng.toFixed(4) === item.lng.toFixed(4)) {
            layer.openPopup();
          }
        });
      }, 1500);
    }

    // =========================================================================
    // MODALS & MULTI-PHOTO UPLOAD
    // =========================================================================
    const addModal = document.getElementById('add-memory-modal');
    function openAddMemoryModal() { addModal.classList.remove('hidden'); }
    function closeAddMemoryModal() { addModal.classList.add('hidden'); }
    document.getElementById('open-add-memory-btn').addEventListener('click', openAddMemoryModal);
    document.getElementById('close-add-modal-btn').addEventListener('click', closeAddMemoryModal);
    document.getElementById('cancel-add-modal-btn').addEventListener('click', closeAddMemoryModal);

    let uploadedMemoryPhotosList = [];
    const photoFilesInput = document.getElementById('input-photo-files');
    const previewContainer = document.getElementById('upload-preview-container');
    const uploadCountLabel = document.getElementById('upload-count-label');

    if (photoFilesInput) {
      photoFilesInput.addEventListener('change', function(e) {
        const files = Array.from(e.target.files);
        if (!files || files.length === 0) return;
        let loaded = 0;
        files.forEach(file => {
          const reader = new FileReader();
          reader.onload = function(evt) {
            uploadedMemoryPhotosList.push(evt.target.result);
            loaded++;
            if (loaded === files.length) renderUploadPreviews();
          };
          reader.readAsDataURL(file);
        });
      });
    }

    function renderUploadPreviews() {
      if (!previewContainer) return;
      if (uploadedMemoryPhotosList.length === 0) {
        previewContainer.classList.add('hidden');
        previewContainer.innerHTML = '';
        if (uploadCountLabel) uploadCountLabel.innerText = "Pilih 1 atau beberapa foto";
        return;
      }
      previewContainer.classList.remove('hidden');
      previewContainer.innerHTML = '';
      if (uploadCountLabel) uploadCountLabel.innerText = `${uploadedMemoryPhotosList.length} foto dipilih`;

      uploadedMemoryPhotosList.forEach((src, idx) => {
        const thumb = document.createElement('div');
        thumb.className = "relative w-12 h-12 rounded-lg overflow-hidden border border-surface-200 group flex-shrink-0";
        thumb.innerHTML = `
          <img src="${src}" class="w-full h-full object-cover">
          <button type="button" class="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-[10px]">
            <i class="fa-solid fa-trash"></i>
          </button>
        `;
        thumb.querySelector('button').onclick = () => {
          uploadedMemoryPhotosList.splice(idx, 1);
          renderUploadPreviews();
        };
        previewContainer.appendChild(thumb);
      });
    }

    document.getElementById('add-memory-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const textUrls = (document.getElementById('input-photos-text').value.trim() || "")
        .split(/[\n,]+/).map(u => u.trim()).filter(u => u.length > 0);
      const allPhotos = [...uploadedMemoryPhotosList, ...textUrls];
      if (allPhotos.length === 0) {
        allPhotos.push("https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80");
      }

      const newMem = {
        id: 'mem-' + Date.now(),
        title: document.getElementById('input-title').value.trim(),
        category: document.getElementById('input-category').value,
        date: document.getElementById('input-date').value,
        locationName: document.getElementById('input-location').value.trim(),
        lat: parseFloat(document.getElementById('input-lat').value) || -6.2088,
        lng: parseFloat(document.getElementById('input-lng').value) || 106.8456,
        photos: allPhotos,
        photo: allPhotos[0],
        caption: document.getElementById('input-caption').value.trim(),
        note: document.getElementById('input-note').value.trim(),
        likes: 1
      };

      memories.unshift(newMem);
      saveState();
      renderMemories();
      renderMapMarkers();
      closeAddMemoryModal();
      document.getElementById('add-memory-form').reset();
      uploadedMemoryPhotosList = [];
      renderUploadPreviews();
      showToast("Momen baru tersimpan", "fa-check");
    });

    function deleteMemory(id) {
      const idx = memories.findIndex(m => m.id === id);
      if (idx !== -1) {
        const item = memories[idx];
        memories.splice(idx, 1);
        saveState();
        renderMemories();
        renderMapMarkers();
        showToast(`"${item.title}" dihapus`, "fa-trash-can");
      }
    }

    // Config Modal
    const configModal = document.getElementById('config-modal');
    function openConfigModal() {
      const p1 = document.getElementById('cfg-partner-1');
      const p2 = document.getElementById('cfg-partner-2');
      const q = document.getElementById('cfg-quote');
      if (p1) p1.value = appConfig.partner1;
      if (p2) p2.value = appConfig.partner2;
      if (q) q.value = appConfig.quote;
      configModal.classList.remove('hidden');
    }
    const openCfgBtn = document.getElementById('open-config-btn');
    if (openCfgBtn) openCfgBtn.addEventListener('click', openConfigModal);
    const closeCfgBtn = document.getElementById('close-config-modal-btn');
    if (closeCfgBtn) closeCfgBtn.addEventListener('click', () => configModal.classList.add('hidden'));

    const cfgForm = document.getElementById('config-form');
    if (cfgForm) {
      cfgForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const p1 = document.getElementById('cfg-partner-1');
        const p2 = document.getElementById('cfg-partner-2');
        const q = document.getElementById('cfg-quote');
        if (p1) appConfig.partner1 = p1.value.trim();
        if (p2) appConfig.partner2 = p2.value.trim();
        if (q) appConfig.quote = q.value.trim();
        saveState();
        updateHeroUI();
        tickLoveCounter();
        configModal.classList.add('hidden');
        showToast("Data diperbarui", "fa-heart");
      });
    }

    // Music Modal
    const musicModal = document.getElementById('music-modal');
    const openMusicModalBtn = document.getElementById('open-music-modal-btn');
    if (openMusicModalBtn) openMusicModalBtn.addEventListener('click', () => musicModal.classList.remove('hidden'));

    const heroOpenMusicBtn = document.getElementById('hero-open-music-modal-btn');
    if (heroOpenMusicBtn) heroOpenMusicBtn.addEventListener('click', () => musicModal.classList.remove('hidden'));


    const closeMusicModalBtn = document.getElementById('close-music-modal-btn');
    if (closeMusicModalBtn) closeMusicModalBtn.addEventListener('click', () => musicModal.classList.add('hidden'));

    document.querySelectorAll('.preset-song-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        appConfig.music = {
          title: btn.getAttribute('data-title'),
          artist: btn.getAttribute('data-artist'),
          url: btn.getAttribute('data-url')
        };
        saveState();
        initAudioTrack(appConfig.music);
        musicModal.classList.add('hidden');
        if (isPlaying) togglePlay();
        togglePlay();
      });
    });

    document.getElementById('custom-music-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('custom-music-title').value.trim() || "About You - The 1975";
      const url = document.getElementById('custom-music-url').value.trim();
      if (!url) return;
      appConfig.music = { title, artist: "Pilihan Pasangan", url };
      saveState();
      initAudioTrack(appConfig.music);
      musicModal.classList.add('hidden');
      if (isPlaying) togglePlay();
      togglePlay();
      showToast("Audio diterapkan", "fa-music");
    });

    // Export / Backup
    const exportModal = document.getElementById('export-modal');
    const jsonArea = document.getElementById('json-export-area');

    function refreshExportData() {
      jsonArea.value = JSON.stringify({ config: appConfig, memories: memories }, null, 2);
    }

    document.getElementById('open-export-btn').addEventListener('click', () => {
      refreshExportData();
      exportModal.classList.remove('hidden');
    });
    document.getElementById('close-export-modal-btn').addEventListener('click', () => exportModal.classList.add('hidden'));

    document.getElementById('copy-json-btn').addEventListener('click', () => {
      jsonArea.select();
      document.execCommand('copy');
      showToast("Data JSON disalin", "fa-copy");
    });

    document.getElementById('download-json-btn').addEventListener('click', () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(jsonArea.value);
      const a = document.createElement('a');
      a.setAttribute("href", dataStr);
      a.setAttribute("download", `kenangan-${appConfig.partner1}-${appConfig.partner2}.json`);
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast("File diunduh", "fa-download");
    });

    document.getElementById('import-file-input').addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(event) {
        try {
          const imported = JSON.parse(event.target.result);
          if (imported.config && imported.memories) {
            appConfig = imported.config;
            memories = imported.memories;
            saveState();
            updateHeroUI();
            tickLoveCounter();
            initAudioTrack(appConfig.music);
            renderMemories();
            renderMapMarkers();
            refreshExportData();
            exportModal.classList.add('hidden');
            showToast("Data dipulihkan", "fa-check");
          } else {
            showToast("Format JSON tidak sesuai", "fa-triangle-exclamation");
          }
        } catch (err) {
          showToast("Gagal membaca file", "fa-triangle-exclamation");
        }
      };
      reader.readAsText(file);
    });

    // Bootstrap
    function bootstrap() {
      document.body.classList.remove('theme-dark', 'theme-vintage');
      localStorage.removeItem('love_story_theme');
      updateHeroUI();
      tickLoveCounter();
      renderMemories();
      try {
        initMap();
      } catch (err) {
        console.warn("Peta satelit sedang dimuat...", err);
      }
    }

    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', bootstrap);
    } else {
      bootstrap();
    }
