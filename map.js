// 脚本区：管理探索状态、地图卡片和详情弹窗。
const cards = portfolioData.explorationCards;
const cardGrid = document.getElementById('atlas-grid-map');
const cardDialog = document.querySelector('.atlas-card-dialog');
const resumeDialog = document.getElementById('atlas-resume-dialog');
const projectGrid = cardDialog.querySelector('.atlas-dialog-project-grid');
const exploredCards = new Set();
const cardButtons = [];
let activeCardIndex = 0;
let resumeHasBeenShown = false;

// 首页素材与效果参数：替换 GALLERY_IMAGES 中的 URL 数组即可更换图片。
const HOME_TRAIL_CONFIG = {
  galleryImageCount: 85,
  poolSize: 88,
  sourceWidth: 400,
  sourceHeight: 500,
  cardAspectRatio: 4 / 3,
  imageLifetime: 1350,
  exitDuration: 500,
  minCardWidth: 140,
  maxCardWidth: 220,
  cardWidthRatio: 0.28,
  rotationRange: 10,
  positionJitter: 30,
  slowSpacing: 46,
  fastSpacing: 18,
  fastSpeed: 2.5,
  fallbackPalettes: [
    ['#a4ecff', '#3c69bb', '#171b46'],
    ['#ffe5bd', '#dd8052', '#532e5a'],
    ['#f9ddff', '#9b63c8', '#29245e'],
    ['#b6ffe3', '#299b90', '#113c5f'],
    ['#fff1b1', '#d48b39', '#5f2b31'],
    ['#d7e3ff', '#616bc4', '#202247'],
    ['#ffdfc5', '#f06d4d', '#521c50'],
    ['#dcffff', '#3bcbdc', '#162b68']
  ]
};
const GALLERY_IMAGES = Array.from(
  { length: HOME_TRAIL_CONFIG.galleryImageCount },
  (_, index) => `https://picsum.photos/seed/cici${index}/${HOME_TRAIL_CONFIG.sourceWidth}/${HOME_TRAIL_CONFIG.sourceHeight}`
);

// 顺序对应下方十张星球卡片：钢琴、小提琴、吉他、古筝、笛子、架子鼓、二胡、萨克斯、琵琶、竖琴。
const PLANET_INSTRUMENTS = [
  'piano', 'violin', 'guitar', 'guzheng', 'flute',
  'drums', 'erhu', 'saxophone', 'pipa', 'harp'
];
const HOME_AUDIO_CONFIG = {
  masterVolume: 0.55,
  bgmVolume: 0.3,
  effectsVolume: 0.38,
  fadeInDuration: 1.5,
  bgmStep: 0.34,
  bgmVelocity: 0.38,
  mouseSlowInterval: 145,
  mouseFastInterval: 80,
  mouseNoteDuration: 0.22,
  mouseVelocity: 0.13,
  planetStep: 0.2,
  planetNoteDuration: 0.23,
  planetVelocity: 0.24
};

function setupHomeAudio() {
  const controls = document.querySelector('.atlas-audio-controls');
  const toggle = document.querySelector('.atlas-audio-toggle');
  const volumeControl = controls.querySelector('input[type="range"]');
  const toggleLabel = toggle.querySelector('[data-audio-label]');
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  const preferenceKey = 'cici-home-audio';
  let audioPreferences = { muted: false, volume: HOME_AUDIO_CONFIG.masterVolume };
  try {
    const storedPreferences = JSON.parse(window.localStorage.getItem(preferenceKey) || 'null');
    if (storedPreferences && typeof storedPreferences === 'object') {
      audioPreferences.muted = storedPreferences.muted === true;
      if (Number.isFinite(storedPreferences.volume)) {
        audioPreferences.volume = Math.max(0, Math.min(1, storedPreferences.volume));
      }
    }
  } catch (error) {
    console.warn('无法读取首页音频偏好设置。', error);
  }
  volumeControl.value = String(audioPreferences.volume);
  volumeControl.setAttribute('aria-valuetext', `${Math.round(audioPreferences.volume * 100)}%`);

  if (!AudioContextConstructor) {
    toggle.disabled = true;
    volumeControl.disabled = true;
    toggleLabel.textContent = '音频不可用';
    return {
      playMouseNote() {},
      playPlanetMelody() {},
      stopMouseNotes() {}
    };
  }

  let context = null;
  let master = null;
  let bgmBus = null;
  let effectsBus = null;
  let mouseBus = null;
  let volume = audioPreferences.volume;

  const profiles = {
    piano: { attack: 0.008, cutoff: 4300, partials: [['sine', 1, 1], ['triangle', 2, 0.18]] },
    violin: { attack: 0.08, cutoff: 2800, partials: [['sawtooth', 1, 0.55], ['triangle', 2, 0.17]] },
    guitar: { attack: 0.005, cutoff: 3000, partials: [['triangle', 1, 0.8], ['sine', 2, 0.2]] },
    guzheng: { attack: 0.004, cutoff: 4200, partials: [['triangle', 1, 0.72], ['sine', 2, 0.24], ['sine', 3, 0.08]] },
    flute: { attack: 0.045, cutoff: 3400, partials: [['sine', 1, 1], ['sine', 2, 0.1]] },
    drums: { attack: 0.003, cutoff: 1100, partials: [['triangle', 1, 1], ['sine', 2, 0.14]] },
    erhu: { attack: 0.055, cutoff: 2400, partials: [['sawtooth', 1, 0.52], ['sine', 2, 0.2]] },
    saxophone: { attack: 0.045, cutoff: 2200, partials: [['sawtooth', 1, 0.5], ['triangle', 2, 0.18]] },
    pipa: { attack: 0.004, cutoff: 3900, partials: [['square', 1, 0.28], ['triangle', 2, 0.52], ['sine', 3, 0.12]] },
    harp: { attack: 0.006, cutoff: 5000, partials: [['sine', 1, 1], ['sine', 2, 0.12], ['triangle', 3, 0.07]] }
  };
  const activeOscillators = new Set();
  const bgmNotes = [60, 64, 67, 72, 67, 64, 62, 65, 69, 74, 69, 65];
  const mouseNotes = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81];
  const planetMelody = [0, 4, 7, 12];
  let enabled = false;
  let userMuted = audioPreferences.muted;
  let autoplayBlocked = false;
  let enablePromise = null;
  let bgmTimer = null;
  let lastMouseNoteAt = -Infinity;

  function savePreferences() {
    try {
      window.localStorage.setItem(preferenceKey, JSON.stringify({ muted: userMuted, volume }));
    } catch (error) {
      console.warn('无法保存首页音频偏好设置。', error);
    }
  }

  function updateToggle(isEnabled, message) {
    toggle.setAttribute('aria-pressed', String(isEnabled));
    toggle.setAttribute('aria-label', isEnabled ? '关闭背景音乐与音效' : '开启背景音乐与音效');
    toggle.classList.toggle('is-enabled', isEnabled);
    toggleLabel.textContent = message;
  }

  function initializeAudio() {
    context = new AudioContextConstructor();
    master = context.createGain();
    bgmBus = context.createGain();
    effectsBus = context.createGain();
    mouseBus = context.createGain();
    master.gain.value = 0;
    bgmBus.gain.value = HOME_AUDIO_CONFIG.bgmVolume;
    effectsBus.gain.value = HOME_AUDIO_CONFIG.effectsVolume;
    mouseBus.gain.value = 0;
    bgmBus.connect(master);
    effectsBus.connect(master);
    mouseBus.connect(effectsBus);
    master.connect(context.destination);
  }

  function midiToFrequency(note) {
    return 440 * (2 ** ((note - 69) / 12));
  }

  function playNote(instrument, note, when, duration, velocity, bus) {
    if (!enabled) return;

    const profile = profiles[instrument];
    const start = Math.max(context.currentTime + 0.01, when);
    const frequency = midiToFrequency(note);
    const filter = context.createBiquadFilter();
    const envelope = context.createGain();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(profile.cutoff, start);
    filter.connect(envelope);
    envelope.connect(bus);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.linearRampToValueAtTime(velocity, start + profile.attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    profile.partials.forEach(([waveform, multiplier, level]) => {
      const oscillator = context.createOscillator();
      const partialGain = context.createGain();
      oscillator.type = waveform;
      oscillator.frequency.setValueAtTime(frequency * multiplier, start);
      if (instrument === 'drums') {
        oscillator.frequency.exponentialRampToValueAtTime(
          Math.max(35, frequency * multiplier * 0.45),
          start + Math.min(duration, 0.14)
        );
      }
      partialGain.gain.value = level;
      oscillator.connect(partialGain);
      partialGain.connect(filter);
      activeOscillators.add(oscillator);
      oscillator.onended = () => activeOscillators.delete(oscillator);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.04);
    });
  }

  function scheduleBgm() {
    if (!enabled || bgmTimer !== null) return;

    const start = context.currentTime + 0.04;
    bgmNotes.forEach((note, index) => {
      playNote(
        'piano',
        note,
        start + index * HOME_AUDIO_CONFIG.bgmStep,
        HOME_AUDIO_CONFIG.bgmStep * 1.35,
        HOME_AUDIO_CONFIG.bgmVelocity,
        bgmBus
      );
    });
    bgmTimer = window.setTimeout(() => {
      bgmTimer = null;
      scheduleBgm();
    }, bgmNotes.length * HOME_AUDIO_CONFIG.bgmStep * 1000);
  }

  function enableSound() {
    if (enabled) return Promise.resolve(true);
    if (enablePromise) return enablePromise;

    try {
      if (!context) initializeAudio();
    } catch (error) {
      console.error('首页音频初始化失败。', error);
      updateToggle(false, '声音启动失败');
      return Promise.resolve(false);
    }

    enablePromise = (context.state === 'running' ? Promise.resolve() : context.resume()).then(() => {
      if (context.state !== 'running') {
        updateToggle(false, '点击开启声音');
        return false;
      }
      enabled = true;
      removeFirstGestureListeners();
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setValueAtTime(0, context.currentTime);
      master.gain.linearRampToValueAtTime(
        volume,
        context.currentTime + HOME_AUDIO_CONFIG.fadeInDuration
      );
      updateToggle(true, '静音');
      scheduleBgm();
      return true;
    }).catch((error) => {
      if (error.name === 'NotAllowedError') {
        autoplayBlocked = true;
        updateToggle(false, '点击开启声音');
      } else {
        console.error('首页音频启动失败。', error);
        updateToggle(false, '声音启动失败');
      }
      return false;
    }).then((result) => {
      enablePromise = null;
      return result;
    });
    return enablePromise;
  }

  function disableSound() {
    enabled = false;
    userMuted = true;
    savePreferences();
    removeFirstGestureListeners();
    if (bgmTimer !== null) {
      window.clearTimeout(bgmTimer);
      bgmTimer = null;
    }
    if (context) {
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setTargetAtTime(0, context.currentTime, 0.025);
      activeOscillators.forEach((oscillator) => {
        oscillator.onended = null;
        oscillator.stop(context.currentTime + 0.03);
      });
      activeOscillators.clear();
    }
    updateToggle(false, '开启声音');
  }

  function playPlanetMelody(index) {
    const play = () => {
      if (!enabled) return;
      const instrument = PLANET_INSTRUMENTS[index];
      const root = 60 + (index % 3) * 2;
      const start = context.currentTime + 0.025;
      planetMelody.forEach((interval, step) => {
        playNote(
          instrument,
          root + interval,
          start + step * HOME_AUDIO_CONFIG.planetStep,
          HOME_AUDIO_CONFIG.planetNoteDuration,
          HOME_AUDIO_CONFIG.planetVelocity,
          effectsBus
        );
      });
    };
    if (enabled) {
      play();
    } else if (!userMuted) {
      enableSound().then(play);
    }
  }

  function removeFirstGestureListeners() {
    document.removeEventListener('pointerdown', startOnFirstGesture);
    document.removeEventListener('pointermove', startOnFirstGesture);
    document.removeEventListener('keydown', startOnFirstGesture);
  }

  function startOnFirstGesture(event) {
    if (event.target instanceof Element && event.target.closest('.atlas-audio-controls')) return;
    if (enabled || userMuted || (autoplayBlocked && event.type === 'pointermove')) return;
    if (!userMuted) enableSound();
  }

  toggle.addEventListener('click', () => {
    if (enabled) {
      disableSound();
    } else {
      userMuted = false;
      savePreferences();
      autoplayBlocked = false;
      enableSound();
    }
  });
  volumeControl.addEventListener('input', () => {
    volume = Number(volumeControl.value);
    volumeControl.setAttribute('aria-valuetext', `${Math.round(volume * 100)}%`);
    savePreferences();
    if (master && enabled) {
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setTargetAtTime(volume, context.currentTime, 0.04);
    }
  });
  document.addEventListener('pointermove', startOnFirstGesture);
  document.addEventListener('pointerdown', startOnFirstGesture);
  document.addEventListener('keydown', startOnFirstGesture);
  if (userMuted) updateToggle(false, '已静音');

  return {
    playMouseNote(speed) {
      if (!enabled) return;
      const speedRatio = Math.min(speed / HOME_TRAIL_CONFIG.fastSpeed, 1);
      const interval = HOME_AUDIO_CONFIG.mouseSlowInterval
        - speedRatio * (HOME_AUDIO_CONFIG.mouseSlowInterval - HOME_AUDIO_CONFIG.mouseFastInterval);
      const now = performance.now();
      if (now - lastMouseNoteAt < interval) return;
      lastMouseNoteAt = now;
      mouseBus.gain.cancelScheduledValues(context.currentTime);
      mouseBus.gain.setTargetAtTime(1, context.currentTime, 0.025);
      playNote(
        'piano',
        mouseNotes[Math.floor(Math.random() * mouseNotes.length)],
        context.currentTime + 0.01,
        HOME_AUDIO_CONFIG.mouseNoteDuration,
        HOME_AUDIO_CONFIG.mouseVelocity * (0.72 + speedRatio * 0.28),
        mouseBus
      );
    },
    playPlanetMelody,
    stopMouseNotes() {
      if (!mouseBus || !context) return;
      mouseBus.gain.cancelScheduledValues(context.currentTime);
      mouseBus.gain.setTargetAtTime(0, context.currentTime, 0.025);
    }
  };
}

function setupHomeImageTrail() {
  const stage = document.querySelector('.atlas-photo-stack');
  if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const intro = stage.closest('.atlas-intro');
  if (!intro) return;
  const header = document.querySelector('.atlas-header');

  const { poolSize, imageLifetime, exitDuration } = HOME_TRAIL_CONFIG;
  const mouseQueue = [];
  const pool = [];
  let poolCursor = 0;
  let cardSequence = 0;
  let lastPointer = null;
  let lastSpawnPoint = null;
  let frameId = 0;
  let pointerWithinStage = false;
  if (header) {
    intro.style.setProperty('--atlas-header-height', `${header.getBoundingClientRect().height}px`);
  }
  let stageBounds = stage.getBoundingClientRect();
  let cardWidth = Math.min(
    HOME_TRAIL_CONFIG.maxCardWidth,
    Math.max(HOME_TRAIL_CONFIG.minCardWidth, stageBounds.width * HOME_TRAIL_CONFIG.cardWidthRatio)
  );
  stage.style.setProperty('--atlas-card-aspect-ratio', String(HOME_TRAIL_CONFIG.cardAspectRatio));

  function clamp(value, min, max) {
    return Math.max(min, Math.min(value, max));
  }

  function updateStageMetrics() {
    if (header) {
      intro.style.setProperty('--atlas-header-height', `${header.getBoundingClientRect().height}px`);
    }
    stageBounds = stage.getBoundingClientRect();
    const nextWidth = Math.min(
      HOME_TRAIL_CONFIG.maxCardWidth,
      Math.max(HOME_TRAIL_CONFIG.minCardWidth, stageBounds.width * HOME_TRAIL_CONFIG.cardWidthRatio)
    );
    if (nextWidth === cardWidth) return;

    cardWidth = nextWidth;
    pool.forEach((slot) => {
      slot.width = cardWidth;
      slot.height = cardWidth / HOME_TRAIL_CONFIG.cardAspectRatio;
      slot.element.style.width = `${cardWidth}px`;
      slot.x = clamp(slot.x, slot.width / 2, stageBounds.width - slot.width / 2);
      slot.y = clamp(slot.y, slot.height / 2, stageBounds.height - slot.height / 2);
    });
  }

  // Build once; every later appearance reuses one of these image elements.
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < poolSize; index += 1) {
    const imageUrl = GALLERY_IMAGES[index % GALLERY_IMAGES.length];
    const palette = HOME_TRAIL_CONFIG.fallbackPalettes[index % HOME_TRAIL_CONFIG.fallbackPalettes.length];
    const card = document.createElement('figure');
    card.className = 'atlas-trail-card';
    card.setAttribute('aria-hidden', 'true');
    card.style.width = `${cardWidth}px`;
    card.style.zIndex = String(index + 1);
    card.style.setProperty('--planet-a', palette[0]);
    card.style.setProperty('--planet-b', palette[1]);
    card.style.setProperty('--planet-c', palette[2]);

    const fallback = document.createElement('span');
    fallback.className = 'atlas-photo-fallback';
    fallback.setAttribute('aria-hidden', 'true');

    const photo = document.createElement('img');
    photo.alt = '';
    photo.decoding = 'async';
    photo.addEventListener('error', () => {
      card.classList.add('is-image-fallback');
    }, { once: true });
    photo.src = imageUrl;

    card.append(fallback, photo);
    fragment.appendChild(card);
    pool.push({
      element: card,
      width: cardWidth,
      height: cardWidth / HOME_TRAIL_CONFIG.cardAspectRatio,
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 0,
      startedAt: 0,
      fadeStartedAt: null,
      fadeStartOpacity: 0,
      active: false
    });
  }
  stage.appendChild(fragment);

  function activateCard(point, time) {
    let slot = null;
    for (let offset = 0; offset < pool.length; offset += 1) {
      const index = (poolCursor + offset) % pool.length;
      if (!pool[index].active) {
        slot = pool[index];
        poolCursor = (index + 1) % pool.length;
        break;
      }
    }

    if (!slot) {
      slot = pool.reduce((oldest, candidate) => (
        candidate.startedAt < oldest.startedAt ? candidate : oldest
      ));
      poolCursor = (pool.indexOf(slot) + 1) % pool.length;
    }

    const jitter = HOME_TRAIL_CONFIG.positionJitter;
    slot.x = clamp(
      point.x + (Math.random() - 0.5) * jitter,
      slot.width / 2,
      stageBounds.width - slot.width / 2
    );
    slot.y = clamp(
      point.y + (Math.random() - 0.5) * jitter,
      slot.height / 2,
      stageBounds.height - slot.height / 2
    );
    slot.rotation = (Math.random() - 0.5) * HOME_TRAIL_CONFIG.rotationRange;
    slot.opacity = 0;
    slot.startedAt = time;
    slot.fadeStartedAt = null;
    slot.fadeStartOpacity = 0;
    slot.active = true;
    slot.element.style.zIndex = String(pool.length + (++cardSequence % pool.length));
    slot.element.style.opacity = '0';
  }

  function addTrailPoint(point, time) {
    if (!lastPointer) {
      lastPointer = { ...point, time };
      lastSpawnPoint = point;
      activateCard(point, time);
      return;
    }

    const elapsed = Math.max(1, time - lastPointer.time);
    const speed = Math.hypot(point.x - lastPointer.x, point.y - lastPointer.y) / elapsed;
    lastPointer = { ...point, time };

    const deltaX = point.x - lastSpawnPoint.x;
    const deltaY = point.y - lastSpawnPoint.y;
    const distance = Math.hypot(deltaX, deltaY);
    if (distance > 2) homeAudio.playMouseNote(speed);
    const speedRatio = Math.min(speed / HOME_TRAIL_CONFIG.fastSpeed, 1);
    const spacing = HOME_TRAIL_CONFIG.slowSpacing
      - speedRatio * (HOME_TRAIL_CONFIG.slowSpacing - HOME_TRAIL_CONFIG.fastSpacing);
    const steps = Math.floor(distance / spacing);
    if (!steps) return;

    for (let step = 1; step <= steps; step += 1) {
      const progress = step * spacing / distance;
      activateCard({
        x: lastSpawnPoint.x + deltaX * progress,
        y: lastSpawnPoint.y + deltaY * progress
      }, time);
    }

    const consumedDistance = steps * spacing;
    lastSpawnPoint = {
      x: lastSpawnPoint.x + deltaX * consumedDistance / distance,
      y: lastSpawnPoint.y + deltaY * consumedDistance / distance
    };
  }

  function updateCard(slot, time) {
    if (!slot.active) return false;

    let opacity;
    let scale;
    if (slot.fadeStartedAt !== null) {
      const progress = (time - slot.fadeStartedAt) / exitDuration;
      opacity = slot.fadeStartOpacity * (1 - progress);
      scale = 1 - 0.08 * Math.min(progress, 1);
      if (progress >= 1) {
        slot.active = false;
        slot.opacity = 0;
        slot.element.style.opacity = '0';
        return false;
      }
    } else {
      const progress = (time - slot.startedAt) / imageLifetime;
      if (progress >= 1) {
        slot.active = false;
        slot.opacity = 0;
        slot.element.style.opacity = '0';
        return false;
      }

      if (progress < 0.1) {
        opacity = progress / 0.1;
        scale = 0.82 + 0.18 * opacity;
      } else if (progress < 0.35) {
        opacity = 1;
        scale = 1;
      } else {
        opacity = (1 - progress) / 0.65;
        scale = 1 - 0.04 * ((progress - 0.35) / 0.65);
      }
    }

    slot.opacity = clamp(opacity, 0, 1);
    slot.element.style.opacity = String(slot.opacity);
    slot.element.style.transform = `translate3d(${slot.x}px,${slot.y}px,0) translate(-50%,-50%) rotate(${slot.rotation}deg) scale(${scale})`;
    return true;
  }

  function animate(time) {
    frameId = 0;
    for (let index = 0; index < mouseQueue.length; index += 1) {
      const sample = mouseQueue[index];
      addTrailPoint(sample.point, sample.time);
    }
    mouseQueue.length = 0;

    let hasActiveCards = false;
    pool.forEach((slot) => {
      if (updateCard(slot, time)) hasActiveCards = true;
    });
    if (mouseQueue.length || hasActiveCards) {
      frameId = window.requestAnimationFrame(animate);
    }
  }

  function scheduleAnimation() {
    if (!frameId) frameId = window.requestAnimationFrame(animate);
  }

  function fadeTrail() {
    mouseQueue.length = 0;
    lastPointer = null;
    lastSpawnPoint = null;
    const time = performance.now();
    pool.forEach((slot) => {
      if (!slot.active) return;
      if (slot.opacity <= 0) {
        slot.active = false;
        return;
      }
      slot.fadeStartedAt = time;
      slot.fadeStartOpacity = slot.opacity;
    });
    scheduleAnimation();
  }

  function leaveStage() {
    if (!pointerWithinStage && !mouseQueue.length) return;
    pointerWithinStage = false;
    homeAudio.stopMouseNotes();
    fadeTrail();
  }

  document.addEventListener('pointermove', (event) => {
    if (event.target instanceof Element && event.target.closest('.atlas-audio-controls')) {
      leaveStage();
      return;
    }
    const insideStage = event.clientX >= stageBounds.left
      && event.clientX <= stageBounds.right
      && event.clientY >= stageBounds.top
      && event.clientY <= stageBounds.bottom;
    if (!insideStage) {
      leaveStage();
      return;
    }

    pointerWithinStage = true;
    const point = { x: event.clientX - stageBounds.left, y: event.clientY - stageBounds.top };
    mouseQueue.push({ point, time: performance.now() });
    if (mouseQueue.length > 128) mouseQueue.shift();
    scheduleAnimation();
  });

  document.documentElement.addEventListener('pointerleave', leaveStage);
  window.addEventListener('blur', leaveStage);
  window.addEventListener('resize', updateStageMetrics);
  window.addEventListener('scroll', () => {
    updateStageMetrics();
    leaveStage();
  }, { passive: true });
}

// 探索进度
function updateProgress() {
  const total = cards.length;
  const explored = exploredCards.size;
  const progressBar = document.querySelector('.atlas-progress-track');
  document.querySelector('.atlas-progress-current').textContent = String(explored);
  document.querySelector('.atlas-progress-fill').style.transform = `scaleX(${explored / total})`;
  progressBar.setAttribute('aria-valuenow', String(explored));
  progressBar.setAttribute('aria-valuetext', `${explored} / ${total}`);
  document.querySelector('.atlas-explored-summary b').textContent = String(explored);
}

function markExplored(index) {
  if (exploredCards.has(index)) return;

  exploredCards.add(index);
  const button = cardButtons[index];
  button.classList.add('is-explored');
  button.querySelector('.atlas-card-state').textContent = '✓ 已探索';
  button.setAttribute('aria-label', `${button.querySelector('.atlas-card-level').textContent} ${cards[index].title}，已探索`);
  updateProgress();
}

function openCard(index) {
  const card = cards[index];
  activeCardIndex = index;
  const accent = getComputedStyle(cardButtons[index]).getPropertyValue('--planet-b').trim();
  cardDialog.style.setProperty('--card-accent', accent);
  cardDialog.querySelector('.atlas-dialog-level').textContent = `LV.${String(index + 1).padStart(2, '0')}`;
  cardDialog.querySelector('.atlas-dialog-icon').textContent = card.icon;
  cardDialog.querySelector('#atlas-dialog-title').textContent = card.title;
  cardDialog.querySelector('.atlas-dialog-subtitle').textContent = card.subtitle;
  cardDialog.querySelector('.atlas-dialog-summary').textContent = card.summary;

  const paragraphs = cardDialog.querySelector('.atlas-dialog-paragraphs');
  paragraphs.replaceChildren();
  card.paragraphs.forEach((text) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    paragraphs.appendChild(paragraph);
  });

  const bullets = cardDialog.querySelector('.atlas-dialog-bullets');
  bullets.replaceChildren();
  card.bullets.forEach((item) => {
    const bullet = document.createElement('li');
    const label = document.createElement('strong');
    const text = document.createElement('span');
    label.textContent = `${item.label}：`;
    text.textContent = item.text;
    bullet.append(label, text);
    bullets.appendChild(bullet);
  });

  const tags = cardDialog.querySelector('.atlas-dialog-tags');
  tags.replaceChildren();
  card.tags.forEach((tag) => {
    const tagElement = document.createElement('span');
    tagElement.textContent = tag;
    tags.appendChild(tagElement);
  });

  const contactLink = cardDialog.querySelector('.atlas-dialog-contact');
  contactLink.hidden = !card.contact;
  if (card.contact) {
    contactLink.href = `mailto:${portfolioData.email.replace(/ /g, '%20')}`;
  }
  projectGrid.replaceChildren();
  card.images.forEach(createProjectCard);
  cardDialog.querySelector('.atlas-dialog-works').hidden = card.images.length === 0;
  if (!cardDialog.open) cardDialog.showModal();
}

// 作品网格
function createProjectCard(imageData) {
  const projectCard = document.createElement('figure');
  projectCard.className = 'atlas-dialog-project-card';

  const image = document.createElement('img');
  image.src = imageData.src;
  image.alt = imageData.caption;
  image.loading = 'lazy';

  const caption = document.createElement('figcaption');
  caption.textContent = imageData.caption;
  projectCard.append(image, caption);
  projectGrid.appendChild(projectCard);
}

function createCard(card, index) {
  const button = document.createElement('button');
  button.className = 'atlas-map-card';
  button.type = 'button';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', 'atlas-card-dialog');
  button.setAttribute('aria-label', `LV.${String(index + 1).padStart(2, '0')} ${card.title}，${card.summary} 点击进入`);
  button.innerHTML = `
    <span class="atlas-card-top">
      <span class="atlas-card-icon" aria-hidden="true"></span>
      <span class="atlas-card-level"></span>
    </span>
    <span class="atlas-card-title"></span>
    <span class="atlas-card-summary"></span>
    <span class="atlas-card-bottom">
      <span class="atlas-card-action">点击进入 <b aria-hidden="true">→</b></span>
      <span class="atlas-card-state">未探索</span>
    </span>
  `;
  button.querySelector('.atlas-card-icon').textContent = card.icon;
  button.querySelector('.atlas-card-level').textContent = `LV.${String(index + 1).padStart(2, '0')}`;
  button.querySelector('.atlas-card-title').textContent = card.title;
  button.querySelector('.atlas-card-summary').textContent = card.summary;
  button.addEventListener('click', () => {
    homeAudio.playPlanetMelody(index);
    openCard(index);
  });
  cardButtons.push(button);
  cardGrid.appendChild(button);
}

// 双语简历：按资料生成可访问的简历纸张。
function createResumeSheet(version) {
  const sheet = document.createElement('article');
  sheet.className = 'atlas-resume-sheet';
  sheet.lang = version.language === '繁體中文版' ? 'zh-Hant' : 'en';

  const heading = document.createElement('header');
  heading.className = 'atlas-resume-sheet-heading';
  const name = document.createElement('h3');
  name.textContent = version.name;
  const resumeLanguage = document.createElement('span');
  resumeLanguage.className = 'atlas-resume-language';
  resumeLanguage.textContent = version.language;
  const contact = document.createElement('p');
  contact.textContent = `${portfolioData.resume.location}  |  ${portfolioData.resume.phone}  |  ${portfolioData.email}`;
  heading.append(name, resumeLanguage, contact);
  sheet.appendChild(heading);

  const profile = document.createElement('section');
  profile.className = 'atlas-resume-profile';
  const profileTitle = document.createElement('h4');
  profileTitle.textContent = version.language === '繁體中文版' ? '專業概覽' : 'PROFESSIONAL PROFILE';
  const profileText = document.createElement('p');
  profileText.textContent = version.profile;
  profile.append(profileTitle, profileText);
  sheet.appendChild(profile);

  version.sections.forEach((sectionData) => {
    const section = document.createElement('section');
    section.className = 'atlas-resume-section';
    const sectionTitle = document.createElement('h4');
    sectionTitle.textContent = sectionData.title;
    section.appendChild(sectionTitle);

    sectionData.entries.forEach((entryData) => {
      const entry = document.createElement('div');
      entry.className = 'atlas-resume-entry';
      if (entryData.title || entryData.date) {
        const entryHeading = document.createElement('div');
        entryHeading.className = 'atlas-resume-entry-heading';
        if (entryData.title) {
          const entryTitle = document.createElement('strong');
          entryTitle.textContent = entryData.title;
          entryHeading.appendChild(entryTitle);
        }
        if (entryData.date) {
          const date = document.createElement('time');
          date.textContent = entryData.date;
          entryHeading.appendChild(date);
        }
        entry.appendChild(entryHeading);
      }
      if (entryData.detail) {
        const detail = document.createElement('p');
        detail.className = 'atlas-resume-detail';
        detail.textContent = entryData.detail;
        entry.appendChild(detail);
      }
      if (entryData.bullets) {
        const bullets = document.createElement('ul');
        entryData.bullets.forEach((bulletText) => {
          const bullet = document.createElement('li');
          bullet.textContent = bulletText;
          bullets.appendChild(bullet);
        });
        entry.appendChild(bullets);
      }
      if (entryData.link) {
        const projectLink = document.createElement('a');
        projectLink.href = entryData.link;
        projectLink.target = '_blank';
        projectLink.rel = 'noopener noreferrer';
        projectLink.textContent = version.language === '繁體中文版' ? '展覽鏈接 ↗' : 'Curatorial portfolio ↗';
        entry.appendChild(projectLink);
      }
      section.appendChild(entry);
    });
    sheet.appendChild(section);
  });

  return sheet;
}

function setupResumeDialog() {
  const resumeCards = document.getElementById('atlas-resume-cards');
  portfolioData.resume.versions.forEach((version) => {
    resumeCards.appendChild(createResumeSheet(version));
  });

  const closeResume = () => resumeDialog.close();
  resumeDialog.querySelector('.atlas-resume-close').addEventListener('click', closeResume);
  resumeDialog.querySelector('.atlas-resume-dismiss').addEventListener('click', closeResume);
  resumeDialog.addEventListener('click', (event) => {
    if (event.target !== resumeDialog) return;

    const bounds = resumeDialog.getBoundingClientRect();
    const clickedOutside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (clickedOutside) closeResume();
  });
  cardDialog.addEventListener('close', () => {
    markExplored(activeCardIndex);
    if (exploredCards.size !== cards.length || resumeHasBeenShown) return;

    resumeHasBeenShown = true;
    window.setTimeout(() => {
      if (!cardDialog.open && !resumeDialog.open) resumeDialog.showModal();
    }, 120);
  });
}

function setupCardDialog() {
  cardDialog.querySelector('.atlas-dialog-close').addEventListener('click', () => cardDialog.close());
  cardDialog.addEventListener('click', (event) => {
    if (event.target !== cardDialog) return;

    const bounds = cardDialog.getBoundingClientRect();
    const clickedOutside = event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (clickedOutside) cardDialog.close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && cardDialog.open) {
      event.preventDefault();
      cardDialog.close();
    }
  });
  cardDialog.querySelector('.atlas-dialog-return').addEventListener('click', () => {
    cardDialog.close();
    cardButtons[activeCardIndex].focus({ preventScroll: true });
    document.getElementById('map').scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  });
  cardDialog.querySelector('.atlas-dialog-next').addEventListener('click', () => {
    markExplored(activeCardIndex);
    openCard((activeCardIndex + 1) % cards.length);
  });

  document.querySelectorAll('[data-card-target]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const index = Number(link.dataset.cardTarget);
      document.getElementById('map').scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
      openCard(index);
    });
  });
}

// 页面初始化
const homeAudio = setupHomeAudio();
document.getElementById('atlas-year').textContent = new Date().getFullYear();
cards.forEach(createCard);
setupHomeImageTrail();
setupCardDialog();
setupResumeDialog();
