import { renderPage } from './pages.js';
import { translate, localize } from './translations.js';

const page = renderPage(location.pathname);
const site = document.querySelector('#site');
document.title = page.title;
document.body.classList.add(page.page);
site.innerHTML = page.html;

if (!CSS.supports('min-height', 'calc-size(max-content, (size + 100svh) / 2)')) {
  for (const intro of document.querySelectorAll('.home-intro, .studio-about')) {
    const measure = () => {
      const first = intro.firstElementChild.getBoundingClientRect();
      const last = intro.lastElementChild.getBoundingClientRect();
      intro.style.setProperty('--intro-content-height', `${last.bottom - first.top}px`);
    };
    const observer = new ResizeObserver(measure);
    for (const child of intro.children) observer.observe(child);
    measure();
  }
}

function preferredLanguage() {
  try { return localStorage.getItem('o9-language') === 'vi' ? 'vi' : 'en'; }
  catch { return 'en'; }
}

function setLanguage(language) {
  document.documentElement.lang = language;
  localize(document.body, language);
  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  document.title = page.title.split(' — ').map(part => translate(part, language)).join(' — ');
  document.dispatchEvent(new Event('languagechange'));
  try { localStorage.setItem('o9-language', language); } catch {}
}

const t = text => translate(text, document.documentElement.lang);
document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

const menu = document.querySelector('#site-menu');
const menuOpeners = [...document.querySelectorAll('.menu-toggle')];
const profile = document.querySelector('#profile-dialog');
const lightbox = document.querySelector('#image-dialog');
const lightboxStage = lightbox.querySelector('.lightbox-stage');
const lightboxImage = lightbox.querySelector('.lightbox-image');
const lightboxVideo = lightbox.querySelector('.lightbox-video');
const mobileLightbox = matchMedia('(max-width: 1023px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
lightboxVideo.muted = true;
let activeGallery;
let lightboxGesture;
let lightboxMotion;
let suppressLightboxClick = false;

function videoControlsAt(photo, event) {
  if (photo.tagName !== 'VIDEO' || photo.hidden) return false;
  const bounds = photo.getBoundingClientRect();
  return event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.bottom - 48 && event.clientY <= bounds.bottom;
}

function visibleLightboxMedia() {
  return lightboxVideo.hidden ? lightboxImage : lightboxVideo;
}

function easeLightboxMedia(media, offset, fade = false) {
  lightboxMotion?.cancel();
  if (reducedMotion.matches) return;
  lightboxMotion = media.animate(
    [{ translate: `${offset}px 0px`, opacity: fade ? .65 : 1 }, { translate: '0px 0px', opacity: 1 }],
    { duration: 280, easing: getComputedStyle(lightbox).getPropertyValue('--ease').trim() },
  );
}

lightbox.addEventListener('pointerdown', event => {
  if (!mobileLightbox.matches || !event.isPrimary || event.button !== 0) return;
  suppressLightboxClick = false;
  const media = visibleLightboxMedia();
  if (event.target.closest('button') || videoControlsAt(media, event)) return;
  lightboxGesture = { id: event.pointerId, x: event.clientX, y: event.clientY, media, horizontal: false, startOffset: 0 };
});
lightbox.addEventListener('pointermove', event => {
  if (!lightboxGesture || lightboxGesture.id !== event.pointerId) return;
  const gesture = lightboxGesture;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  if (!gesture.horizontal && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
    suppressLightboxClick = true;
    lightboxGesture = undefined;
    return;
  }
  if (!gesture.horizontal && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
    gesture.horizontal = true;
    gesture.startOffset = parseFloat(getComputedStyle(gesture.media).translate) || 0;
    lightboxMotion?.cancel();
    lightbox.setPointerCapture(event.pointerId);
  }
  if (gesture.horizontal) {
    event.preventDefault();
    if (!reducedMotion.matches) {
      const offset = gesture.startOffset + Math.max(-36, Math.min(36, dx * .25));
      gesture.media.style.translate = `${offset}px 0px`;
    }
  }
});
function finishLightboxSwipe(event, cancelled = false) {
  const gesture = lightboxGesture;
  if (!gesture || gesture.id !== event.pointerId) return;
  lightboxGesture = undefined;
  if (!gesture.horizontal) return;
  suppressLightboxClick = true;
  const offset = parseFloat(gesture.media.style.translate) || 0;
  gesture.media.style.removeProperty('translate');
  const dx = event.clientX - gesture.x;
  if (!cancelled && Math.abs(dx) > 40 && activeGallery?.canStep) {
    const direction = dx < 0 ? 1 : -1;
    activeGallery.step(direction);
    easeLightboxMedia(visibleLightboxMedia(), direction * 24, true);
  } else if (offset) easeLightboxMedia(gesture.media, offset);
}
lightbox.addEventListener('pointerup', event => finishLightboxSwipe(event));
lightbox.addEventListener('pointercancel', event => finishLightboxSwipe(event, true));
lightbox.addEventListener('lostpointercapture', event => {
  if (event.target === lightbox) finishLightboxSwipe(event, true);
});
lightbox.addEventListener('dragstart', event => { if (mobileLightbox.matches) event.preventDefault(); });
lightbox.addEventListener('click', event => {
  if (!mobileLightbox.matches) return;
  if (suppressLightboxClick && event.detail !== 0) {
    suppressLightboxClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
    return;
  }
  if (event.target === lightboxStage || !lightboxStage.contains(event.target)) {
    lightbox.close();
    event.stopImmediatePropagation();
  }
}, true);
lightbox.querySelectorAll('[data-lightbox-step]').forEach(button => {
  button.addEventListener('click', () => activeGallery?.step(Number(button.dataset.lightboxStep)));
});
lightbox.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  activeGallery?.step(event.key === 'ArrowLeft' ? -1 : 1);
});
lightbox.addEventListener('close', () => {
  lightboxMotion?.cancel();
  lightboxImage.style.removeProperty('translate');
  lightboxVideo.style.removeProperty('translate');
  lightboxGesture = undefined;
  suppressLightboxClick = false;
  lightboxVideo.pause();
  activeGallery?.resume();
  activeGallery = undefined;
});

menuOpeners.forEach(button => {
  button.addEventListener('click', () => {
    menu.showModal();
    menuOpeners.forEach(opener => opener.setAttribute('aria-expanded', 'true'));
    document.dispatchEvent(new Event('menuvisibility'));
  });
});
menu.addEventListener('close', () => {
  menuOpeners.forEach(opener => opener.setAttribute('aria-expanded', 'false'));
  document.dispatchEvent(new Event('menuvisibility'));
});
document.querySelectorAll('[data-profile]').forEach(button => {
  button.addEventListener('click', () => profile.showModal());
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});

const sticky = document.querySelector('.header-sticky');
const hero = document.querySelector('.hero');
const workFilterBar = document.querySelector('.work-filter-bar');
const mobileWorkFilter = matchMedia('(max-width: 1023px)');
function workFilterStart() {
  return workFilterBar.previousElementSibling.getBoundingClientRect().bottom + parseFloat(getComputedStyle(workFilterBar).marginTop);
}
let lastScroll = Math.max(0, scrollY);
let direction = 0;
let distance = 0;
let queued = false;
function updateHeader() {
  queued = false;
  const currentY = Math.max(0, scrollY);
  const delta = currentY - lastScroll;
  const nextDirection = Math.sign(delta);
  if (nextDirection && nextDirection !== direction) {
    direction = nextDirection;
    distance = 0;
  }
  distance += Math.abs(delta);
  const beyondHeader = hero ? hero.getBoundingClientRect().bottom <= 0 : currentY > sticky.offsetHeight;
  let visible = sticky.classList.contains('is-visible');
  if (!beyondHeader || (direction === 1 && distance >= 6)) visible = false;
  else if (direction === -1 && distance >= 8) visible = true;
  sticky.classList.toggle('is-visible', visible);
  sticky.inert = !visible;
  sticky.setAttribute('aria-hidden', String(!visible));
  if (workFilterBar) {
    const filterTop = visible ? sticky.offsetHeight : 0;
    workFilterBar.classList.toggle('is-compact', mobileWorkFilter.matches && workFilterStart() <= filterTop);
  }
  lastScroll = currentY;
}
function scheduleHeader() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(updateHeader);
  }
}
window.addEventListener('scroll', scheduleHeader, { passive: true });
window.addEventListener('resize', scheduleHeader);
if (workFilterBar) new ResizeObserver(scheduleHeader).observe(workFilterBar.previousElementSibling);

function toggleGroup(elements) {
  for (const element of elements) {
    element.addEventListener('toggle', () => {
      if (element.open) elements.forEach(peer => { if (peer !== element) peer.open = false; });
    });
  }
}

document.querySelectorAll('.accordion').forEach(group => toggleGroup(group.querySelectorAll('details')));

const studioAboutExpand = document.querySelector('.studio-about-expand');
if (studioAboutExpand) {
  const syncLabel = () => { studioAboutExpand.setAttribute('aria-label', t(studioAboutExpand.getAttribute('aria-expanded') === 'true' ? 'Collapse' : 'Expand')); };
  studioAboutExpand.addEventListener('click', () => {
    const expanded = studioAboutExpand.getAttribute('aria-expanded') !== 'true';
    studioAboutExpand.setAttribute('aria-expanded', String(expanded));
    syncLabel();
  });
  document.addEventListener('languagechange', syncLabel);
}

const founderExpand = document.querySelector('.founder-expand');
if (founderExpand) {
  const more = document.getElementById('founder-more');
  const syncLabel = () => { founderExpand.setAttribute('aria-label', t(founderExpand.getAttribute('aria-expanded') === 'true' ? 'Collapse' : 'Expand')); };
  founderExpand.addEventListener('click', () => {
    const expanded = founderExpand.getAttribute('aria-expanded') !== 'true';
    founderExpand.setAttribute('aria-expanded', String(expanded));
    more.setAttribute('aria-hidden', String(!expanded));
    more.inert = !expanded;
    more.classList.toggle('is-expanded', expanded);
    syncLabel();
  });
  document.addEventListener('languagechange', syncLabel);
}

for (const viewport of document.querySelectorAll('.related-projects')) {
  const track = viewport.querySelector('.related-track');
  const cards = [...track.children];
  const mobileRelated = matchMedia('(max-width: 1023px)');
  for (const position of ['before', 'after']) {
    const clones = cards.map(card => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a').forEach(a => { a.tabIndex = -1; });
      return clone;
    });
    if (position === 'before') track.prepend(...clones);
    else track.append(...clones);
  }
  let cycle = 0;
  const measure = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    cycle = (cards[0].getBoundingClientRect().width + gap) * cards.length;
    viewport.scrollTo({ left: mobileRelated.matches ? 0 : cycle, behavior: 'instant' });
  };
  new ResizeObserver(measure).observe(viewport);
  const autoSlide = new IntersectionObserver(([entry], observer) => {
    if (entry.intersectionRatio < .4) return;
    observer.disconnect();
    if (reducedMotion.matches) return;
    if (!cycle) measure();
    viewport.scrollTo({ left: viewport.scrollLeft + cycle / cards.length, behavior: 'smooth' });
  }, { threshold: .4 });
  autoSlide.observe(viewport);
  viewport.addEventListener('scroll', () => {
    if (!cycle || mobileRelated.matches) return;
    if (viewport.scrollLeft < cycle * .5) viewport.scrollLeft += cycle;
    else if (viewport.scrollLeft > cycle * 1.5) viewport.scrollLeft -= cycle;
  });
  let pointer = null, lastX = 0, dragged = false, startX = 0;
  viewport.addEventListener('pointerdown', event => {
    autoSlide.disconnect();
    dragged = false;
    // Let the browser handle touch momentum and CSS snapping on mobile.
    if (mobileRelated.matches && event.pointerType === 'touch') return;
    if (event.button !== 0) return;
    viewport.scrollTo({ left: viewport.scrollLeft, behavior: 'instant' });
    pointer = event.pointerId;
    startX = lastX = event.clientX;
    dragged = false;
  });
  viewport.addEventListener('wheel', event => {
    if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) autoSlide.disconnect();
  }, { passive: true });
  viewport.addEventListener('pointermove', event => {
    if (pointer !== event.pointerId) return;
    if (!dragged && Math.abs(event.clientX - startX) > 6) {
      dragged = true;
      viewport.setPointerCapture(pointer);
      viewport.classList.add('is-dragging');
    }
    if (dragged) { event.preventDefault(); viewport.scrollLeft -= event.clientX - lastX; }
    lastX = event.clientX;
  });
  const snap = () => {
    if (!cycle) return;
    const step = cycle / cards.length;
    viewport.scrollTo({
      left: Math.round(viewport.scrollLeft / step) * step,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  };
  const finish = () => {
    const shouldSnap = pointer !== null && dragged;
    pointer = null;
    viewport.classList.remove('is-dragging');
    if (shouldSnap) snap();
  };
  viewport.addEventListener('pointerup', finish);
  viewport.addEventListener('pointercancel', finish);
  viewport.addEventListener('lostpointercapture', event => {
    if (event.target === viewport) finish();
  });
  viewport.addEventListener('click', event => {
    if (dragged) { event.preventDefault(); event.stopPropagation(); dragged = false; }
  }, true);
  viewport.addEventListener('dragstart', event => event.preventDefault());
  viewport.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const step = cycle / cards.length;
    viewport.scrollLeft = (Math.round(viewport.scrollLeft / step) + (event.key === 'ArrowRight' ? 1 : -1)) * step;
  });
  viewport.addEventListener('focusin', event => {
    autoSlide.disconnect();
    if (pointer !== null || !event.target.matches(':focus-visible')) return;
    const card = event.target.closest('.project-card');
    if (!card) return;
    const cardBounds = card.getBoundingClientRect();
    const bounds = viewport.getBoundingClientRect();
    if (cardBounds.left < bounds.left - 1 || cardBounds.right > bounds.right + 1) {
      viewport.scrollLeft += cardBounds.left - bounds.left;
    }
  });
}

const projectPreviews = [...document.querySelectorAll('[data-project-preview]')];
const syncPreview = video => {
  const engaged = video.dataset.previewMode !== 'hover' || video.parentElement.matches(':hover,:focus-within');
  if (video.dataset.inView === 'true' && !document.hidden && engaged) video.play().catch(() => {});
  else video.pause();
};
const previewObserver = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    target.dataset.inView = String(isIntersecting);
    syncPreview(target);
  });
}, { threshold: 0.01 });
projectPreviews.forEach(video => {
  video.muted = true;
  previewObserver.observe(video);
  if (video.dataset.previewMode === 'hover') {
    ['pointerenter', 'pointerleave', 'focusin'].forEach(event => video.parentElement.addEventListener(event, () => syncPreview(video)));
    video.parentElement.addEventListener('focusout', () => requestAnimationFrame(() => syncPreview(video)));
  }
});
document.addEventListener('visibilitychange', () => projectPreviews.forEach(syncPreview));

const filters = [...document.querySelectorAll('[data-filter]')];
const workGrid = document.querySelector('.work-project-grid');
function applyFilter(category, updateUrl = false) {
  const selected = filters.some(button => button.dataset.filter === category) ? category : 'all';
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
  let slot = 0;
  let bottom = 0;
  workGrid.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = selected !== 'all' && card.dataset.category !== selected;
    card.classList.remove(...[...card.classList].filter(name => /^tile-\d+$/.test(name)));
    if (card.hidden) return;
    card.classList.add(`tile-${++slot}`);
    const style = getComputedStyle(card);
    bottom = Math.max(bottom, Number(style.getPropertyValue('--y')) + Number(style.getPropertyValue('--h')));
  });
  workGrid.style.setProperty('--work-grid-ratio', `1400 / ${bottom + 37}`);
  const mobileCards = [...workGrid.querySelectorAll('[data-category]:not([hidden])')]
    .sort((a, b) => Number(a.dataset.mobileOrder) - Number(b.dataset.mobileOrder));
  mobileCards.forEach((card, index) => {
    card.dataset.mobileSlot = String(index + 1);
    card.style.setProperty('--mobile-slot', index + 1);
  });
  if (updateUrl) {
    const url = new URL(location.href);
    if (selected === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', selected);
    history.replaceState(null, '', url);
  }
}
if (workGrid) {
  applyFilter(new URL(location.href).searchParams.get('category'));
  filters.forEach(button => button.addEventListener('click', () => {
    const returnToResults = workFilterBar.classList.contains('is-compact') && button.getAttribute('aria-pressed') !== 'true';
    applyFilter(button.dataset.filter, true);
    if (returnToResults) {
      // Scrolling back reveals the shared sticky header, so reserve its height.
      window.scrollTo({ top: scrollY + workFilterStart() - sticky.offsetHeight, behavior: 'instant' });
    }
  }));
}

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('dissolve-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.project-tile').forEach(card => reveal.observe(card));
}

for (const carousel of document.querySelectorAll('[data-carousel]')) {
  const photos = [...carousel.querySelectorAll('.carousel-photo')];
  const dots = [...carousel.querySelectorAll('[data-slide]')];
  const pause = carousel.querySelector('[data-pause]');
  const count = carousel.closest('[data-detail]')?.querySelector('[data-photo-count]');
  const isDetail = carousel.classList.contains('carousel-detail');
  let current = 0;
  let paused = reducedMotion.matches;
  let inView = true;
  let progress;
  let transition;
  let photoMotion = [];
  if (photos.length < 2 && !carousel.querySelector('[data-enlarge]')) continue;
  photos.filter(photo => photo.tagName === 'VIDEO').forEach(video => {
    video.muted = true;
    if (pause) {
      video.controls = false;
      video.addEventListener('loadedmetadata', () => { if (photos[current] === video) syncPlayback(); });
      video.addEventListener('ended', () => { if (photos[current] === video && !paused) selectSlide(current + 1); });
      video.addEventListener('timeupdate', () => {
        if (photos[current] === video && progress) progress.currentTime = video.currentTime * 1000;
      });
    }
  });

  function positionImageControls() {
    const photo = photos[current];
    const naturalWidth = photo.videoWidth || photo.naturalWidth;
    const naturalHeight = photo.videoHeight || photo.naturalHeight;
    if (!naturalWidth || !naturalHeight) return;
    const width = carousel.clientWidth;
    const height = carousel.clientHeight;
    const ratio = photo.tagName === 'VIDEO' ? 3 / 2 : naturalWidth < naturalHeight ? 4 / 5 : naturalWidth / naturalHeight;
    const mediaWidth = Math.min(width, height * ratio);
    const mediaHeight = mediaWidth / ratio;
    photo.style.width = `${mediaWidth}px`;
    photo.style.height = `${mediaHeight}px`;
    carousel.style.setProperty('--media-width', `${mediaWidth}px`);
    carousel.style.setProperty('--media-height', `${mediaHeight}px`);
    carousel.style.setProperty('--photo-inset-x', `${(width - mediaWidth) / 2}px`);
  }

  function stopPhotoMotion() {
    photoMotion.forEach(animation => animation.cancel());
    photoMotion = [];
  }

  function easePhoto(photo, from, to) {
    if (reducedMotion.matches) return;
    photoMotion.push(photo.animate(
      [{ translate: `${from}px 0px` }, { translate: `${to}px 0px` }],
      { duration: 280, easing: getComputedStyle(carousel).getPropertyValue('--ease').trim() },
    ));
  }

  if (isDetail) {
    photos.filter(photo => photo.tagName === 'VIDEO').forEach(video => { video.muted = true; });
    photos.forEach(photo => photo.addEventListener(photo.tagName === 'VIDEO' ? 'loadedmetadata' : 'load', positionImageControls));
    new ResizeObserver(positionImageControls).observe(carousel);
    positionImageControls();
    if (photos[current].tagName === 'VIDEO') photos[current].play().catch(() => {});
  }

  function syncLightbox() {
    lightboxMotion?.cancel();
    const media = photos[current];
    const video = media.tagName === 'VIDEO';
    lightboxVideo.pause();
    lightboxImage.hidden = video;
    lightboxVideo.hidden = !video;
    if (video) {
      media.pause();
      if (lightboxVideo.src !== media.src) lightboxVideo.src = media.src;
      lightboxVideo.setAttribute('aria-label', media.getAttribute('aria-label'));
      lightboxVideo.play().catch(() => {});
    } else {
      lightboxImage.src = media.currentSrc || media.src;
      lightboxImage.alt = media.alt;
    }
    lightbox.querySelector('[data-lightbox-count]').textContent = `${String(current + 1).padStart(2, '0')} of ${String(photos.length).padStart(2, '0')}`;
  }

  function showPhoto(index) {
    const next = (index + photos.length) % photos.length;
    if (next === current) return;
    clearTimeout(transition);
    const outgoing = photos[current];
    const incoming = photos[next];
    const direction = Math.sign(index - current);
    const shift = isDetail ? Math.min(24, carousel.clientWidth * .06) * direction : 0;
    const outgoingOffset = isDetail ? parseFloat(getComputedStyle(outgoing).translate) || 0 : 0;
    const incomingStyle = isDetail ? getComputedStyle(incoming) : null;
    const incomingOffset = incomingStyle && Number(incomingStyle.opacity) > 0
      ? parseFloat(incomingStyle.translate) || 0 : shift;
    if (isDetail) {
      stopPhotoMotion();
      outgoing.style.removeProperty('translate');
    }
    if (outgoing.tagName === 'VIDEO') { outgoing.pause(); outgoing.tabIndex = -1; }
    photos.forEach(photo => photo.classList.remove('is-previous'));
    if (!isDetail) outgoing.classList.add('is-previous');
    outgoing.classList.remove('is-active');
    outgoing.setAttribute('aria-hidden', 'true');
    current = next;
    photos[current].classList.add('is-active');
    photos[current].removeAttribute('aria-hidden');
    if (photos[current].tagName === 'VIDEO') {
      photos[current].removeAttribute('tabindex');
      if (pause) photos[current].currentTime = 0;
      else if (activeGallery?.carousel !== carousel) photos[current].play().catch(() => {});
    }
    if (isDetail) {
      positionImageControls();
      if (activeGallery?.carousel !== carousel) {
        easePhoto(outgoing, outgoingOffset, outgoingOffset - shift);
        easePhoto(incoming, incomingOffset, 0);
      }
    }
    if (activeGallery?.carousel === carousel) syncLightbox();
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
    if (count) {
      const format = n => String(n).padStart(2, '0');
      count.textContent = `${format(current + 1)} of ${format(photos.length)}`;
      const detail = count.closest('.detail-count');
      detail?.style.setProperty('--progress', `${(current + 1) / photos.length * 100}%`);
    }
    if (!isDetail) transition = setTimeout(() => outgoing.classList.remove('is-previous'), 950);
  }

  function syncPlayback() {
    if (!pause) return;
    const allowed = inView && !document.hidden && !menu.open && !paused;
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', t(paused ? 'Play slideshow' : 'Pause slideshow'));
    pause.textContent = paused ? '▶' : 'Ⅱ';
    const video = photos[current].tagName === 'VIDEO' ? photos[current] : null;
    if (video) {
      if (allowed) video.play().catch(() => {});
      else video.pause();
      if (!Number.isFinite(video.duration)) return;
    }
    if (allowed && !progress) {
      progress = (dots[current]?.firstElementChild || carousel).animate(
        dots[current] ? [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }] : [],
        { duration: video ? video.duration * 1000 : 5000, fill: 'forwards' },
      );
      if (!video) progress.onfinish = () => selectSlide(current + 1);
    }
    if (allowed) progress?.play();
    else progress?.pause();
  }

  function selectSlide(index) {
    progress?.cancel();
    progress = undefined;
    showPhoto(index);
    syncPlayback();
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => selectSlide(i)));
  carousel.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => selectSlide(current + Number(button.dataset.step)));
  });
  carousel.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    selectSlide(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  if (isDetail || carousel.classList.contains('carousel-service')) {
    let gesture;
    let suppressClick = false;
    const settleGesture = () => {
      const photo = photos[current];
      const offset = parseFloat(photo.style.translate) || 0;
      photo.style.removeProperty('translate');
      if (offset) easePhoto(photo, offset, 0);
    };
    carousel.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'touch') return;
      suppressClick = false;
      if (videoControlsAt(photos[current], event)) return;
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, horizontal: false, startOffset: 0 };
    });
    carousel.addEventListener('pointermove', event => {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (!gesture.horizontal && Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) { gesture = undefined; return; }
      if (!gesture.horizontal && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
        gesture.horizontal = true;
        carousel.setPointerCapture(event.pointerId);
        if (isDetail) {
          gesture.startOffset = parseFloat(getComputedStyle(photos[current]).translate) || 0;
          stopPhotoMotion();
        }
      }
      if (gesture.horizontal) {
        event.preventDefault();
        if (isDetail && !reducedMotion.matches) {
          const offset = gesture.startOffset + Math.max(-36, Math.min(36, dx * .25));
          photos[current].style.translate = `${offset}px 0px`;
        }
      }
    });
    carousel.addEventListener('pointerup', event => {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      if (gesture.horizontal) {
        suppressClick = true;
        if (Math.abs(dx) > 40 && photos.length > 1) selectSlide(current + (dx < 0 ? 1 : -1));
        else if (isDetail) settleGesture();
      }
      gesture = undefined;
    });
    carousel.addEventListener('pointercancel', () => {
      if (isDetail && gesture?.horizontal) settleGesture();
      gesture = undefined;
    });
    carousel.addEventListener('click', event => {
      if (suppressClick) { event.preventDefault(); event.stopImmediatePropagation(); suppressClick = false; }
    }, true);
  }
  carousel.querySelector('[data-enlarge]')?.addEventListener('click', () => {
    activeGallery = { carousel, canStep: photos.length > 1, step: delta => selectSlide(current + delta), resume: () => {
      if (photos[current].tagName === 'VIDEO') photos[current].play().catch(() => {});
    } };
    syncLightbox();
    lightbox.querySelectorAll('[data-lightbox-step]').forEach(button => { button.hidden = photos.length < 2; });
    lightbox.showModal();
    if (mobileLightbox.matches) lightbox.focus({ preventScroll: true });
  });
  if (pause) {
    pause.addEventListener('click', () => {
      paused = !paused;
      syncPlayback();
    });
    document.addEventListener('visibilitychange', syncPlayback);
    document.addEventListener('menuvisibility', syncPlayback);
    document.addEventListener('languagechange', syncPlayback);
    reducedMotion.addEventListener('change', event => {
      if (event.matches) paused = true;
      syncPlayback();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        syncPlayback();
      }, { threshold: 0.1 }).observe(carousel);
    }
    syncPlayback();
  }
}

const tabs = [...document.querySelectorAll('.contact-tabs [role=tab]')];
function activateTab(index) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = i !== index;
  });
  document.querySelectorAll('[data-enquiry-select][open]').forEach(field => { field.open = false; });
}
if (tabs.length) {
  activateTab(Number(new URL(location.href).searchParams.get('tab') === 'join'));
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activateTab(i));
    tab.addEventListener('keydown', event => {
      const destinations = { ArrowLeft: 1 - i, ArrowRight: 1 - i, Home: 0, End: tabs.length - 1 };
      const next = destinations[event.key];
      if (next === undefined) return;
      event.preventDefault();
      activateTab(next);
      tabs[next].focus();
    });
  });
}

function saveSubmission(submission) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('o9-studio-local', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('submissions', { autoIncrement: true });
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const database = open.result;
      const transaction = database.transaction('submissions', 'readwrite');
      transaction.oncomplete = () => { database.close(); resolve(); };
      transaction.onabort = () => { database.close(); reject(transaction.error); };
      transaction.objectStore('submissions').add(submission);
    };
  });
}

for (const form of document.querySelectorAll('[data-contact-form]')) {
  const selects = [...form.querySelectorAll('[data-enquiry-select]')];
  toggleGroup(selects);
  for (const select of selects) {
    const summary = select.querySelector('summary');
    const output = select.querySelector('.select-value');
    const syncValue = () => { output.textContent = t(select.querySelector('input:checked')?.value || ''); };
    select.addEventListener('change', () => {
      syncValue();
      select.open = false;
      summary.focus({ preventScroll: true });
    });
    select.addEventListener('keydown', event => {
      if (event.key === 'Escape' && select.open) {
        select.open = false;
        summary.focus({ preventScroll: true });
      }
    });
    document.addEventListener('languagechange', syncValue);
  }
  document.addEventListener('click', event => {
    selects.forEach(select => { if (!select.contains(event.target)) select.open = false; });
  });

  const zone = form.querySelector('[data-dropzone]');
  const picker = zone.querySelector('input');
  const fileList = form.querySelector('.file-list');
  const error = form.querySelector('.form-error');
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('[type=submit]');
  let files = [];
  let errorMessage = '';
  let statusMessage = '';

  function renderFiles() {
    fileList.replaceChildren();
    files.forEach((file, index) => {
      const row = document.createElement('li');
      const name = document.createElement('span');
      name.textContent = file.name;
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = t('Remove');
      remove.setAttribute('aria-label', `${t('Remove')} ${file.name}`);
      remove.addEventListener('click', () => {
        files = files.filter((_, i) => i !== index);
        errorMessage = '';
        renderFiles();
      });
      row.append(name, remove);
      fileList.append(row);
    });
    error.textContent = t(errorMessage);
    error.hidden = !errorMessage;
    status.textContent = t(statusMessage);
  }

  function addFiles(incoming) {
    const combined = [...files];
    for (const file of incoming) {
      if (!combined.some(item => item.name === file.name && item.size === file.size && item.lastModified === file.lastModified)) {
        combined.push(file);
      }
    }
    if (combined.length > 5 || combined.reduce((size, file) => size + file.size, 0) > 25_000_000) {
      errorMessage = 'Attach up to 5 files, 25 MB in total.';
    } else {
      files = combined;
      errorMessage = '';
    }
    renderFiles();
  }

  picker.addEventListener('change', () => {
    addFiles(picker.files);
    picker.value = '';
  });
  zone.addEventListener('dragover', event => {
    event.preventDefault();
    zone.classList.add('is-dragging');
  });
  zone.addEventListener('dragleave', event => {
    if (!zone.contains(event.relatedTarget)) zone.classList.remove('is-dragging');
  });
  zone.addEventListener('drop', event => {
    event.preventDefault();
    zone.classList.remove('is-dragging');
    addFiles(event.dataTransfer.files);
  });
  document.addEventListener('languagechange', renderFiles);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || errorMessage) return;
    submit.disabled = true;
    statusMessage = '';
    renderFiles();
    try {
      const fields = Object.fromEntries(new FormData(form));
      await saveSubmission({ kind: form.dataset.contactForm, fields, files, createdAt: new Date().toISOString() });
      form.reset();
      files = [];
      selects.forEach(select => { select.querySelector('.select-value').textContent = ''; });
      statusMessage = 'Saved on this device. No email was sent.';
    } catch {
      statusMessage = 'Could not save on this device. Please try again.';
    } finally {
      submit.disabled = false;
      renderFiles();
    }
  });
}
setLanguage(preferredLanguage());

if (location.hash) {
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }));
}
