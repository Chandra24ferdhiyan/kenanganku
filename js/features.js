/**
 * Chandra & Reva — Digital Memoir Extended Features
 * 1. Envelope & PIN Lock Screen (with music autoplay on unlock)
 * 2. Gallery View Modes (Grid / Timeline / Scrapbook) + Random Memory
 * 3. Map Route Line Toggle
 * 4. Voice Note Recorder (MediaRecorder) & Card Playback
 * 5. Bucket List / Rencana Masa Depan
 * 6. Floating Mini Music Player + Synced Lyrics
 * 7. Our Wrapped (IG Story Style Vertical Replay)
 * 8. Supabase Cloud Sync UI & Auto-Sync
 */
(function () {
  const app = window.MemoirApp;
  if (!app) return;

  const BUCKET_KEY = 'cr_bucket_list_v1';
  const UNLOCK_SESSION_KEY = 'cr_unlocked_session_v1';

  const DEFAULT_BUCKET = [
    { id: 'b-1', title: 'Nonton konser bareng di Jakarta', category: 'Pengalaman', done: false },
    { id: 'b-2', title: 'Liburan berdua ke Bali & lihat sunset Uluwatu', category: 'Travel', done: false },
    { id: 'b-3', title: 'Foto studio anniversary pakai outfit senada', category: 'Milestone', done: false },
    { id: 'b-4', title: 'Road trip kuliner malam di Bandung', category: 'Kuliner', done: false },
    { id: 'b-5', title: 'Mendaki bareng lagi menikmati golden sunrise', category: 'Travel', done: true },
    { id: 'b-6', title: 'Merayakan hari wisuda bersama', category: 'Milestone', done: true }
  ];

  let bucketList = loadBucketList();

  function loadBucketList() {
    try {
      const raw = localStorage.getItem(BUCKET_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    localStorage.setItem(BUCKET_KEY, JSON.stringify(DEFAULT_BUCKET));
    return DEFAULT_BUCKET.slice();
  }

  function saveBucketList(skipCloud) {
    localStorage.setItem(BUCKET_KEY, JSON.stringify(bucketList));
    if (!skipCloud && typeof window.onMemoirStateSaved === 'function') {
      window.onMemoirStateSaved();
    }
  }

  // ═══════════════════════════════════════════════════════════
  // 1. ENVELOPE & PIN LOCK SCREEN
  // ═══════════════════════════════════════════════════════════
  const lockScreen = document.getElementById('lock-screen');
  const lockEnvelope = document.getElementById('lock-envelope-card');
  const pinDots = document.querySelectorAll('#pin-dots .pin-dot');
  const pinErrorMsg = document.getElementById('pin-error-msg');
  const lockTitle = document.getElementById('lock-title');
  const lockHint = document.getElementById('lock-hint');
  let enteredPin = '';

  function getCorrectPin() {
    const cfg = app.getConfig();
    return (cfg && /^\d{6}$/.test(cfg.pin || '')) ? cfg.pin : '021018';
  }

  function updatePinDots() {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < enteredPin.length);
    });
  }

  function unlockApp(autoplayMusic = true) {
    sessionStorage.setItem(UNLOCK_SESSION_KEY, '1');
    if (lockEnvelope) lockEnvelope.classList.add('envelope-opening');
    setTimeout(() => {
      if (lockScreen) lockScreen.classList.add('lock-hidden');
      if (typeof confetti === 'function') {
        confetti({ particleCount: 28, spread: 60, origin: { y: 0.5 }, colors: ['#D4AF37', '#E8C5BA', '#B25E4D'] });
      }
      if (autoplayMusic) {
        try { app.playFromUnlock(); } catch (e) {}
      }
    }, 520);
  }

  function lockApp() {
    sessionStorage.removeItem(UNLOCK_SESSION_KEY);
    enteredPin = '';
    updatePinDots();
    if (pinErrorMsg) pinErrorMsg.innerText = '';
    if (lockEnvelope) lockEnvelope.classList.remove('envelope-opening');
    if (lockScreen) lockScreen.classList.remove('lock-hidden');
  }

  function checkPin() {
    if (enteredPin.length < 6) return;
    if (enteredPin === getCorrectPin()) {
      if (pinErrorMsg) pinErrorMsg.innerText = '';
      unlockApp(true);
    } else {
      if (pinErrorMsg) pinErrorMsg.innerText = 'PIN belum tepat, coba ingat tanggal spesial kita.';
      if (lockEnvelope) {
        lockEnvelope.classList.remove('shake-error');
        void lockEnvelope.offsetWidth;
        lockEnvelope.classList.add('shake-error');
      }
      setTimeout(() => {
        enteredPin = '';
        updatePinDots();
      }, 360);
    }
  }

  function initLockScreen() {
    const cfg = app.getConfig();
    if (lockTitle && cfg) {
      lockTitle.innerHTML = `${cfg.partner1} <span class="italic text-[#B25E4D]">&amp;</span> ${cfg.partner2}`;
    }
    if (cfg && cfg.lockEnabled === false) {
      if (lockScreen) lockScreen.classList.add('lock-hidden');
    } else if (sessionStorage.getItem(UNLOCK_SESSION_KEY) === '1') {
      if (lockScreen) lockScreen.classList.add('lock-hidden');
    }

    document.querySelectorAll('#pin-keypad [data-digit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (enteredPin.length >= 6) return;
        enteredPin += btn.getAttribute('data-digit');
        if (pinErrorMsg) pinErrorMsg.innerText = '';
        updatePinDots();
        checkPin();
      });
    });

    const clearBtn = document.getElementById('pin-clear-btn');
    if (clearBtn) clearBtn.addEventListener('click', () => {
      enteredPin = '';
      updatePinDots();
      if (pinErrorMsg) pinErrorMsg.innerText = '';
    });

    const backBtn = document.getElementById('pin-back-btn');
    if (backBtn) backBtn.addEventListener('click', () => {
      enteredPin = enteredPin.slice(0, -1);
      updatePinDots();
    });

    const hintBtn = document.getElementById('lock-show-hint-btn');
    if (hintBtn) hintBtn.addEventListener('click', () => {
      const c = app.getConfig();
      const hint = (c && c.pinHint) ? c.pinHint : 'Tanggal jadian kita (DDMMYY): 021018';
      if (lockHint) lockHint.innerText = `Petunjuk: ${hint}`;
    });

    const relockBtn = document.getElementById('relock-app-btn');
    if (relockBtn) relockBtn.addEventListener('click', lockApp);

    // Keyboard digit input while lock screen visible
    window.addEventListener('keydown', (e) => {
      if (!lockScreen || lockScreen.classList.contains('lock-hidden')) return;
      if (/^\d$/.test(e.key) && enteredPin.length < 6) {
        enteredPin += e.key;
        updatePinDots();
        checkPin();
      } else if (e.key === 'Backspace') {
        enteredPin = enteredPin.slice(0, -1);
        updatePinDots();
      }
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 2. GALLERY VIEW MODES & RANDOM MEMORY
  // ═══════════════════════════════════════════════════════════
  function initGalleryModes() {
    const btns = document.querySelectorAll('.view-mode-btn');
    const activeMode = app.getGalleryMode();
    btns.forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-mode') === activeMode);
      b.addEventListener('click', () => {
        const mode = b.getAttribute('data-mode');
        btns.forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        app.setGalleryMode(mode);
        const labels = { grid: 'Grid Rapi', timeline: 'Timeline Vertikal', scrapbook: 'Scrapbook Polaroid' };
        app.showToast(`Mode: ${labels[mode] || mode}`, 'fa-layer-group');
      });
    });

    const randomBtn = document.getElementById('random-memory-btn');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        const list = app.getMemories();
        if (!list || list.length === 0) return;
        const pick = list[Math.floor(Math.random() * list.length)];
        const el = document.getElementById(`card-inner-${pick.id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => el.classList.add('card-flipped'), 600);
          app.showToast(`Momen acak: ${pick.title}`, 'fa-shuffle');
        } else {
          document.getElementById('section-gallery')?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  // ═══════════════════════════════════════════════════════════
  // 3. MAP ROUTE LINE TOGGLE
  // ═══════════════════════════════════════════════════════════
  const toggleRouteBtn = document.getElementById('toggle-route-line-btn');
  if (toggleRouteBtn) {
    toggleRouteBtn.addEventListener('click', () => {
      const visible = app.toggleRouteLine();
      toggleRouteBtn.innerText = visible ? 'Rute: ON' : 'Rute: OFF';
      app.showToast(visible ? 'Garis rute ditampilkan' : 'Garis rute disembunyikan', 'fa-route');
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 4. VOICE NOTE RECORDER & CARD PLAYBACK
  // ═══════════════════════════════════════════════════════════
  let pendingVoiceNoteDataUrl = null;
  let mediaRecorder = null;
  let recordChunks = [];
  let activeCardAudio = null;
  let activeCardVnId = null;

  window.getPendingVoiceNote = () => pendingVoiceNoteDataUrl;
  window.clearPendingVoiceNote = () => {
    pendingVoiceNoteDataUrl = null;
    const preview = document.getElementById('vn-preview-audio');
    const label = document.getElementById('vn-status-label');
    const clearBtn = document.getElementById('vn-clear-btn');
    if (preview) { preview.src = ''; preview.classList.add('hidden'); }
    if (label) label.innerText = 'Belum ada rekaman';
    if (clearBtn) clearBtn.classList.add('hidden');
  };

  function setPendingVoiceNote(dataUrl, statusText) {
    pendingVoiceNoteDataUrl = dataUrl;
    const preview = document.getElementById('vn-preview-audio');
    const label = document.getElementById('vn-status-label');
    const clearBtn = document.getElementById('vn-clear-btn');
    if (preview) { preview.src = dataUrl; preview.classList.remove('hidden'); }
    if (label) label.innerText = statusText || 'Voice note siap';
    if (clearBtn) clearBtn.classList.remove('hidden');
  }
  window.setPendingVoiceNote = setPendingVoiceNote;

  async function uploadAudioToStorageOrDataUrl(blob, labelText) {
    if (window.CloudSync && typeof window.CloudSync.uploadMedia === 'function') {
      const ext = (blob.type && blob.type.includes('mp4')) ? 'm4a' : (blob.type && blob.type.includes('mpeg')) ? 'mp3' : 'webm';
      const up = await window.CloudSync.uploadMedia(blob, 'voice-notes', ext);
      if (up.ok && up.url) {
        return { url: up.url, status: labelText || 'Tersimpan di cloud' };
      }
    }
    const dataUrl = await new Promise((res) => {
      const r = new FileReader();
      r.onload = (ev) => res(ev.target.result);
      r.readAsDataURL(blob);
    });
    return { url: dataUrl, status: labelText || 'Voice note siap' };
  }

  function initVoiceNoteFormControls() {
    const recBtn = document.getElementById('vn-record-btn');
    const recLabel = document.getElementById('vn-record-label');
    const fileInput = document.getElementById('input-voice-file');
    const clearBtn = document.getElementById('vn-clear-btn');

    if (clearBtn) clearBtn.addEventListener('click', window.clearPendingVoiceNote);

    if (fileInput) {
      fileInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
          app.showToast('Ukuran audio maks. 5 MB', 'fa-triangle-exclamation');
          return;
        }
        const { url, status } = await uploadAudioToStorageOrDataUrl(file, file.name.slice(0, 22));
        setPendingVoiceNote(url, status);
      });
    }

    if (recBtn && navigator.mediaDevices && window.MediaRecorder) {
      recBtn.addEventListener('click', async () => {
        if (mediaRecorder && mediaRecorder.state === 'recording') {
          mediaRecorder.stop();
          if (recLabel) recLabel.innerText = 'Rekam';
          recBtn.classList.remove('animate-pulse');
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          recordChunks = [];
          mediaRecorder = new MediaRecorder(stream);
          mediaRecorder.ondataavailable = (ev) => {
            if (ev.data.size > 0) recordChunks.push(ev.data);
          };
          mediaRecorder.onstop = async () => {
            stream.getTracks().forEach((t) => t.stop());
            const blob = new Blob(recordChunks, { type: 'audio/webm' });
            const { url, status } = await uploadAudioToStorageOrDataUrl(blob, 'Rekaman siap diputar');
            setPendingVoiceNote(url, status);
          };
          mediaRecorder.start();
          if (recLabel) recLabel.innerText = 'Stop';
          recBtn.classList.add('animate-pulse');
          app.showToast('Merekam suara...', 'fa-microphone');
        } catch (err) {
          app.showToast('Izin mikrofon ditolak', 'fa-triangle-exclamation');
        }
      });
    } else if (recBtn) {
      recBtn.disabled = true;
      recBtn.classList.add('opacity-50');
    }
  }

  function stopActiveCardVn() {
    if (activeCardAudio) {
      activeCardAudio.pause();
      activeCardAudio = null;
    }
    if (activeCardVnId) {
      const wave = document.getElementById(`vn-wave-${activeCardVnId}`);
      const lbl = document.getElementById(`vn-label-${activeCardVnId}`);
      const btn = document.querySelector(`.play-vn-btn[data-id="${activeCardVnId}"] i`);
      if (wave) wave.classList.remove('vn-playing');
      if (lbl) lbl.innerText = 'Klik untuk dengar';
      if (btn) btn.className = 'fa-solid fa-play';
      activeCardVnId = null;
    }
  }

  window.attachVoiceNoteHandlers = function () {
    document.querySelectorAll('.play-vn-btn').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        const mem = app.getMemories().find((m) => m.id === id);
        if (!mem || !mem.voiceNote) return;

        if (activeCardVnId === id && activeCardAudio) {
          stopActiveCardVn();
          return;
        }
        stopActiveCardVn();

        const audioObj = new Audio(mem.voiceNote);
        activeCardAudio = audioObj;
        activeCardVnId = id;
        const wave = document.getElementById(`vn-wave-${id}`);
        const lbl = document.getElementById(`vn-label-${id}`);
        const icon = btn.querySelector('i');
        if (wave) wave.classList.add('vn-playing');
        if (lbl) lbl.innerText = 'Memutar...';
        if (icon) icon.className = 'fa-solid fa-pause';

        audioObj.onended = stopActiveCardVn;
        audioObj.play().catch(() => {
          stopActiveCardVn();
          app.showToast('Gagal memutar voice note', 'fa-triangle-exclamation');
        });
      };
    });

    document.querySelectorAll('.card-vn-upload-input').forEach((input) => {
      input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 2.5 * 1024 * 1024) {
          app.showToast('Ukuran audio maks. 2.5 MB', 'fa-triangle-exclamation');
          return;
        }
        const id = input.getAttribute('data-id');
        const mem = app.getMemories().find((m) => m.id === id);
        if (!mem) return;
        const reader = new FileReader();
        reader.onload = (evt) => {
          mem.voiceNote = evt.target.result;
          app.saveState();
          app.renderMemories();
          setTimeout(() => {
            document.getElementById(`card-inner-${id}`)?.classList.add('card-flipped');
          }, 80);
          app.showToast('Voice note ditambahkan!', 'fa-microphone');
        };
        reader.readAsDataURL(file);
      };
    });
  };

  // ═══════════════════════════════════════════════════════════
  // 5. BUCKET LIST / RENCANA MASA DEPAN
  // ═══════════════════════════════════════════════════════════
  function renderBucketList() {
    const container = document.getElementById('bucket-list-container');
    const label = document.getElementById('bucket-progress-label');
    const bar = document.getElementById('bucket-progress-bar');
    if (!container) return;

    const doneCount = bucketList.filter((b) => b.done).length;
    const total = bucketList.length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    if (label) label.innerText = `${doneCount} / ${total} Tercapai`;
    if (bar) bar.style.width = `${pct}%`;

    container.innerHTML = '';
    if (total === 0) {
      container.innerHTML = `<p class="text-xs text-surface-400 text-center col-span-full py-6">Belum ada rencana masa depan. Tambahkan impian pertama kalian!</p>`;
      return;
    }

    bucketList.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = `flex items-center gap-3.5 p-4 rounded-2xl border transition-all duration-300 ${
        item.done
          ? 'bg-[#F6F2EB]/90 border-[#B5925B]/30'
          : 'bg-[#FFFDF9] border-[#151312]/[0.08] hover:border-[#B5925B]/45'
      }`;
      card.innerHTML = `
        <button type="button" class="bucket-toggle-btn w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition cursor-pointer ${
          item.done
            ? 'bg-[#151312] border-[#151312] text-[#E3CCA3]'
            : 'border-[#151312]/25 bg-transparent hover:border-[#B5925B]'
        }" data-id="${item.id}" aria-label="Tandai tercapai">
          ${item.done ? '<i class="fa-solid fa-check text-[9px]"></i>' : ''}
        </button>
        <div class="flex-1 min-w-0">
          <div class="flex items-baseline gap-2">
            <span class="font-bodoni text-xs text-[#B5925B] shrink-0">${String(idx + 1).padStart(2, '0')}</span>
            <p class="text-xs sm:text-[13.5px] font-normal ${item.done ? 'line-through text-[#8C8278]' : 'text-[#151312]'} truncate">${item.title}</p>
          </div>
          <span class="inline-block text-[9px] font-medium uppercase tracking-[0.2em] text-[#8C8278] mt-1">${item.category}</span>
        </div>
        <button type="button" class="bucket-delete-btn w-8 h-8 rounded-full text-[#8C8278]/60 hover:text-[#9C5A49] hover:bg-[#9C5A49]/10 flex items-center justify-center transition cursor-pointer shrink-0" data-id="${item.id}" title="Hapus">
          <i class="fa-regular fa-trash-can text-[11px]"></i>
        </button>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll('.bucket-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const it = bucketList.find((b) => b.id === id);
        if (!it) return;
        it.done = !it.done;
        saveBucketList();
        renderBucketList();
        if (it.done && typeof confetti === 'function') {
          confetti({ particleCount: 40, spread: 70, origin: { y: 0.7 }, colors: ['#D4AF37', '#B25E4D', '#10B981'] });
          app.showToast(`Tercapai: ${it.title}`, 'fa-check');
        }
      });
    });

    container.querySelectorAll('.bucket-delete-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        bucketList = bucketList.filter((b) => b.id !== id);
        saveBucketList();
        renderBucketList();
      });
    });
  }

  const bucketForm = document.getElementById('bucket-add-form');
  if (bucketForm) {
    bucketForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('bucket-input-title');
      const catInput = document.getElementById('bucket-input-category');
      const title = (titleInput.value || '').trim();
      if (!title) return;
      bucketList.unshift({
        id: 'b-' + Date.now(),
        title,
        category: catInput ? catInput.value : 'Travel',
        done: false
      });
      titleInput.value = '';
      saveBucketList();
      renderBucketList();
      app.showToast('Impian ditambahkan!', 'fa-star');
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 6. FLOATING MINI PLAYER + SYNCED LYRICS
  // ═══════════════════════════════════════════════════════════
  const LYRICS_MAP = {
    'About You': [
      { t: 0, text: 'I know a place...' },
      { t: 45, text: 'It’s somewhere I go when I need to remember your face' },
      { t: 78, text: 'We get married in our heads' },
      { t: 98, text: 'Something to do while we try to recall how we met' },
      { t: 120, text: 'Do you think I have forgotten?' },
      { t: 135, text: 'Do you think I have forgotten about you?' },
      { t: 170, text: 'You and I were alive...' },
      { t: 195, text: 'And I’ll never stop thinking about you' },
      { t: 235, text: 'There was something about you that now I can’t remember' },
      { t: 270, text: 'Do you think I have forgotten about you?' }
    ],
    'Bergema Sampai Selamanya': [
      { t: 0, text: 'Aku ingin jadi teman nyamanku' },
      { t: 45, text: 'Menemani tiap langkah perjalananmu' },
      { t: 95, text: 'Semoga bergema sampai selamanya' },
      { t: 150, text: 'Kisah indah kita berdua...' }
    ]
  };

  function initMiniPlayer() {
    const mini = document.getElementById('mini-player');
    const miniPlayBtn = document.getElementById('mini-play-btn');
    const miniVinylBtn = document.getElementById('mini-vinyl-btn');
    const miniPlayIcon = document.getElementById('mini-play-icon');
    const miniVinylDisc = document.getElementById('mini-vinyl-disc');
    const miniTitle = document.getElementById('mini-song-title');
    const miniLyric = document.getElementById('mini-lyric-line');
    const miniBar = document.getElementById('mini-progress-bar');
    const miniTopBtn = document.getElementById('mini-top-btn');
    const audioEl = app.getAudioEl();

    if (!mini) return;

    function toggleVisibility() {
      if (window.scrollY > 420) mini.classList.remove('mini-hidden');
      else mini.classList.add('mini-hidden');
    }
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    if (miniPlayBtn) miniPlayBtn.addEventListener('click', app.togglePlay);
    if (miniVinylBtn) miniVinylBtn.addEventListener('click', app.togglePlay);
    if (miniTopBtn) miniTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    setInterval(() => {
      const playing = app.isAudioPlaying();
      const cfg = app.getConfig();
      const songTitle = (cfg && cfg.music && cfg.music.title) ? cfg.music.title : 'About You';
      if (miniTitle) miniTitle.innerText = songTitle;
      if (miniPlayIcon) miniPlayIcon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
      if (miniVinylDisc) miniVinylDisc.classList.toggle('spin-vinyl-paused', !playing);

      if (audioEl && audioEl.duration > 0) {
        const cur = audioEl.currentTime || 0;
        if (miniBar) miniBar.style.width = `${Math.min(100, (cur / audioEl.duration) * 100)}%`;

        const lines = LYRICS_MAP[songTitle];
        if (lines && miniLyric) {
          let active = lines[0].text;
          for (const l of lines) {
            if (cur >= l.t) active = l.text;
          }
          miniLyric.innerText = `"${active}"`;
        } else if (miniLyric) {
          miniLyric.innerText = (cfg && cfg.music && cfg.music.artist) || 'Soundtrack of Us';
        }
      }
    }, 350);
  }

  // ═══════════════════════════════════════════════════════════
  // 7. OUR WRAPPED (IG STORY STYLE VERTICAL REPLAY)
  // ═══════════════════════════════════════════════════════════
  const wrappedModal = document.getElementById('wrapped-modal');
  const wrappedBody = document.getElementById('wrapped-slide-body');
  const wrappedProgress = document.getElementById('wrapped-progress-bars');
  const wrappedCounter = document.getElementById('wrapped-slide-counter');
  const wrappedPauseBtn = document.getElementById('wrapped-pause-btn');
  const wrappedPauseIcon = document.getElementById('wrapped-pause-icon');

  let wrappedSlides = [];
  let wrappedIdx = 0;
  let wrappedPaused = false;
  let wrappedTimer = null;
  let wrappedStartTs = 0;
  const SLIDE_DURATION = 5200;

  function buildWrappedSlides() {
    const cfg = app.getConfig();
    const mems = app.getMemories();
    const stats = app.getJourneyStats();
    const start = new Date(cfg.startDate || '2018-10-02T00:00:00');
    const days = Math.max(1, Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24)));
    const years = (days / 365.25).toFixed(1);

    const sortedByDate = [...mems].sort((a, b) => new Date(a.date || '2018-01-01') - new Date(b.date || '2018-01-01'));
    const firstMem = sortedByDate[0];

    const mostLiked = [...mems].sort((a, b) => (b.likes || 0) - (a.likes || 0))[0];

    // Most visited region
    const cityCounts = {};
    mems.forEach((m) => {
      const city = (m.locationName || '').split(',')[0].trim() || 'Indonesia';
      cityCounts[city] = (cityCounts[city] || 0) + 1;
    });
    const topCityEntry = Object.entries(cityCounts).sort((a, b) => b[1] - a[1])[0] || ['Yogyakarta', 1];
    const totalPhotos = mems.reduce((sum, m) => sum + ((m.photos && m.photos.length) || 1), 0);

    return [
      {
        bg: 'linear-gradient(160deg, #161412 0%, #241D19 55%, #0F0E0D 100%)',
        html: `
          <div class="wrapped-slide-anim space-y-5">
            <span class="inline-block px-3.5 py-1 rounded-full bg-white/[0.06] border border-[#D8BF92]/35 text-[#D8BF92] text-[9.5px] font-medium uppercase tracking-[0.3em]">Our Wrapped</span>
            <h2 class="font-bodoni text-4xl font-normal leading-tight text-[#FAF6F0]">${cfg.partner1} <span class="font-cormorant italic text-[#D8BF92] font-light">&amp;</span> ${cfg.partner2}</h2>
            <div class="w-10 h-px bg-[#D8BF92]/50 mx-auto"></div>
            <p class="font-cormorant italic text-lg text-[#C7BEB5] leading-relaxed max-w-xs mx-auto">Kilas balik perjalanan kita sejak ${app.formatDateIndo(cfg.startDate)}.</p>
          </div>
        `
      },
      {
        bg: 'linear-gradient(160deg, #1A1412 0%, #34211B 55%, #110E0D 100%)',
        html: `
          <div class="wrapped-slide-anim space-y-3">
            <p class="text-[10px] uppercase tracking-[0.3em] text-[#D8BF92]">Waktu Bersama</p>
            <p class="font-bodoni text-6xl font-normal text-[#FAF6F0] tabular-nums tracking-tight">${days.toLocaleString('id-ID')}</p>
            <p class="font-cormorant italic text-2xl text-[#E3CCA3]">hari penuh cerita (&plusmn;${years} tahun)</p>
            <p class="text-[11px] tracking-wide text-white/60 pt-3">${mems.length} Momen &bull; ${totalPhotos} Potret Terarsip</p>
          </div>
        `
      },
      {
        bg: 'linear-gradient(160deg, #131618 0%, #1E252B 55%, #0D0F10 100%)',
        html: firstMem ? `
          <div class="wrapped-slide-anim space-y-4">
            <p class="text-[10px] uppercase tracking-[0.3em] text-[#D8BF92]">Bab Pertama</p>
            <img src="${(firstMem.photos && firstMem.photos[0]) || firstMem.photo}" class="w-48 h-48 mx-auto rounded-2xl object-cover border border-[#D8BF92]/35 shadow-2xl">
            <div>
              <h3 class="font-bodoni text-2xl font-normal text-[#FAF6F0]">${firstMem.title}</h3>
              <p class="text-[11px] text-white/60 mt-1 tracking-wide">${app.formatDateIndo(firstMem.date)} &bull; ${firstMem.locationName}</p>
            </div>
          </div>
        ` : `<p>Belum ada momen</p>`
      },
      {
        bg: 'linear-gradient(160deg, #191612 0%, #2F261A 55%, #0F0E0C 100%)',
        html: `
          <div class="wrapped-slide-anim space-y-3">
            <p class="text-[10px] uppercase tracking-[0.3em] text-[#D8BF92]">Destinasi Paling Sering</p>
            <p class="font-bodoni text-4xl font-normal text-[#FAF6F0]">${topCityEntry[0]}</p>
            <p class="font-cormorant italic text-lg text-[#D8BF92]">${topCityEntry[1]} momen tersimpan di sana</p>
            <div class="mt-5 mx-auto max-w-[260px] p-4 rounded-2xl bg-white/[0.04] border border-[#D8BF92]/25">
              <p class="text-[9.5px] uppercase tracking-[0.26em] text-white/50">Total Jarak Tempuh</p>
              <p class="font-bodoni text-3xl font-normal text-[#E3CCA3] mt-1">&plusmn;${stats.totalKm.toLocaleString('id-ID')} km</p>
              <p class="text-[10.5px] text-white/55 mt-1">${stats.places} tempat &bull; ${stats.regions} wilayah</p>
            </div>
          </div>
        `
      },
      {
        bg: 'linear-gradient(160deg, #1B1316 0%, #341D25 55%, #100C0D 100%)',
        html: mostLiked ? `
          <div class="wrapped-slide-anim space-y-4">
            <p class="text-[10px] uppercase tracking-[0.3em] text-[#D8BF92]">Momen Paling Berkesan</p>
            <img src="${(mostLiked.photos && mostLiked.photos[0]) || mostLiked.photo}" class="w-48 h-48 mx-auto rounded-2xl object-cover border border-[#D8BF92]/35 shadow-2xl">
            <div>
              <h3 class="font-bodoni text-2xl font-normal text-[#FAF6F0]">${mostLiked.title}</h3>
              <p class="inline-flex items-center gap-1.5 px-3.5 py-1 mt-2 rounded-full bg-white/[0.07] border border-white/15 text-[11px] tracking-wider text-[#E3CCA3]">
                <i class="fa-solid fa-heart text-[10px]"></i> ${mostLiked.likes || 0} suka
              </p>
            </div>
          </div>
        ` : `<p>Belum ada momen</p>`
      },
      {
        bg: 'linear-gradient(160deg, #161412 0%, #261E19 55%, #0D0C0B 100%)',
        html: `
          <div class="wrapped-slide-anim space-y-5">
            <img src="assets/logo-crest.png" alt="C&amp;R" class="w-14 h-14 mx-auto object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
            <h3 class="font-bodoni text-3xl font-normal leading-snug text-[#FAF6F0]">Terima kasih telah terus berjalan bersama.</h3>
            <p class="font-cormorant italic text-lg text-[#D8BF92] max-w-xs mx-auto">"${cfg.quote}"</p>
            <p class="text-[9.5px] uppercase tracking-[0.3em] text-white/50 pt-2">To Be Continued</p>
          </div>
        `
      }
    ];
  }

  function renderWrappedBars() {
    if (!wrappedProgress) return;
    wrappedProgress.innerHTML = wrappedSlides
      .map((_, i) => `<div class="flex-1 h-1 rounded-full bg-white/25 overflow-hidden"><div class="wrapped-progress-fill" id="wb-fill-${i}" style="width:${i < wrappedIdx ? '100%' : '0%'}"></div></div>`)
      .join('');
  }

  function showWrappedSlide(index) {
    if (wrappedSlides.length === 0) return;
    wrappedIdx = Math.max(0, Math.min(wrappedSlides.length - 1, index));
    const slide = wrappedSlides[wrappedIdx];
    const card = document.getElementById('wrapped-card');
    if (card) card.style.background = slide.bg;
    if (wrappedBody) wrappedBody.innerHTML = slide.html;
    if (wrappedCounter) wrappedCounter.innerText = `${wrappedIdx + 1} / ${wrappedSlides.length}`;
    renderWrappedBars();
    wrappedStartTs = Date.now();
    startWrappedTimer();
  }

  function startWrappedTimer() {
    clearInterval(wrappedTimer);
    wrappedTimer = setInterval(() => {
      if (wrappedPaused || !wrappedModal || wrappedModal.classList.contains('hidden')) return;
      const elapsed = Date.now() - wrappedStartTs;
      const pct = Math.min(100, (elapsed / SLIDE_DURATION) * 100);
      const fill = document.getElementById(`wb-fill-${wrappedIdx}`);
      if (fill) fill.style.width = `${pct}%`;
      if (elapsed >= SLIDE_DURATION) {
        if (wrappedIdx < wrappedSlides.length - 1) showWrappedSlide(wrappedIdx + 1);
        else clearInterval(wrappedTimer);
      }
    }, 60);
  }

  function openWrapped() {
    wrappedSlides = buildWrappedSlides();
    wrappedPaused = false;
    if (wrappedPauseIcon) wrappedPauseIcon.className = 'fa-solid fa-pause';
    if (wrappedModal) wrappedModal.classList.remove('hidden');
    showWrappedSlide(0);
    if (!app.isAudioPlaying()) {
      try { app.playFromUnlock(); } catch (e) {}
    }
  }

  function closeWrapped() {
    clearInterval(wrappedTimer);
    if (wrappedModal) wrappedModal.classList.add('hidden');
  }

  ['open-wrapped-hero-btn', 'open-wrapped-nav-btn', 'open-wrapped-mobile-btn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openWrapped);
  });
  document.getElementById('close-wrapped-btn')?.addEventListener('click', closeWrapped);
  document.getElementById('wrapped-tap-prev')?.addEventListener('click', () => showWrappedSlide(wrappedIdx - 1));
  document.getElementById('wrapped-tap-next')?.addEventListener('click', () => {
    if (wrappedIdx < wrappedSlides.length - 1) showWrappedSlide(wrappedIdx + 1);
    else closeWrapped();
  });
  document.getElementById('wrapped-replay-btn')?.addEventListener('click', () => showWrappedSlide(0));
  if (wrappedPauseBtn) {
    wrappedPauseBtn.addEventListener('click', () => {
      wrappedPaused = !wrappedPaused;
      if (!wrappedPaused) wrappedStartTs = Date.now();
      if (wrappedPauseIcon) wrappedPauseIcon.className = wrappedPaused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 8. SILENT SUPABASE AUTO-SYNC & LIGHTWEIGHT REALTIME POLL
  // ═══════════════════════════════════════════════════════════
  let pushTimer = null;
  let lastKnownUpdatedAt = null;

  function applyCloudPayload(data, updatedAt) {
    if (!data) return;
    if (updatedAt) lastKnownUpdatedAt = updatedAt;
    if (data.config) app.setConfig(data.config);
    if (Array.isArray(data.memories)) app.setMemories(data.memories);
    if (Array.isArray(data.bucketList)) {
      bucketList = data.bucketList;
      saveBucketList(true);
      renderBucketList();
    }
    app.saveState(true);
    app.updateHeroUI();
    app.tickLoveCounter();
    app.renderMemories();
    app.renderMapMarkers();
    if (typeof window.renderOnThisDay === 'function') window.renderOnThisDay();
  }

  async function pushToCloudNow() {
    if (!window.CloudSync || !window.CloudSync.isConfigured()) return;
    const payload = {
      config: app.getConfig(),
      memories: app.getMemories(),
      bucketList
    };
    const res = await window.CloudSync.push(payload);
    if (res.ok && res.updatedAt) {
      lastKnownUpdatedAt = res.updatedAt;
    } else if (!res.ok) {
      console.warn('Cloud push gagal:', res.reason);
    }
  }

  window.onMemoirStateSaved = function () {
    if (!window.CloudSync || !window.CloudSync.isConfigured()) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushToCloudNow, 900);
  };

  function initCloudSyncUI() {
    if (!window.CloudSync || !window.CloudSync.isConfigured()) return;
    // Initial silent pull
    window.CloudSync.pull().then((res) => {
      if (res.ok && !res.empty && res.data) {
        applyCloudPayload(res.data, res.updatedAt);
      }
    });

    // Lightweight realtime sync: check updated_at every 15s while tab is visible
    setInterval(async () => {
      if (document.hidden || !window.CloudSync.getUpdatedAt) return;
      const meta = await window.CloudSync.getUpdatedAt();
      if (meta.ok && meta.updatedAt && meta.updatedAt !== lastKnownUpdatedAt) {
        const res = await window.CloudSync.pull();
        if (res.ok && !res.empty && res.data) {
          applyCloudPayload(res.data, res.updatedAt);
          app.showToast('Ada momen baru tersinkron', 'fa-sparkles');
        }
      }
    }, 15000);
  }

  // ═══════════════════════════════════════════════════════════
  // 9. THEME TOGGLE (ALABASTER ↔ OBSIDIAN NIGHT MODE)
  // ═══════════════════════════════════════════════════════════
  const THEME_KEY = 'cr_theme_mode_v1';
  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle-btn');
    const icon = document.getElementById('theme-toggle-icon');
    function applyTheme(dark) {
      document.body.classList.toggle('theme-obsidian', dark);
      if (icon) icon.className = dark ? 'fa-regular fa-sun' : 'fa-regular fa-moon';
    }
    const saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved === 'obsidian');
    if (btn) {
      btn.addEventListener('click', () => {
        const nextDark = !document.body.classList.contains('theme-obsidian');
        applyTheme(nextDark);
        localStorage.setItem(THEME_KEY, nextDark ? 'obsidian' : 'alabaster');
        app.showToast(nextDark ? 'Mode Malam Obsidian' : 'Mode Siang Alabaster', nextDark ? 'fa-moon' : 'fa-sun');
      });
    }
  }

  // ═══════════════════════════════════════════════════════════
  // 10. GOLD SCROLL PROGRESS HAIRLINE
  // ═══════════════════════════════════════════════════════════
  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress-bar');
    if (!bar) return;
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // ═══════════════════════════════════════════════════════════
  // 11. HERO EDITORIAL ARCH SLIDESHOW (ALL PHOTOS, 2-BUFFER)
  // ═══════════════════════════════════════════════════════════
  function initHeroArch() {
    const container = document.getElementById('hero-arch-slideshow');
    if (!container) return;

    function getAllPhotos() {
      const set = new Set();
      app.getMemories().forEach((m) => {
        const list = Array.isArray(m.photos) && m.photos.length > 0 ? m.photos : (m.photo ? [m.photo] : []);
        list.forEach((p) => { if (p) set.add(p); });
      });
      return Array.from(set);
    }

    let pool = getAllPhotos();
    if (pool.length === 0) return;

    // Shuffle lightly so each visit feels fresh while still covering every photo
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    // Use only 2 <img> layers to stay super lightweight even with 40+ photos
    container.innerHTML = '';
    const imgA = document.createElement('img');
    const imgB = document.createElement('img');
    imgA.className = 'hero-arch-img active';
    imgB.className = 'hero-arch-img';
    imgA.alt = 'Kenangan Chandra & Reva';
    imgB.alt = 'Kenangan Chandra & Reva';
    imgA.src = pool[0];
    container.appendChild(imgA);
    container.appendChild(imgB);

    let idx = 0;
    let showingA = true;

    setInterval(() => {
      const latest = getAllPhotos();
      if (latest.length > pool.length) {
        latest.forEach((p) => { if (!pool.includes(p)) pool.push(p); });
      }
      if (pool.length < 2) return;

      idx = (idx + 1) % pool.length;
      const nextSrc = pool[idx];
      const nextImg = showingA ? imgB : imgA;
      const curImg = showingA ? imgA : imgB;

      const preloader = new Image();
      preloader.onload = () => {
        nextImg.src = nextSrc;
        nextImg.classList.add('active');
        curImg.classList.remove('active');
        showingA = !showingA;
      };
      preloader.src = nextSrc;
    }, 4500);
  }

  // ═══════════════════════════════════════════════════════════
  // 12. MINIMALIST CHAMPAGNE CUSTOM CURSOR (DESKTOP)
  // ═══════════════════════════════════════════════════════════
  function initCustomCursor() {
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    const dot = document.getElementById('custom-cursor');
    const ring = document.getElementById('custom-cursor-ring');
    if (!dot || !ring) return;
    let rx = -100, ry = -100, tx = -100, ty = -100;
    window.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    }, { passive: true });
    function loop() {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
    document.addEventListener('mouseover', (e) => {
      const hit = e.target.closest('a, button, label, input, select, .archival-card-front, #hero-vinyl-btn');
      document.body.classList.toggle('cursor-hover', !!hit);
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 13. ON THIS DAY BANNER
  // ═══════════════════════════════════════════════════════════
  window.renderOnThisDay = function () {
    const banner = document.getElementById('on-this-day-banner');
    if (!banner) return;
    const today = new Date();
    const mm = today.getMonth();
    const dd = today.getDate();
    const match = app.getMemories().find((m) => {
      if (!m.date) return false;
      const d = new Date(m.date);
      return d.getMonth() === mm && d.getDate() === dd && d.getFullYear() < today.getFullYear();
    });
    if (!match) {
      banner.classList.add('hidden');
      banner.innerHTML = '';
      return;
    }
    const yearsAgo = today.getFullYear() - new Date(match.date).getFullYear();
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <button type="button" id="otd-jump-btn" class="on-this-day-pill w-full px-4 py-2.5 rounded-full flex items-center justify-center gap-2.5 text-xs transition hover:-translate-y-0.5 cursor-pointer">
        <i class="fa-solid fa-sparkles text-[#B5925B] text-[11px]"></i>
        <span><strong>Hari ini, ${yearsAgo} tahun lalu:</strong> ${match.title}</span>
        <i class="fa-solid fa-arrow-right text-[10px] text-[#B5925B]"></i>
      </button>
    `;
    document.getElementById('otd-jump-btn')?.addEventListener('click', () => {
      const el = document.getElementById(`card-inner-${match.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => el.classList.add('card-flipped'), 550);
      }
    });
  };

  // ═══════════════════════════════════════════════════════════
  // 14. OUR WRAPPED — SAVE AS PNG (html2canvas)
  // ═══════════════════════════════════════════════════════════
  const savePngBtn = document.getElementById('wrapped-save-png-btn');
  if (savePngBtn) {
    savePngBtn.addEventListener('click', async () => {
      const card = document.getElementById('wrapped-card');
      if (!card) return;
      if (typeof window.html2canvas !== 'function') {
        app.showToast('Fitur simpan sedang dimuat, coba lagi', 'fa-triangle-exclamation');
        return;
      }
      const prevPaused = wrappedPaused;
      wrappedPaused = true;
      app.showToast('Menyiapkan gambar PNG...', 'fa-image');
      try {
        const canvas = await window.html2canvas(card, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#151312'
        });
        const a = document.createElement('a');
        a.download = `our-wrapped-slide-${wrappedIdx + 1}.png`;
        a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a);
        a.click();
        a.remove();
        app.showToast('Slide disimpan sebagai PNG!', 'fa-check');
      } catch (err) {
        app.showToast('Gagal menyimpan gambar', 'fa-triangle-exclamation');
      } finally {
        wrappedPaused = prevPaused;
        if (!wrappedPaused) wrappedStartTs = Date.now();
      }
    });
  }

  // Smooth Scroll Reveal for Editorial Sections
  function initScrollReveal() {
    const sections = document.querySelectorAll('.reveal-section');
    if (!sections.length) return;
    if (!('IntersectionObserver' in window)) {
      sections.forEach((s) => s.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    sections.forEach((s) => io.observe(s));
  }

  // Init everything cleanly
  initLockScreen();
  initGalleryModes();
  initVoiceNoteFormControls();
  renderBucketList();
  initMiniPlayer();
  initCloudSyncUI();
  initThemeToggle();
  initScrollProgress();
  initHeroArch();
  initCustomCursor();
  window.renderOnThisDay();
  initScrollReveal();
})();
