// Default Configuration for Chandra & Reva
    const DEFAULT_CONFIG = {
      partner1: "Chandra",
      partner2: "Reva",
      startDate: "2018-10-02T00:00:00",
      quote: "Do you think I have forgotten about you?",
      lockEnabled: true,
      pin: "021018",
      pinHint: "Tanggal jadian kita (DDMMYY): 02 Oktober 2018",
      music: {
        title: "About You",
        artist: "The 1975",
        album: "Being Funny in a Foreign Language",
        url: "assets/The 1975  About You.mp3"
      }
    };

    // Default Curated Memories for Chandra & Reva (WebP Optimized)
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
          "assets/first date.webp"
        ],
        photo: "assets/first date.webp",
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
          "assets/blora.webp",
          "assets/blora 1.webp",
          "assets/blora 2.webp",
          "assets/blora 3.webp",
          "assets/blora 4.webp",
          "assets/blora 5.webp",
          "assets/sempro.webp"
        ],
        photo: "assets/blora.webp",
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
          "assets/home.webp",
          "assets/Home 1.webp",
          "assets/home 2.webp"
        ],
        photo: "assets/home.webp",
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
          "assets/jogja.webp",
          "assets/jogja (2).webp",
          "assets/jogja 3.webp",
          "assets/jogja 4.webp",
          "assets/jogja 5.webp",
          "assets/jogja 6.webp",
          "assets/jogja 7.webp"
        ],
        photo: "assets/jogja.webp",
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
          "assets/prau.webp",
          "assets/prau (2).webp",
          "assets/prau (3).webp",
          "assets/prau (4).webp",
          "assets/prau (5).webp",
          "assets/prau (6).webp"
        ],
        photo: "assets/prau.webp",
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
          "assets/semarang.webp",
          "assets/semarang 1.webp",
          "assets/semarang 2.webp",
          "assets/semarang 3.webp",
          "assets/semarang 4.webp",
          "assets/semarang 5.webp"
        ],
        photo: "assets/semarang.webp",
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
          "assets/telomoyo.webp",
          "assets/telomoyo (2).webp",
          "assets/telomoyo (3).webp"
        ],
        photo: "assets/telomoyo.webp",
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
          "assets/ultah.webp",
          "assets/ultah (2).webp",
          "assets/ultah 3.webp"
        ],
        photo: "assets/ultah.webp",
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
          "assets/wisuda semarang.webp",
          "assets/wisuda semarang 1.webp",
          "assets/wisuda semarang 2.webp"
        ],
        photo: "assets/wisuda semarang.webp",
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

    // Ensure required config fields exist
    if (!appConfig.partner1 || !appConfig.partner2 || !appConfig.startDate || !appConfig.music) {
      appConfig = { ...DEFAULT_CONFIG, ...appConfig };
      localStorage.setItem('love_story_config_v3', JSON.stringify(appConfig));
    }
    if (typeof appConfig.lockEnabled === 'undefined') appConfig.lockEnabled = true;
    if (!appConfig.pin) appConfig.pin = "021018";
    if (!appConfig.pinHint) appConfig.pinHint = "Tanggal jadian kita (DDMMYY): 02 Oktober 2018";

    try {
      const storedMems = localStorage.getItem('love_story_memories_v4');
      memories = storedMems ? JSON.parse(storedMems) : null;
      if (!memories || !Array.isArray(memories) || memories.length === 0) {
        memories = DEFAULT_MEMORIES;
        localStorage.setItem('love_story_memories_v4', JSON.stringify(memories));
      } else {
        // Silently upgrade any cached local .jpeg/.jpg asset paths to optimized .webp
        let migratedWebp = false;
        memories.forEach(m => {
          if (Array.isArray(m.photos)) {
            m.photos = m.photos.map(p => {
              if (typeof p === 'string' && p.startsWith('assets/') && /\.(jpeg|jpg)$/i.test(p)) {
                migratedWebp = true;
                return p.replace(/\.(jpeg|jpg)$/i, '.webp');
              }
              return p;
            });
          }
          if (typeof m.photo === 'string' && m.photo.startsWith('assets/') && /\.(jpeg|jpg)$/i.test(m.photo)) {
            migratedWebp = true;
            m.photo = m.photo.replace(/\.(jpeg|jpg)$/i, '.webp');
          }
        });
        if (migratedWebp) {
          localStorage.setItem('love_story_memories_v4', JSON.stringify(memories));
        }
      }
    } catch (e) {
      memories = DEFAULT_MEMORIES;
    }

    let currentFilter = 'all';
    let currentGalleryMode = localStorage.getItem('cr_gallery_mode') || 'grid';
    let showRouteLine = true;

    function saveState(skipCloud) {
      localStorage.setItem('love_story_config_v3', JSON.stringify(appConfig));
      localStorage.setItem('love_story_memories_v4', JSON.stringify(memories));
      if (!skipCloud && typeof window.onMemoirStateSaved === 'function') {
        window.onMemoirStateSaved();
      }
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

    // Luxury Champagne Gold, Starlight Glints & Warm Bokeh Particles
    // Modes: 'luxe' (default, rich) -> 'subtle' -> 'off'
    let particleMode = 'luxe';
    let ambientActive = true;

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
      constructor() { this.reset(true); }
      reset(initial = false) {
        const w = goldCanvas ? goldCanvas.width : (window.innerWidth || 1000);
        const h = goldCanvas ? goldCanvas.height : (window.innerHeight || 800);
        this.x = Math.random() * w;
        this.y = initial ? Math.random() * h : -20;

        const r = Math.random();
        if (r < 0.14) {
          // Soft warm champagne bokeh orb
          this.kind = 'bokeh';
          this.size = Math.random() * 24 + 14;
          this.speedY = -(Math.random() * 0.16 + 0.05);
          this.speedX = Math.random() * 0.18 - 0.09;
          this.opacity = Math.random() * 0.16 + 0.08;
        } else if (r < 0.36) {
          // Delicate 4-point luxury starlight glint
          this.kind = 'glint';
          this.size = Math.random() * 5.2 + 3.0;
          this.speedY = Math.random() * 0.18 + 0.05;
          this.speedX = Math.random() * 0.2 - 0.1;
          this.opacity = Math.random() * 0.72 + 0.25;
        } else {
          // Fine shimmering gold dust mote
          this.kind = 'mote';
          this.size = Math.random() * 2.6 + 1.0;
          this.speedY = Math.random() * 0.32 + 0.08;
          this.speedX = Math.random() * 0.32 - 0.16;
          this.opacity = Math.random() * 0.68 + 0.26;
        }

        this.shimmerSpeed = Math.random() * 0.032 + 0.014;
        this.phase = Math.random() * Math.PI * 2;
        const colors = [
          '181, 146, 91',   // Antique Champagne Brass
          '212, 175, 55',   // Classic Gold
          '224, 195, 138',  // Brushed Champagne
          '168, 118, 92',   // Warm Bronze Rose
          '245, 224, 180'   // Soft Ivory Gold
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }
      update() {
        if (!goldCanvas) return;
        this.y += this.speedY;
        this.x += Math.sin(this.phase) * 0.28 + this.speedX;
        this.phase += this.shimmerSpeed;
        if (this.speedY > 0 && this.y > goldCanvas.height + 30) { this.reset(false); this.y = -20; }
        if (this.speedY < 0 && this.y < -40) { this.reset(false); this.y = goldCanvas.height + 30; }
        if (this.x < -30) this.x = goldCanvas.width + 20;
        if (this.x > goldCanvas.width + 30) this.x = -20;
      }
      draw() {
        if (!gCtx) return;
        const pulse = 0.45 + 0.55 * Math.sin(this.phase);
        const currentOpacity = this.opacity * pulse;
        gCtx.save();

        if (this.kind === 'bokeh') {
          const grad = gCtx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
          grad.addColorStop(0, `rgba(${this.color}, ${currentOpacity})`);
          grad.addColorStop(0.6, `rgba(${this.color}, ${currentOpacity * 0.35})`);
          grad.addColorStop(1, `rgba(${this.color}, 0)`);
          gCtx.fillStyle = grad;
          gCtx.beginPath();
          gCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          gCtx.fill();
        } else if (this.kind === 'glint') {
          const s = this.size * (0.75 + 0.35 * pulse);
          gCtx.translate(this.x, this.y);
          gCtx.fillStyle = `rgba(${this.color}, ${currentOpacity})`;
          gCtx.shadowColor = `rgba(212, 175, 55, ${currentOpacity * 0.7})`;
          gCtx.shadowBlur = 8;
          gCtx.beginPath();
          gCtx.moveTo(0, -s);
          gCtx.quadraticCurveTo(0, 0, s, 0);
          gCtx.quadraticCurveTo(0, 0, 0, s);
          gCtx.quadraticCurveTo(0, 0, -s, 0);
          gCtx.quadraticCurveTo(0, 0, 0, -s);
          gCtx.closePath();
          gCtx.fill();
        } else {
          gCtx.beginPath();
          gCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          gCtx.fillStyle = `rgba(${this.color}, ${currentOpacity})`;
          gCtx.shadowColor = `rgba(${this.color}, 0.65)`;
          gCtx.shadowBlur = this.size * 2.5;
          gCtx.fill();
        }

        gCtx.restore();
      }
    }

    if (goldCanvas && gCtx) {
      const flakeCount = window.innerWidth < 640 ? 48 : 78;
      for (let i = 0; i < flakeCount; i++) { flakesArray.push(new GoldFlake()); }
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

    // Drifting Gold-Leaf Shimmer Petals Canvas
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
      constructor() { this.reset(true); }
      reset(initial = false) {
        const w = canvas ? canvas.width : (window.innerWidth || 1000);
        const h = canvas ? canvas.height : (window.innerHeight || 800);
        this.x = Math.random() * w;
        this.y = initial ? Math.random() * h : -15;
        this.size = Math.random() * 4.5 + 2.2;
        this.speedX = Math.random() * 0.45 - 0.22;
        this.speedY = Math.random() * 0.48 + 0.25;
        this.rotation = Math.random() * 360;
        this.rotSpeed = Math.random() * 1.1 - 0.55;
        this.tiltPhase = Math.random() * Math.PI * 2;
        this.opacity = Math.random() * 0.34 + 0.16;
        const palette = [
          'rgba(181, 146, 91,',   // Champagne Gold Leaf
          'rgba(212, 175, 55,',   // Metallic Gold
          'rgba(178, 122, 102,'   // Warm Rose Bronze
        ];
        this.color = palette[Math.floor(Math.random() * palette.length)];
      }
      update() {
        if (!canvas) return;
        this.y += this.speedY;
        this.x += Math.sin(this.y * 0.007 + this.tiltPhase) * 0.55 + this.speedX;
        this.rotation += this.rotSpeed;
        this.tiltPhase += 0.025;
        if (this.y > canvas.height + 18) { this.reset(false); this.y = -12; }
      }
      draw() {
        if (!ctx) return;
        const scaleY = 0.35 + 0.65 * Math.abs(Math.cos(this.tiltPhase));
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = `${this.color}${this.opacity})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size * 0.45 * scaleY, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    if (canvas && ctx) {
      const leafCount = window.innerWidth < 640 ? 18 : 28;
      for (let i = 0; i < leafCount; i++) { particlesArray.push(new AmbientParticle()); }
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
      toggleAmbientBtn.classList.add('text-[#B5925B]');
      toggleAmbientBtn.addEventListener('click', () => {
        if (particleMode === 'luxe') {
          particleMode = 'subtle';
          ambientActive = true;
          document.body.classList.add('particles-subtle');
          document.body.classList.remove('particles-off');
          toggleAmbientBtn.classList.remove('text-[#B5925B]');
          showToast("Partikel: Mode Halus", "fa-wand-magic-sparkles");
        } else if (particleMode === 'subtle') {
          particleMode = 'off';
          ambientActive = false;
          document.body.classList.remove('particles-subtle');
          document.body.classList.add('particles-off');
          toggleAmbientBtn.classList.remove('text-[#B5925B]');
          if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
          if (gCtx && goldCanvas) gCtx.clearRect(0, 0, goldCanvas.width, goldCanvas.height);
          showToast("Partikel dinonaktifkan", "fa-eye-slash");
        } else {
          particleMode = 'luxe';
          ambientActive = true;
          document.body.classList.remove('particles-subtle', 'particles-off');
          toggleAmbientBtn.classList.add('text-[#B5925B]');
          showToast("Partikel: Mode Mewah Aktif", "fa-wand-magic-sparkles");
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
      const start = new Date(appConfig.startDate || '2018-10-02T00:00:00');
      const diffMs = Math.max(0, now - start);

      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / (3600 * 24));
      const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      // Exact calendar years, months, days calculation
      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let remDays = now.getDate() - start.getDate();

      if (remDays < 0) {
        const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        remDays += prevMonthLastDay;
        months -= 1;
      }
      if (months < 0) {
        months += 12;
        years -= 1;
      }
      years = Math.max(0, years);
      months = Math.max(0, months);
      remDays = Math.max(0, remDays);

      const yearsSummaryEl = document.getElementById('counter-years-summary');
      const yearsEyebrowEl = document.getElementById('hero-years-eyebrow');
      if (yearsSummaryEl) {
        const parts = [];
        if (years > 0) parts.push(`${years} ${years === 1 ? 'Year' : 'Years'}`);
        if (months > 0) parts.push(`${months} ${months === 1 ? 'Month' : 'Months'}`);
        parts.push(`${remDays} ${remDays === 1 ? 'Day' : 'Days'}`);
        yearsSummaryEl.innerText = parts.join(', ');
      }
      if (yearsEyebrowEl) {
        const romanMonths = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
        const dd = String(start.getDate()).padStart(2, '0');
        const mm = romanMonths[start.getMonth()] || 'X';
        const yyyy = start.getFullYear();
        yearsEyebrowEl.innerText = `Est. ${dd} · ${mm} · ${yyyy}`;
      }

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
    // AUDIO PLAYER (Local MP3 & Custom URL)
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

    function initAudioTrack(track) {
      if (!track) return;
      if (heroSongTitle) heroSongTitle.innerText = track.title || 'About You';
      if (heroSongArtist) heroSongArtist.innerText = track.artist || 'The 1975';
      if (audio && track.url) {
        audio.src = encodeURI(track.url);
        if (typeof audio.load === 'function') audio.load();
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
        if (audio && !audio.paused) audio.pause();
        setPlayingUIState(false);
        return;
      }
      if (!audio || !audio.src || audio.src === window.location.href) {
        initAudioTrack(appConfig.music || DEFAULT_CONFIG.music);
      }
      audio.play().then(() => {
        setPlayingUIState(true);
        const title = (appConfig.music && appConfig.music.title) || 'About You';
        const artist = (appConfig.music && appConfig.music.artist) || 'The 1975';
        showToast(`Memutar '${title}' — ${artist}`, "fa-music");
      }).catch(() => {
        setPlayingUIState(false);
        showToast("Klik tombol Play untuk memutar lagu", "fa-music");
      });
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
        }
      });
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
      polaroidGrid.classList.remove('mode-timeline', 'mode-scrapbook', 'grid', 'grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3', 'gap-5', 'sm:gap-6');

      if (currentGalleryMode === 'timeline') {
        polaroidGrid.classList.add('mode-timeline');
      } else if (currentGalleryMode === 'scrapbook') {
        polaroidGrid.classList.add('grid', 'grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3', 'mode-scrapbook');
      } else {
        polaroidGrid.classList.add('grid', 'grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3', 'gap-5', 'sm:gap-6');
      }

      let filtered = memories.filter(m => currentFilter === 'all' || m.category === currentFilter);
      if (currentGalleryMode === 'timeline') {
        filtered = [...filtered].sort((a, b) => new Date(a.date || '2018-01-01') - new Date(b.date || '2018-01-01'));
      }

      document.getElementById('count-all').innerText = memories.length;

      if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
      } else {
        emptyState.classList.add('hidden');
      }

      let lastYear = null;
      let timelineSideIdx = 0;

      filtered.forEach((item, cardIdx) => {
        const photos = (item.photos && item.photos.length > 0) ? item.photos : [item.photo || 'https://placehold.co/600x400/F5F5F4/44403C?text=Kenangan'];
        const hasMultiple = photos.length > 1;
        const yearStr = item.date ? new Date(item.date).getFullYear() : '';
        const monthYearStr = item.date
          ? new Date(item.date).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
          : '';
        const likesCount = typeof item.likes === 'number' ? item.likes : 0;

        if (currentGalleryMode === 'timeline' && monthYearStr && monthYearStr !== lastYear) {
          lastYear = monthYearStr;
          const yearBadge = document.createElement('div');
          yearBadge.className = "timeline-year-badge px-5 py-1.5 rounded-full bg-[#151312] text-[#E3CCA3] font-serif text-sm font-medium tracking-[0.14em] uppercase shadow-md border border-[#B5925B]/35";
          yearBadge.innerText = monthYearStr;
          polaroidGrid.appendChild(yearBadge);
        }

        const card = document.createElement('div');
        card.className = "perspective-1000 group card-enter";
        if (currentGalleryMode === 'timeline') {
          card.classList.add('timeline-entry', timelineSideIdx % 2 === 0 ? 'timeline-left' : 'timeline-right');
          timelineSideIdx++;
        }
        card.style.animationDelay = `${cardIdx * 70}ms`;

        card.innerHTML = `
          <div id="card-inner-${item.id}" class="transform-style-3d transition-transform duration-700 relative w-full h-[460px] rounded-[1.5rem]">

            <!-- FRONT (Museum Archival Card) -->
            <div class="archival-card-front backface-hidden absolute inset-0 w-full h-full p-3.5 pb-4 rounded-[1.5rem] flex flex-col justify-between select-none">

              <!-- Photo Frame -->
              <div class="relative w-full h-[255px] bg-[#ECE6DD] rounded-[1.05rem] overflow-hidden group/img select-none">
                <img id="card-img-${item.id}" src="${photos[0]}" alt="${item.title}" loading="lazy" decoding="async" data-id="${item.id}" class="card-photo-tap w-full h-full object-cover cursor-pointer transition-transform duration-700 ease-out group-hover/img:scale-[1.04]" onerror="this.src='https://placehold.co/600x400/ECE6DD/5B534C?text=Kenangan'">

                <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-10">
                  <button class="view-lightbox-btn pointer-events-auto min-h-[40px] px-4 py-1.5 rounded-full bg-[#151312]/90 backdrop-blur-md text-[#F6F2EB] border border-[#D8BF92]/40 text-[10px] font-medium uppercase tracking-[0.2em] shadow-lg hover:bg-[#151312] flex items-center justify-center gap-1.5 cursor-pointer" data-id="${item.id}">
                    <i class="fa-solid fa-expand text-[10px] text-[#D8BF92]"></i> Perbesar
                  </button>
                </div>

                <!-- Counter Badge -->
                ${hasMultiple ? `
                  <span class="absolute top-2.5 left-2.5 z-20 text-[9px] font-medium tracking-widest px-2.5 py-1 rounded-full bg-[#151312]/65 text-[#FAF6F0] backdrop-blur-md flex items-center gap-1 pointer-events-none border border-white/10">
                    <span id="counter-text-${item.id}">1/${photos.length}</span>
                  </span>
                ` : ''}

                <!-- Category -->
                <span class="absolute top-2.5 right-2.5 text-[8.5px] font-medium tracking-[0.22em] uppercase px-2.5 py-1 rounded-full bg-[#FFFDF9]/90 text-[#3E3732] backdrop-blur-md z-20 border border-[#151312]/8">
                  ${getCategoryLabel(item.category)}
                </span>

                ${item.voiceNote ? `
                  <span class="absolute bottom-2.5 left-2.5 z-20 text-[9px] font-medium tracking-wider px-2.5 py-0.5 rounded-full bg-[#151312]/80 text-[#D8BF92] border border-[#D8BF92]/35 backdrop-blur-md flex items-center gap-1 pointer-events-none" title="Memiliki Voice Note">
                    <i class="fa-solid fa-microphone text-[8px]"></i> Voice
                  </span>
                ` : ''}

                <!-- Carousel Arrows -->
                ${hasMultiple ? `
                  <button class="prev-photo-btn absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FFFDF9]/90 hover:bg-white text-[#151312] flex items-center justify-center text-[10px] shadow-md transition z-20 active:scale-95 cursor-pointer" data-id="${item.id}" aria-label="Foto sebelumnya">
                    <i class="fa-solid fa-chevron-left"></i>
                  </button>
                  <button class="next-photo-btn absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FFFDF9]/90 hover:bg-white text-[#151312] flex items-center justify-center text-[10px] shadow-md transition z-20 active:scale-95 cursor-pointer" data-id="${item.id}" aria-label="Foto selanjutnya">
                    <i class="fa-solid fa-chevron-right"></i>
                  </button>
                  <div class="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 z-20 bg-[#151312]/45 backdrop-blur-md px-2 py-1 rounded-full">
                    ${photos.map((_, pIdx) => `
                      <span id="dot-${item.id}-${pIdx}" class="w-1 h-1 rounded-full transition-all duration-200 ${pIdx === 0 ? 'bg-[#E3CCA3] w-3' : 'bg-white/45'}"></span>
                    `).join('')}
                  </div>
                ` : ''}
              </div>

              <!-- Editorial Caption -->
              <div class="pt-3.5 px-1 flex-1 min-h-0">
                <div class="flex items-baseline justify-between gap-2">
                  <h4 class="font-serif text-[17px] font-semibold text-[#151312] truncate tracking-[-0.01em]">${item.title}</h4>
                  <span class="text-[10px] font-semibold tracking-[0.14em] text-[#7A6F65] shrink-0">${yearStr}</span>
                </div>
                <p class="font-cormorant italic font-semibold text-[18px] text-[#4A423C] line-clamp-1 leading-snug mt-0.5">"${item.caption}"</p>
                <p class="text-[10.5px] text-[#8C8278] mt-1.5 flex items-center gap-1.5 font-normal truncate tracking-wide">
                  <i class="fa-solid fa-location-dot text-[#B5925B] text-[9px]"></i> ${item.locationName}
                </p>
              </div>

              <!-- Quiet Action Bar -->
              <div class="pt-3 border-t border-[#151312]/[0.07] flex items-center gap-2">
                <button class="like-memory-btn min-h-[40px] px-3.5 rounded-full bg-[#F6F2EB] hover:bg-[#EFE8DD] text-[#3E3732] border border-[#151312]/8 font-medium text-[11px] flex items-center gap-1.5 transition cursor-pointer active:scale-95 shrink-0" data-id="${item.id}" title="Sukai momen ini">
                  <i class="fa-solid fa-heart text-[10px] text-[#9C5A49]"></i>
                  <span id="like-count-${item.id}" class="tabular-nums">${likesCount}</span>
                </button>
                <button class="flip-card-btn flex-1 min-h-[40px] text-[10.5px] uppercase tracking-[0.18em] text-[#151312] font-medium flex items-center justify-center gap-2 bg-transparent hover:bg-[#151312] hover:text-[#F6F2EB] border border-[#151312]/12 hover:border-[#151312] px-4 py-2 rounded-full transition-all duration-300 cursor-pointer" data-id="${item.id}">
                  Buka Catatan <i class="fa-solid fa-arrow-right text-[9px]"></i>
                </button>
              </div>
            </div>

            <!-- BACK (Editorial Letter & Voice Note) -->
            <div class="archival-card-back backface-hidden rotate-y-180 absolute inset-0 w-full h-full p-5 sm:p-6 rounded-[1.5rem] flex flex-col justify-between">
              <div class="flex-1 min-h-0 flex flex-col">
                <div class="flex items-center justify-between pb-3 border-b border-[#151312]/[0.08]">
                  <div>
                    <span class="text-[9.5px] font-medium text-[#B5925B] uppercase tracking-[0.26em]">Catatan Pribadi</span>
                    <button type="button" class="edit-date-inline-btn flex items-center gap-1.5 text-[10px] text-[#8C8278] hover:text-[#B5925B] mt-0.5 transition cursor-pointer" data-id="${item.id}" title="Klik untuk mengubah tanggal">
                      <span>${formatDateIndo(item.date)}</span>
                      <i class="fa-regular fa-pen-to-square text-[9px] opacity-70"></i>
                    </button>
                  </div>
                  <button class="flip-card-btn w-9 h-9 rounded-full hover:bg-[#151312]/5 flex items-center justify-center text-[#5B534C] hover:text-[#151312] transition cursor-pointer" data-id="${item.id}">
                    <i class="fa-solid fa-xmark text-sm"></i>
                  </button>
                </div>

                <div class="mt-3.5 flex-1 min-h-0 overflow-y-auto pr-1">
                  <h4 class="font-serif text-xl font-semibold text-[#151312] mb-2">${item.title}</h4>
                  <p class="font-cormorant italic font-medium text-[19px] text-[#352E29] leading-relaxed whitespace-pre-line">
                    ${item.note}
                  </p>
                </div>

                <!-- Voice Note Section -->
                <div class="voice-note-box mt-3 flex items-center gap-2.5">
                  ${item.voiceNote ? `
                    <button type="button" class="play-vn-btn w-9 h-9 rounded-full bg-[#151312] hover:bg-[#2A2623] text-[#E3CCA3] flex items-center justify-center text-[11px] shrink-0 transition cursor-pointer" data-id="${item.id}" title="Putar Voice Note">
                      <i class="fa-solid fa-play"></i>
                    </button>
                    <div class="flex-1 min-w-0">
                      <span class="block text-[9.5px] font-semibold text-[#151312] uppercase tracking-[0.2em]">Voice Note</span>
                      <div class="vn-wave flex items-center gap-[3px] h-4 mt-0.5" id="vn-wave-${item.id}">
                        <span class="vn-wave-bar h-2"></span>
                        <span class="vn-wave-bar h-3"></span>
                        <span class="vn-wave-bar h-2"></span>
                        <span class="vn-wave-bar h-3.5"></span>
                        <span class="vn-wave-bar h-2"></span>
                        <span class="text-[9.5px] text-[#8C8278] ml-1.5 vn-label" id="vn-label-${item.id}">Klik untuk dengar</span>
                      </div>
                    </div>
                  ` : `
                    <div class="w-8 h-8 rounded-full bg-[#F6F2EB] text-[#8C8278] flex items-center justify-center text-[11px] shrink-0 border border-[#151312]/8">
                      <i class="fa-solid fa-microphone"></i>
                    </div>
                    <div class="flex-1 min-w-0">
                      <span class="block text-[10px] font-medium text-[#3E3732]">Voice Note</span>
                      <span class="block text-[9.5px] text-[#8C8278]">Tambahkan rekaman suara</span>
                    </div>
                    <label class="px-3 py-1.5 rounded-full bg-[#151312] hover:bg-[#2A2623] text-[#F6F2EB] text-[9.5px] font-medium uppercase tracking-wider cursor-pointer shrink-0 transition">
                      Upload
                      <input type="file" accept="audio/*" class="hidden card-vn-upload-input" data-id="${item.id}">
                    </label>
                  `}
                </div>
              </div>

              <div class="pt-3 mt-2.5 border-t border-[#151312]/[0.08] flex items-center justify-between gap-1">
                <button class="fly-to-map-btn min-h-[38px] text-[10.5px] uppercase tracking-[0.18em] font-medium text-[#5B534C] hover:text-[#151312] flex items-center gap-1.5 transition px-2 rounded-full cursor-pointer" data-id="${item.id}">
                  <i class="fa-solid fa-location-crosshairs text-[#B5925B] text-[11px]"></i> Peta
                </button>
                <div class="flex items-center gap-1">
                  <button class="edit-memory-btn w-9 h-9 rounded-full flex items-center justify-center text-xs text-[#8C8278] hover:text-[#B5925B] hover:bg-[#B5925B]/10 transition cursor-pointer" data-id="${item.id}" title="Edit momen">
                    <i class="fa-regular fa-pen-to-square text-xs"></i>
                  </button>
                  <button class="delete-memory-btn w-9 h-9 rounded-full flex items-center justify-center text-xs text-[#8C8278] hover:text-[#9C5A49] hover:bg-[#9C5A49]/10 transition cursor-pointer" data-id="${item.id}" title="Hapus">
                    <i class="fa-regular fa-trash-can text-xs"></i>
                  </button>
                </div>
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

      document.querySelectorAll('.view-lightbox-btn, .card-photo-tap').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const id = btn.getAttribute('data-id');
          const item = memories.find(m => m.id === id);
          const curIdx = cardPhotoIndices[id] || 0;
          if (item) openLightbox(item, curIdx);
        };
      });

      document.querySelectorAll('.edit-date-inline-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const item = memories.find(m => m.id === btn.getAttribute('data-id'));
          if (item) {
            openEditMemoryModal(item);
            setTimeout(() => document.getElementById('input-date')?.focus(), 120);
          }
        };
      });

      document.querySelectorAll('.edit-memory-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const item = memories.find(m => m.id === btn.getAttribute('data-id'));
          if (item) openEditMemoryModal(item);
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

      document.querySelectorAll('.like-memory-btn').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const id = btn.getAttribute('data-id');
          const item = memories.find(m => m.id === id);
          if (!item) return;
          item.likes = (typeof item.likes === 'number' ? item.likes : 0) + 1;
          saveState();
          const countEl = document.getElementById(`like-count-${id}`);
          if (countEl) countEl.innerText = item.likes;
          btn.classList.add('scale-110');
          setTimeout(() => btn.classList.remove('scale-110'), 180);
          if (typeof confetti === 'function') {
            confetti({ particleCount: 14, spread: 45, origin: { y: 0.7 }, colors: ['#B25E4D', '#E8C5BA', '#D4AF37'] });
          }
        };
      });

      if (typeof window.attachVoiceNoteHandlers === 'function') {
        window.attachVoiceNoteHandlers();
      }
    }

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => {
          b.className = "filter-btn min-h-[38px] px-4 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-[0.16em] transition bg-[#FFFDF9]/80 text-[#5B534C] hover:text-[#151312] border border-[#151312]/10 hover:border-[#B5925B]/50 flex items-center justify-center shrink-0 cursor-pointer";
        });
        btn.className = "filter-btn active min-h-[38px] px-4 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-[0.16em] transition bg-[#151312] text-[#F6F2EB] flex items-center justify-center shrink-0 cursor-pointer";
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
    let routeLayer;
    let satelliteLayer;

    function haversineKm(lat1, lon1, lat2, lon2) {
      const toRad = d => (d * Math.PI) / 180;
      const R = 6371;
      const dLat = toRad(lat2 - lat1);
      const dLon = toRad(lon2 - lon1);
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    function computeJourneyStats() {
      const sorted = [...memories]
        .filter(m => typeof m.lat === 'number' && typeof m.lng === 'number' && !isNaN(m.lat) && !isNaN(m.lng))
        .sort((a, b) => new Date(a.date || '2018-01-01') - new Date(b.date || '2018-01-01'));
      let totalKm = 0;
      for (let i = 1; i < sorted.length; i++) {
        totalKm += haversineKm(sorted[i - 1].lat, sorted[i - 1].lng, sorted[i].lat, sorted[i].lng);
      }
      const regions = new Set(sorted.map(m => {
        const parts = (m.locationName || '').split(',').map(s => s.trim()).filter(Boolean);
        return parts[parts.length - 1] || m.locationName;
      }));
      return { places: sorted.length, regions: regions.size, totalKm: Math.round(totalKm), sorted };
    }

    function renderMapMarkers() {
      if (!map || !markersLayer) return;
      markersLayer.clearLayers();
      if (!routeLayer) routeLayer = L.layerGroup().addTo(map);
      routeLayer.clearLayers();

      const placesList = document.getElementById('places-list');
      placesList.innerHTML = '';
      document.getElementById('places-count-badge').innerText = `${memories.length} Lokasi`;

      const stats = computeJourneyStats();
      const statsEl = document.getElementById('map-route-stats');
      if (statsEl) {
        statsEl.innerText = `${stats.places} Tempat • ${stats.regions} Wilayah • ±${stats.totalKm.toLocaleString('id-ID')} km ditempuh bersama`;
      }

      const bounds = [];
      const routeCoords = [];

      stats.sorted.forEach((item, idx) => {
        bounds.push([item.lat, item.lng]);
        routeCoords.push([item.lat, item.lng]);

        const marker = L.marker([item.lat, item.lng], { icon: createCustomPin() });
        const firstPhoto = (item.photos && item.photos[0]) || item.photo || 'https://placehold.co/400x250/F5F5F4/44403C?text=Foto';

        marker.bindPopup(`
          <div class="p-1.5 max-w-[220px]">
            <img src="${firstPhoto}" loading="lazy" class="w-full h-24 object-cover rounded-xl mb-2" onerror="this.src='https://placehold.co/400x250/ECE6DD/5B534C?text=Foto'">
            <span class="text-[9px] font-medium uppercase tracking-[0.2em] text-[#B5925B]">${String(idx + 1).padStart(2, '0')} &bull; ${getCategoryLabel(item.category)}</span>
            <h5 class="font-bodoni font-medium text-sm text-[#151312] mt-0.5">${item.title}</h5>
            <p class="text-[9.5px] text-[#8C8278]">${formatDateIndo(item.date)}</p>
            <p class="font-cormorant italic text-sm text-[#5B534C] mt-1 line-clamp-2">"${item.caption}"</p>
          </div>
        `);
        markersLayer.addLayer(marker);

        const placeCard = document.createElement('div');
        placeCard.className = "p-2.5 min-h-[54px] rounded-2xl bg-[#F6F2EB]/60 hover:bg-[#F6F2EB] border border-[#151312]/[0.07] hover:border-[#B5925B]/45 cursor-pointer transition-all flex items-center justify-between group active:scale-[0.99]";
        placeCard.innerHTML = `
          <div class="flex items-center gap-3 min-w-0">
            <img src="${firstPhoto}" loading="lazy" class="w-11 h-11 rounded-xl object-cover flex-shrink-0 border border-[#151312]/10" onerror="this.src='https://placehold.co/80/ECE6DD/5B534C?text=Foto'">
            <div class="truncate">
              <h5 class="font-bodoni text-[13px] font-medium text-[#151312] group-hover:text-[#9C5A49] transition truncate"><span class="text-[#B5925B] mr-1">${String(idx + 1).padStart(2, '0')}</span> ${item.title}</h5>
              <p class="text-[10px] text-[#8C8278] truncate mt-0.5">${item.locationName}</p>
            </div>
          </div>
          <i class="fa-solid fa-chevron-right text-[9px] text-[#8C8278] group-hover:text-[#151312] transition ml-2"></i>
        `;
        placeCard.addEventListener('click', () => jumpToMapLocation(item));
        placesList.appendChild(placeCard);
      });

      if (showRouteLine && routeCoords.length > 1) {
        L.polyline(routeCoords, {
          color: '#D8BF92',
          weight: 2.2,
          opacity: 0.9,
          dashArray: '7, 7',
          lineJoin: 'round'
        }).addTo(routeLayer);
      }

      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
      }
    }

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
          <div class="w-7 h-7 rounded-full bg-[#151312] shadow-lg border border-[#D8BF92] flex items-center justify-center text-[#E3CCA3] text-[10px]">
            <i class="fa-solid fa-location-dot"></i>
          </div>
        </div>`,
        className: 'custom-map-pin',
        iconSize: [28, 28],
        iconAnchor: [14, 28],
        popupAnchor: [0, -28]
      });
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
    // MODALS, EDIT MEMORY, AUTO-COMPRESS WEBP & SUPABASE STORAGE UPLOAD
    // =========================================================================
    const addModal = document.getElementById('add-memory-modal');
    const addModalEyebrow = document.getElementById('add-modal-eyebrow');
    const addModalHeading = document.getElementById('add-modal-heading');
    const addModalSubmitBtn = document.getElementById('add-modal-submit-btn');
    let editingMemoryId = null;

    function resetAddModalUI() {
      editingMemoryId = null;
      if (addModalEyebrow) addModalEyebrow.innerText = 'Abadikan Momen Baru';
      if (addModalHeading) addModalHeading.innerText = 'Tambah Kenangan';
      if (addModalSubmitBtn) addModalSubmitBtn.innerText = 'Simpan Momen';
      document.getElementById('add-memory-form')?.reset();
      uploadedMemoryPhotosList = [];
      renderUploadPreviews();
      if (typeof window.clearPendingVoiceNote === 'function') window.clearPendingVoiceNote();
    }

    function openAddMemoryModal() {
      resetAddModalUI();
      addModal.classList.remove('hidden');
    }

    function openEditMemoryModal(item) {
      editingMemoryId = item.id;
      if (addModalEyebrow) addModalEyebrow.innerText = 'Perbarui Kenangan';
      if (addModalHeading) addModalHeading.innerText = 'Edit Momen';
      if (addModalSubmitBtn) addModalSubmitBtn.innerText = 'Simpan Perubahan';

      document.getElementById('input-title').value = item.title || '';
      document.getElementById('input-category').value = item.category || 'momen-manis';
      document.getElementById('input-date').value = item.date || '';
      document.getElementById('input-location').value = item.locationName || '';
      document.getElementById('input-lat').value = item.lat ?? '';
      document.getElementById('input-lng').value = item.lng ?? '';
      document.getElementById('input-caption').value = item.caption || '';
      document.getElementById('input-note').value = item.note || '';
      document.getElementById('input-photos-text').value = '';

      uploadedMemoryPhotosList = Array.isArray(item.photos) ? [...item.photos] : (item.photo ? [item.photo] : []);
      renderUploadPreviews();

      if (item.voiceNote && typeof window.setPendingVoiceNote === 'function') {
        window.setPendingVoiceNote(item.voiceNote, 'Voice note tersimpan');
      } else if (typeof window.clearPendingVoiceNote === 'function') {
        window.clearPendingVoiceNote();
      }
      addModal.classList.remove('hidden');
    }

    function closeAddMemoryModal() {
      addModal.classList.add('hidden');
      editingMemoryId = null;
    }

    document.getElementById('open-add-memory-btn').addEventListener('click', openAddMemoryModal);
    document.getElementById('close-add-modal-btn').addEventListener('click', closeAddMemoryModal);
    document.getElementById('cancel-add-modal-btn').addEventListener('click', closeAddMemoryModal);

    // Client-side Auto-Compress & Resize to WebP
    function compressImageToWebp(file, maxDim = 1600, quality = 0.82) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (evt) => {
          const img = new Image();
          img.onload = () => {
            let w = img.naturalWidth || img.width;
            let h = img.naturalHeight || img.height;
            if (Math.max(w, h) > maxDim) {
              const scale = maxDim / Math.max(w, h);
              w = Math.round(w * scale);
              h = Math.round(h * scale);
            }
            const c = document.createElement('canvas');
            c.width = w;
            c.height = h;
            const cCtx = c.getContext('2d');
            cCtx.drawImage(img, 0, 0, w, h);
            c.toBlob(
              (blob) => {
                if (blob) {
                  resolve({ blob, fallbackUrl: evt.target.result });
                } else {
                  resolve({ blob: null, fallbackUrl: evt.target.result });
                }
              },
              'image/webp',
              quality
            );
          };
          img.onerror = () => resolve({ blob: null, fallbackUrl: evt.target.result });
          img.src = evt.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    let uploadedMemoryPhotosList = [];
    const photoFilesInput = document.getElementById('input-photo-files');
    const previewContainer = document.getElementById('upload-preview-container');
    const uploadCountLabel = document.getElementById('upload-count-label');

    if (photoFilesInput) {
      photoFilesInput.addEventListener('change', async function(e) {
        const files = Array.from(e.target.files);
        if (!files || files.length === 0) return;
        if (uploadCountLabel) uploadCountLabel.innerText = 'Mengompres & mengunggah...';

        for (const file of files) {
          const { blob, fallbackUrl } = await compressImageToWebp(file);
          if (blob && window.CloudSync && typeof window.CloudSync.uploadMedia === 'function') {
            const up = await window.CloudSync.uploadMedia(blob, 'photos', 'webp');
            if (up.ok && up.url) {
              uploadedMemoryPhotosList.push(up.url);
              continue;
            }
          }
          // Fallback to compressed WebP Data URL if offline / storage unavailable
          if (blob) {
            const dataUrl = await new Promise((res) => {
              const r = new FileReader();
              r.onload = (ev) => res(ev.target.result);
              r.readAsDataURL(blob);
            });
            uploadedMemoryPhotosList.push(dataUrl);
          } else {
            uploadedMemoryPhotosList.push(fallbackUrl);
          }
        }
        photoFilesInput.value = '';
        renderUploadPreviews();
        showToast(`${files.length} foto siap (WebP)`, 'fa-check');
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
      if (uploadCountLabel) uploadCountLabel.innerText = `${uploadedMemoryPhotosList.length} foto siap`;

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
        showToast("Tambahkan minimal 1 foto kenangan", "fa-triangle-exclamation");
        return;
      }

      const pendingVn = (typeof window.getPendingVoiceNote === 'function') ? window.getPendingVoiceNote() : null;

      if (editingMemoryId) {
        const target = memories.find(m => m.id === editingMemoryId);
        if (target) {
          target.title = document.getElementById('input-title').value.trim();
          target.category = document.getElementById('input-category').value;
          target.date = document.getElementById('input-date').value;
          target.locationName = document.getElementById('input-location').value.trim();
          target.lat = parseFloat(document.getElementById('input-lat').value) || target.lat;
          target.lng = parseFloat(document.getElementById('input-lng').value) || target.lng;
          target.photos = allPhotos;
          target.photo = allPhotos[0];
          target.caption = document.getElementById('input-caption').value.trim();
          target.note = document.getElementById('input-note').value.trim();
          target.voiceNote = pendingVn;
          saveState();
          renderMemories();
          renderMapMarkers();
          if (typeof window.renderOnThisDay === 'function') window.renderOnThisDay();
          closeAddMemoryModal();
          resetAddModalUI();
          showToast("Momen diperbarui", "fa-check");
          return;
        }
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
        voiceNote: pendingVn,
        likes: 1
      };

      memories.unshift(newMem);
      saveState();
      renderMemories();
      renderMapMarkers();
      if (typeof window.renderOnThisDay === 'function') window.renderOnThisDay();
      closeAddMemoryModal();
      resetAddModalUI();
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
      const pinEl = document.getElementById('cfg-pin');
      const lockEl = document.getElementById('cfg-lock-enabled');
      const hintEl = document.getElementById('cfg-pin-hint');
      if (p1) p1.value = appConfig.partner1;
      if (p2) p2.value = appConfig.partner2;
      if (q) q.value = appConfig.quote;
      if (pinEl) pinEl.value = appConfig.pin || '021018';
      if (lockEl) lockEl.checked = appConfig.lockEnabled !== false;
      if (hintEl) hintEl.value = appConfig.pinHint || '';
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
        const pinEl = document.getElementById('cfg-pin');
        const lockEl = document.getElementById('cfg-lock-enabled');
        const hintEl = document.getElementById('cfg-pin-hint');
        if (p1) appConfig.partner1 = p1.value.trim();
        if (p2) appConfig.partner2 = p2.value.trim();
        if (q) appConfig.quote = q.value.trim();
        if (pinEl && /^\d{6}$/.test(pinEl.value.trim())) appConfig.pin = pinEl.value.trim();
        if (lockEl) appConfig.lockEnabled = lockEl.checked;
        if (hintEl) appConfig.pinHint = hintEl.value.trim();
        saveState();
        updateHeroUI();
        tickLoveCounter();
        configModal.classList.add('hidden');
        showToast("Data & keamanan diperbarui", "fa-heart");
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

    // Quick JSON Backup Download (single click from navbar icon)
    function refreshExportData() {}

    const exportDownloadBtn = document.getElementById('open-export-btn');
    if (exportDownloadBtn) {
      exportDownloadBtn.addEventListener('click', () => {
        const payload = JSON.stringify({ config: appConfig, memories: memories }, null, 2);
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(payload);
        const a = document.createElement('a');
        a.setAttribute("href", dataStr);
        a.setAttribute("download", `kenangan-${appConfig.partner1}-${appConfig.partner2}.json`);
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast("Salinan data diunduh", "fa-download");
      });
    }

    // Expose shared API for js/features.js
    window.MemoirApp = {
      getConfig: () => appConfig,
      setConfig: (c) => { appConfig = c; },
      getMemories: () => memories,
      setMemories: (m) => { memories = m; },
      getGalleryMode: () => currentGalleryMode,
      setGalleryMode: (mode) => {
        currentGalleryMode = mode;
        localStorage.setItem('cr_gallery_mode', mode);
        renderMemories();
      },
      toggleRouteLine: () => {
        showRouteLine = !showRouteLine;
        renderMapMarkers();
        return showRouteLine;
      },
      getJourneyStats: computeJourneyStats,
      saveState,
      updateHeroUI,
      tickLoveCounter,
      renderMemories,
      renderMapMarkers,
      initAudioTrack,
      togglePlay,
      isAudioPlaying: () => isPlaying,
      getAudioEl: () => audio,
      playFromUnlock: () => {
        if (!isPlaying) togglePlay();
      },
      showToast,
      formatDateIndo,
      refreshExportData
    };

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
