const weddingDate = new Date('2027-02-14T16:30:00+05:30');

function updateCountdown() {
  const remaining = Math.max(0, weddingDate - new Date());
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining / 3600000) % 24),
    minutes: Math.floor((remaining / 60000) % 60),
    seconds: Math.floor((remaining / 1000) % 60)
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, '0');
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

const soundButton = document.getElementById('soundButton');
const soundLabel = document.getElementById('soundLabel');
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioContext;
let musicOutput;
let musicTimer;
let isPlaying = false;
let musicPausedByGuest = false;

const progression = [
  [261.63, 329.63, 392],
  [220, 261.63, 329.63],
  [174.61, 220, 293.66],
  [196, 246.94, 329.63]
];
let chordIndex = 0;

function playTone(frequency, start, duration, gainValue = .018) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(gainValue, start + .8);
  gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
  oscillator.connect(gain).connect(musicOutput);
  oscillator.start(start);
  oscillator.stop(start + duration + .1);
  oscillator.onended = () => gain.disconnect();
}

function scheduleChord() {
  if (!isPlaying) return;
  const now = audioContext.currentTime;
  const chord = progression[chordIndex % progression.length];
  chord.forEach((frequency, index) => playTone(frequency, now + index * .18, 5.6, .014));
  playTone(chord[1] * 2, now + 1.1, 2.4, .012);
  playTone(chord[2] * 2, now + 2.45, 2.8, .009);
  playTone(chord[0] / 2, now, 6, .01);
  chordIndex += 1;
}

function renderMusic() {
  soundButton.classList.toggle('playing', isPlaying);
  soundLabel.textContent = isPlaying ? 'Pause music' : 'Play music';
  soundButton.title = soundLabel.textContent;
}

async function startMusic(onOpen = false) {
  try {
    audioContext ??= new AudioContext();
    await audioContext.resume();
    if (isPlaying || musicPausedByGuest) return;
    musicOutput = audioContext.createGain();
    musicOutput.connect(audioContext.destination);
    isPlaying = true;
    scheduleChord();
    musicTimer = setInterval(scheduleChord, 5600);
    renderMusic();
  } catch {
    if (!onOpen) {
      soundLabel.textContent = 'Try music again';
      soundButton.title = soundLabel.textContent;
    }
  }
}

function toggleMusic() {
  if (isPlaying) {
    musicPausedByGuest = true;
    clearInterval(musicTimer);
    musicOutput.disconnect();
    isPlaying = false;
    renderMusic();
    return;
  }
  musicPausedByGuest = false;
  void startMusic();
}

if (AudioContext) {
  soundButton.hidden = false;
  soundButton.addEventListener('click', toggleMusic);
}

const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const tourButton = document.getElementById('tourButton');
const tourLabel = document.getElementById('tourLabel');
const progressBar = document.querySelector('.reading-progress');
let tourState = 'idle';
let tourTimer = 0;
let tourFrame = 0;
let lastFrame = 0;
let tourPosition = 0;

function maxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - innerHeight);
}

function updateProgress() {
  const distance = maxScroll();
  const fraction = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
  progressBar.style.transform = `scaleX(${fraction})`;
}

function renderTour(state, label) {
  tourState = state;
  tourLabel.textContent = label;
  tourButton.title = label;
  tourButton.dataset.state = state;
  document.documentElement.classList.toggle('tour-running', state === 'running');
}

function stopTour(finished = false) {
  if (tourState !== 'running' && tourState !== 'scheduled') return;
  clearTimeout(tourTimer);
  cancelAnimationFrame(tourFrame);
  lastFrame = 0;
  const state = finished ? 'finished' : 'paused';
  renderTour(state, finished ? 'Replay auto-scroll' : 'Resume auto-scroll');
}

function scrollTour(time) {
  if (document.hidden) {
    lastFrame = 0;
  } else if (lastFrame) {
    const elapsed = Math.min(time - lastFrame, 50);
    const distance = maxScroll();
    const speed = innerWidth < 620 ? 55 : 68;
    tourPosition = Math.min(distance, tourPosition + elapsed * speed / 1000);
    window.scrollTo(0, tourPosition);
    if (tourPosition >= distance) {
      stopTour(true);
      return;
    }
  }
  if (!document.hidden) lastFrame = time;
  tourFrame = requestAnimationFrame(scrollTour);
}

function startTour() {
  clearTimeout(tourTimer);
  lastFrame = 0;
  tourPosition = scrollY;
  renderTour('running', 'Pause auto-scroll');
  tourFrame = requestAnimationFrame(scrollTour);
}

function scheduleTour(delay) {
  renderTour('scheduled', 'Pause auto-scroll');
  tourTimer = setTimeout(startTour, delay);
}

tourButton.closest('.tour-controls').hidden = false;
tourButton.addEventListener('click', () => {
  if (tourState === 'scheduled' || tourState === 'running') {
    stopTour();
  } else if (tourState === 'finished' || scrollY >= maxScroll() - 1) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    scheduleTour(750);
  } else {
    startTour();
  }
});

const compactHeader = matchMedia('(max-width: 720px)');
const menuButton = document.getElementById('menuButton');
const sectionNavigation = document.getElementById('siteNavigation');
const siteHeader = menuButton.closest('.site-header');

function setSectionMenu(expand = false) {
  const isCompact = compactHeader.matches;
  const isExpanded = isCompact && expand;
  siteHeader.classList.toggle('has-mobile-menu', isCompact);
  menuButton.hidden = !isCompact;
  menuButton.setAttribute('aria-expanded', String(isExpanded));
  sectionNavigation.hidden = isCompact && !isExpanded;
}

function sectionMenuIsOpen() {
  return menuButton.getAttribute('aria-expanded') === 'true';
}

setSectionMenu();
compactHeader.addEventListener('change', () => setSectionMenu());
menuButton.addEventListener('click', () => setSectionMenu(!sectionMenuIsOpen()));
sectionNavigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setSectionMenu();
});
addEventListener('pointerdown', (event) => {
  if (sectionMenuIsOpen() && !menuButton.contains(event.target) && !sectionNavigation.contains(event.target)) {
    setSectionMenu();
  }
}, { passive: true });
addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !sectionMenuIsOpen()) return;
  setSectionMenu();
  menuButton.focus();
});

function takeOverScroll(event) {
  if (!tourButton.contains(event.target) && !soundButton.contains(event.target)) stopTour();
}

addEventListener('wheel', () => stopTour(), { passive: true });
addEventListener('pointerdown', takeOverScroll, { passive: true });
addEventListener('focusin', takeOverScroll);
addEventListener('keydown', (event) => {
  const scrollKeys = ['Tab', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];
  if (scrollKeys.includes(event.key)) takeOverScroll(event);
});
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress);
motionPreference.addEventListener('change', (event) => {
  if (event.matches) stopTour();
});
updateProgress();

function scheduleOpeningTour() {
  if (!motionPreference.matches && !location.hash && scrollY < 1) scheduleTour(4400);
}

const invitationIntro = document.getElementById('invitationIntro');

if (!location.hash && scrollY < 1 && typeof invitationIntro.showModal === 'function') {
  invitationIntro.addEventListener('click', () => {
    if (invitationIntro.classList.contains('is-opening')) return;
    if (AudioContext) void startMusic();
    if (motionPreference.matches) {
      invitationIntro.close();
      return;
    }
    invitationIntro.classList.add('is-opening');
    setTimeout(() => invitationIntro.close(), 260);
  });
  invitationIntro.addEventListener('close', () => {
    document.body.classList.remove('invitation-intro-open');
    document.getElementById('hero-title').focus({ preventScroll: true });
    scheduleOpeningTour();
  });
  document.body.classList.add('invitation-intro-open');
  invitationIntro.showModal();
} else {
  if (AudioContext) void startMusic(true);
  scheduleOpeningTour();
}

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('main h2, .calendar-card, .timeline li, .reply-card')
    .forEach((element) => reveal.observe(element));
}

if ('IntersectionObserver' in window) {
  const swayObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle('is-swaying', entry.intersectionRatio >= 0.25);
    }
  }, { threshold: 0.25 });
  document.querySelectorAll('.botanical-sway').forEach((sprig) => swayObserver.observe(sprig));
}

const coverGallery = document.querySelector('.cover-gallery');
const galleryStage = coverGallery.querySelector('.gallery-stage');
const galleryPhotos = [...galleryStage.querySelectorAll('.gallery-photo')];
const galleryStatus = coverGallery.querySelector('.gallery-status');
const dotList = coverGallery.querySelector('.gallery-dots');
const photoDialog = document.getElementById('photoDialog');
const activePhoto = document.getElementById('activePhoto');
const photoCaption = document.getElementById('photoCaption');
const photoPosition = document.getElementById('photoPosition');
let photoIndex = 0;
let swipeStart;
let suppressPhotoClick = false;

const galleryDots = galleryPhotos.map((photo, index) => {
  const dot = document.createElement('button');
  dot.className = 'gallery-dot';
  dot.type = 'button';
  dot.setAttribute('aria-label', `Show photo ${index + 1}: ${photo.dataset.caption}`);
  dot.addEventListener('click', () => selectPhoto(index));
  dotList.append(dot);
  return dot;
});

function updatePhotoDialog() {
  const photo = galleryPhotos[photoIndex];
  const image = photo.querySelector('img');
  activePhoto.src = image.currentSrc || image.src;
  activePhoto.alt = image.alt;
  photoCaption.textContent = photo.dataset.caption;
  photoPosition.textContent = `${photoIndex + 1} of ${galleryPhotos.length}`;
}

function renderGallery() {
  const count = galleryPhotos.length;
  const midpoint = Math.floor(count / 2);
  const focusWasOnPhoto = galleryPhotos.includes(document.activeElement);
  galleryPhotos.forEach((photo, index) => {
    const previousOffset = Number(photo.dataset.offset);
    const offset = (index - photoIndex + count + midpoint) % count - midpoint;
    const isActive = offset === 0;
    const image = photo.querySelector('img');
    photo.classList.toggle('is-wrapping', Math.abs(previousOffset - offset) > midpoint);
    photo.dataset.offset = String(offset);
    photo.tabIndex = isActive ? 0 : -1;
    if (isActive) {
      photo.setAttribute('aria-haspopup', 'dialog');
      photo.setAttribute('aria-label', `Open full-size photo: ${image.alt}`);
    } else {
      photo.removeAttribute('aria-haspopup');
      photo.setAttribute('aria-label', `Show photo: ${photo.dataset.caption}`);
    }
    galleryDots[index].setAttribute('aria-current', isActive ? 'true' : 'false');
  });
  const currentPhoto = galleryPhotos[photoIndex];
  galleryStatus.textContent = `${currentPhoto.dataset.caption} · ${photoIndex + 1} of ${count}`;
  if (focusWasOnPhoto) currentPhoto.focus({ preventScroll: true });
}

function selectPhoto(index) {
  stopTour();
  const count = galleryPhotos.length;
  photoIndex = (index + count) % count;
  renderGallery();
  if (photoDialog.open) updatePhotoDialog();
}

galleryPhotos.forEach((photo, index) => {
  photo.addEventListener('click', () => {
    stopTour();
    if (index !== photoIndex) {
      selectPhoto(index);
      return;
    }
    updatePhotoDialog();
    photoDialog.showModal();
    document.body.classList.add('modal-open');
  });
});

coverGallery.querySelector('.gallery-step-prev').addEventListener('click', () => selectPhoto(photoIndex - 1));
coverGallery.querySelector('.gallery-step-next').addEventListener('click', () => selectPhoto(photoIndex + 1));

function handleGalleryArrows(event) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  selectPhoto(photoIndex + (event.key === 'ArrowRight' ? 1 : -1));
}

coverGallery.addEventListener('keydown', handleGalleryArrows);
galleryStage.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  suppressPhotoClick = false;
  if (event.target.closest('.gallery-step')) return;
  swipeStart = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
});

addEventListener('pointerup', (event) => {
  if (swipeStart?.pointerId !== event.pointerId) return;
  const distanceX = event.clientX - swipeStart.x;
  const distanceY = event.clientY - swipeStart.y;
  swipeStart = undefined;
  if (Math.abs(distanceX) < 45 || Math.abs(distanceX) <= Math.abs(distanceY)) return;
  suppressPhotoClick = true;
  selectPhoto(photoIndex + (distanceX < 0 ? 1 : -1));
});

addEventListener('pointercancel', (event) => {
  if (swipeStart?.pointerId === event.pointerId) swipeStart = undefined;
});

galleryStage.addEventListener('click', (event) => {
  if (!suppressPhotoClick || !event.detail) return;
  suppressPhotoClick = false;
  event.stopPropagation();
}, { capture: true });

renderGallery();
coverGallery.hidden = false;

document.getElementById('closePhoto').addEventListener('click', () => photoDialog.close());
document.getElementById('previousPhoto').addEventListener('click', () => selectPhoto(photoIndex - 1));
document.getElementById('nextPhoto').addEventListener('click', () => selectPhoto(photoIndex + 1));
photoDialog.addEventListener('keydown', handleGalleryArrows);
photoDialog.addEventListener('click', (event) => {
  if (event.target === photoDialog) photoDialog.close();
});
photoDialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  galleryPhotos[photoIndex].focus({ preventScroll: true });
});

document.getElementById('calendarButton').addEventListener('click', () => {
  const coupleNames = document.getElementById('hero-title').textContent;
  const content = [
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Nisalki and Ravindu//Wedding//EN','BEGIN:VEVENT',
    'UID:wedding-20270214@example.com','DTSTAMP:20261208T000000Z',
    'DTSTART:20270214T103000Z','DTEND:20270214T173000Z',
    `SUMMARY:${coupleNames} - Wedding`,
    'LOCATION:Willowmere Garden Estate\\, Lake Road\\, Bentota\\, Sri Lanka',
    'DESCRIPTION:Garden ceremony followed by dinner and dancing. Garden formal attire.',
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');
  const link = document.createElement('a');
  const downloadUrl = URL.createObjectURL(new Blob([content + '\r\n'], { type: 'text/calendar;charset=utf-8' }));
  link.href = downloadUrl;
  link.download = 'nisalki-and-ravindu-wedding.ics';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
});

const dialog = document.getElementById('rsvpDialog');
const form = document.getElementById('rsvpForm');
const success = document.getElementById('rsvpSuccess');
const guestName = document.getElementById('guestName');
const rsvpError = document.getElementById('rsvpError');

function openRsvp() {
  stopTour();
  form.hidden = false;
  success.hidden = true;
  rsvpError.hidden = true;
  dialog.showModal();
  document.body.classList.add('modal-open');
}
function closeRsvp() {
  dialog.close();
  document.body.classList.remove('modal-open');
}
document.querySelectorAll('[data-open-rsvp]').forEach((button) => button.addEventListener('click', openRsvp));
document.getElementById('closeDialog').addEventListener('click', closeRsvp);
document.getElementById('doneButton').addEventListener('click', closeRsvp);
dialog.addEventListener('click', (event) => { if (event.target === dialog) closeRsvp(); });
dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const nameInput = form.elements.namedItem('name');
  data.name = data.name.trim();
  if (!data.name) {
    nameInput.value = '';
    nameInput.reportValidity();
    return;
  }
  try {
    localStorage.setItem('wedding-rsvp-demo', JSON.stringify({ ...data, savedAt: new Date().toISOString() }));
  } catch {
    rsvpError.hidden = false;
    return;
  }
  guestName.textContent = data.name.split(/\s+/)[0];
  form.hidden = true;
  success.hidden = false;
  document.getElementById('doneButton').focus();
});
