/* ==========================================================================
   JR RESIDENCY — INTERACTIVE ENGINE & WHATSAPP BOOKING FLOW
   ========================================================================== */

/**
 * EASY CONFIGURATION
 * Update whatsappNumber with the hotel's real WhatsApp number (country code + number, NO +, spaces, or dashes).
 * Example for India: "919876543210"
 */
const HOTEL_CONFIG = {
  hotelName: 'JR Residency',
  tagline: 'Stay With Luxury',
  whatsappNumber: '919990253192',
  phoneDisplay: '+91 99902 53192',
  email: 'reservations@jrresidency.com',
  address: 'JR Residency, Prime Luxury District',
  currencySymbol: '₹'
};

/**
 * ROOMS & SUITES CATALOG
 * Only 2 real room categories at JR Residency: Deluxe Room & Super Deluxe Room
 */
const ROOMS_DATA = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    category: 'deluxe',
    categoryLabel: 'Deluxe Category',
    badge: 'Most Popular',
    price: 5500,
    area: '360 sq.ft',
    guests: 2,
    bed: 'Plush Double Bed',
    view: 'City / Ambient Interior',
    floor: 'JR Residency',
    shortDesc: 'Warm ambient cove lighting, plush paneled headboard, Smart TV, mini fridge, armchair lounge & blackout curtains.',
    description:
      'Step into refined comfort in our Deluxe Room at JR Residency. Featuring floor-to-ceiling blackout drapery, warm recessed ceiling lighting, a tailored upholstered double bed with crisp white linens, a cozy wingback armchair with ottoman, large Smart TV, split air conditioning, mini fridge, and a dedicated tea & coffee tray.',
    images: [
      'assets/deluxe-1.jpg',
      'assets/deluxe-2.jpg'
    ],
    amenities: [
      'Plush Double Bed & Fresh Linens',
      'Split Air Conditioning',
      'Large Smart TV (Streaming Apps)',
      'Mini Fridge & Refreshment Bar',
      'Tea & Coffee Kettle Tray',
      'Wingback Armchair & Ottoman',
      'Warm Cove & Bedside Lamp Lighting',
      'High-Speed Wi-Fi & Blackout Curtains'
    ]
  },
  {
    id: 'super-deluxe-room',
    name: 'Super Deluxe Room',
    category: 'super-deluxe',
    categoryLabel: 'Super Deluxe Category',
    badge: 'Breakfast Included',
    breakfastIncluded: true,
    price: 6500,
    area: '460 sq.ft',
    guests: 3,
    bed: 'King Size Bed',
    view: 'Balcony / Natural Light',
    floor: 'JR Residency',
    shortDesc: 'Complimentary breakfast included. Quilted gold-trimmed headboard, backlit marble Smart TV wall & lounge seating.',
    description:
      'Indulge in elevated elegance in our Super Deluxe Room at JR Residency — now with Complimentary Breakfast included. Showcasing a tall diamond-quilted upholstered headboard accented with brushed gold inlays, floating backlit nightstands, an illuminated fluted-glass wardrobe with arched mirror, a plush wingback lounge chair, chevron wood & backlit black-marble Smart TV wall, split AC, mini fridge, kettle tray, and floor-to-ceiling sheer & blackout curtains.',
    images: [
      'assets/super-deluxe-1.jpg',
      'assets/super-deluxe-2.jpg'
    ],
    amenities: [
      'Complimentary Breakfast Included',
      'King Bed & Gold-Trimmed Headboard',
      'Backlit Black-Marble Smart TV Wall',
      'Illuminated Fluted-Glass Wardrobe',
      'Wingback Armchair & Side Table',
      'Split Air Conditioning',
      'Mini Fridge & Kettle Tray',
      'Sheer & Blackout Drapes · High-Speed Wi-Fi'
    ]
  }
];

/* Helpers */
const formatMoney = (amount) =>
  `${HOTEL_CONFIG.currencySymbol}${Number(amount || 0).toLocaleString('en-IN')}`;

const toISODate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const formatHumanDate = (iso) => {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

const getNightsBetween = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
};

let activeRoom = ROOMS_DATA[0];
let lastWhatsappMessage = '';
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyConfigText();
  initPreloader();
  initParticles();
  initCursorGlow();
  initNavbarAndProgress();
  initHeroSlider();
  initDefaultDates();
  renderRooms('all');
  initFilterTabs();
  initRoomSelectOptions();
  initModals();
  initBookingForm();
  initQuickBook();
  initScrollReveal();
  initCounters();
  checkRoomsPageParams();
});

function applyConfigText() {
  const phone = document.getElementById('footerPhone');
  const email = document.getElementById('footerEmail');
  const addr = document.getElementById('footerAddress');
  const year = document.getElementById('currentYear');
  if (phone) phone.textContent = HOTEL_CONFIG.phoneDisplay;
  if (email) email.textContent = HOTEL_CONFIG.email;
  if (addr) addr.textContent = HOTEL_CONFIG.address;
  if (year) year.textContent = new Date().getFullYear();
}

function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('loaded'), 900);
  });
  // Safety fallback in case load already fired or slow resource
  setTimeout(() => preloader.classList.add('loaded'), 2000);
}

function initParticles() {
  const canvas = document.getElementById('goldParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const count = window.innerWidth < 768 ? 22 : 46;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.8 + 0.5,
    vx: (Math.random() - 0.5) * 0.22,
    vy: -Math.random() * 0.28 - 0.06,
    alpha: Math.random() * 0.55 + 0.15
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 201, 128, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    glow.style.opacity = '1';
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });

  function animateGlow() {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;
    glow.style.left = `${currentX}px`;
    glow.style.top = `${currentY}px`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  // Interactive spotlight tracking inside luxury cards
  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.room-card, .teaser-card, .glass-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, { passive: true });
}

function initNavbarAndProgress() {
  const navbar = document.getElementById('navbar');
  const progress = document.getElementById('scrollProgress');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const onScroll = () => {
    const sy = window.scrollY;
    navbar.classList.toggle('scrolled', sy > 50);
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = docH > 0 ? `${Math.min(100, (sy / docH) * 100)}%` : '0%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });
    mobileDrawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }
}

function initHeroSlider() {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dotsWrap = document.getElementById('heroDots');
  if (!slides.length || !dotsWrap) return;

  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `hero-dot ${i === 0 ? 'active' : ''}`;
    btn.setAttribute('aria-label', `Slide ${i + 1}`);
    btn.addEventListener('click', () => {
      goTo(i);
      restart();
    });
    dotsWrap.appendChild(btn);
  });

  const dots = Array.from(dotsWrap.querySelectorAll('.hero-dot'));

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    // Trigger fresh Ken Burns animation
    void slides[current].offsetWidth;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 6500);
  }

  restart();
}

function initDefaultDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minStr = toISODate(today);
  const nextStr = toISODate(tomorrow);

  ['qbCheckIn', 'bfCheckIn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.min = minStr; el.value = minStr; }
  });
  ['qbCheckOut', 'bfCheckOut'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.min = nextStr; el.value = nextStr; }
  });
}

/* ==========================================================================
   ROOMS RENDERING & FILTERING
   ========================================================================== */
function renderRooms(filter) {
  const grid = document.getElementById('roomsGrid');
  if (!grid) return;

  const list = filter === 'all'
    ? ROOMS_DATA
    : ROOMS_DATA.filter((r) => r.category === filter);

  grid.innerHTML = list.map((room, idx) => `
    <article class="room-card reveal" style="transition-delay:${Math.min(idx * 70, 350)}ms" data-room-id="${room.id}">
      <div class="room-card-img-wrap">
        <img src="${room.images[0]}" alt="${room.name}" class="room-card-img" loading="lazy" />
        <div class="room-card-gradient"></div>
        <span class="room-badge">${room.badge}</span>
        <div class="room-price-pill">${formatMoney(room.price)} <span>/ night</span></div>
      </div>
      <div class="room-card-body">
        <div class="room-card-cat">${room.categoryLabel}</div>
        <h3 class="room-card-title">${room.name}</h3>
        <p class="room-card-desc">${room.shortDesc}</p>
        <div class="room-meta-row">
          <span>◻ ${room.area}</span>
          <span>● Up to ${room.guests} Guests</span>
          <span>◆ ${room.bed}</span>
        </div>
        <div class="room-card-actions">
          <button type="button" class="btn btn-outline" data-action="details" data-id="${room.id}">Details</button>
          <button type="button" class="btn btn-gold" data-action="book" data-id="${room.id}">Book Now</button>
        </div>
      </div>
    </article>
  `).join('');

  // Bind card clicks
  grid.querySelectorAll('.room-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      const roomId = card.dataset.roomId;
      if (btn && btn.dataset.action === 'book') {
        e.stopPropagation();
        openBookingModal(roomId);
      } else {
        openRoomModal(roomId);
      }
    });
  });

  // Trigger reveal on newly rendered cards
  requestAnimationFrame(() => {
    grid.querySelectorAll('.room-card').forEach((c) => c.classList.add('visible'));
  });
}

function initFilterTabs() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderRooms(btn.dataset.filter);
    });
  });
}

/* ==========================================================================
   ROOM DETAILS MODAL
   ========================================================================== */
function openRoomModal(roomId) {
  const room = ROOMS_DATA.find((r) => r.id === roomId);
  if (!room) return;
  activeRoom = room;

  const mainImg = document.getElementById('rmMainImg');
  mainImg.src = room.images[0];
  mainImg.alt = room.name;

  document.getElementById('rmBadge').textContent = room.badge;
  document.getElementById('rmCategory').textContent = room.categoryLabel;
  document.getElementById('rmTitle').textContent = room.name;
  document.getElementById('rmPrice').textContent = formatMoney(room.price);
  const bfTag = document.getElementById('rmBreakfastTag');
  if (bfTag) bfTag.classList.toggle('hidden', !room.breakfastIncluded);
  document.getElementById('rmDescription').textContent = room.description;

  document.getElementById('rmSpecs').innerHTML = `
    <div class="spec-pill"><span>Suite Size</span>${room.area}</div>
    <div class="spec-pill"><span>Max Occupancy</span>${room.guests} Guests</div>
    <div class="spec-pill"><span>Bedding</span>${room.bed}</div>
    <div class="spec-pill"><span>View &amp; Level</span>${room.view} (${room.floor})</div>
  `;

  document.getElementById('rmAmenities').innerHTML = room.amenities
    .map((a) => `<li>${a}</li>`)
    .join('');

  const thumbs = document.getElementById('rmThumbs');
  thumbs.innerHTML = room.images.map((src, i) => `
    <button type="button" class="rm-thumb ${i === 0 ? 'active' : ''}" aria-label="View image ${i + 1}">
      <img src="${src}" alt="${room.name} gallery ${i + 1}" />
    </button>
  `).join('');

  thumbs.querySelectorAll('.rm-thumb').forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
      thumbs.querySelectorAll('.rm-thumb').forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImg.style.opacity = '0.35';
      setTimeout(() => {
        mainImg.src = room.images[i];
        mainImg.style.opacity = '1';
      }, 150);
    });
  });

  document.getElementById('rmBookBtn').onclick = () => {
    closeModal('roomModal');
    setTimeout(() => openBookingModal(room.id), 180);
  };

  openModal('roomModal');
}

/* ==========================================================================
   BOOKING FORM MODAL & WHATSAPP REDIRECT
   ========================================================================== */
function initRoomSelectOptions() {
  const select = document.getElementById('bfRoomSelect');
  if (!select) return;
  select.innerHTML = ROOMS_DATA.map((r) =>
    `<option value="${r.id}">${r.name} — ${formatMoney(r.price)}/night</option>`
  ).join('');
  select.addEventListener('change', () => {
    const found = ROOMS_DATA.find((r) => r.id === select.value);
    if (found) {
      activeRoom = found;
      syncBookingRoomSummary();
      updateBookingTotalsAndPreview();
    }
  });
}

function openBookingModal(roomId) {
  const room = ROOMS_DATA.find((r) => r.id === roomId) || activeRoom || ROOMS_DATA[0];
  activeRoom = room;

  document.getElementById('bfRoomSelect').value = room.id;
  document.getElementById('bookingFormView').classList.remove('hidden');
  document.getElementById('bookingSuccessView').classList.add('hidden');
  document.getElementById('bfError').textContent = '';

  syncBookingRoomSummary();
  updateBookingTotalsAndPreview();
  openModal('bookingModal');
}

function syncBookingRoomSummary() {
  document.getElementById('bmRoomImg').src = activeRoom.images[0];
  document.getElementById('bmRoomImg').alt = activeRoom.name;
  document.getElementById('bmRoomName').textContent = activeRoom.name;
  document.getElementById('bmRoomMeta').textContent = `${activeRoom.area} · ${activeRoom.bed} · Up to ${activeRoom.guests} guests`;
  document.getElementById('bmRoomPrice').textContent = formatMoney(activeRoom.price);
}

function buildWhatsappMessage() {
  const checkIn = document.getElementById('bfCheckIn').value;
  const checkOut = document.getElementById('bfCheckOut').value;
  const roomsCount = Number(document.getElementById('bfRooms').value || 1);
  const adults = Number(document.getElementById('bfAdults').value || 2);
  const children = Number(document.getElementById('bfChildren').value || 0);
  const name = document.getElementById('bfName').value.trim() || '[Your Name]';
  const phone = document.getElementById('bfPhone').value.trim() || '[Your Phone]';
  const email = document.getElementById('bfEmail').value.trim();
  const requests = document.getElementById('bfRequests').value.trim();

  const nights = Math.max(1, getNightsBetween(checkIn, checkOut));
  const estTotal = nights * activeRoom.price * roomsCount;

  const lines = [
    `*NEW BOOKING REQUEST — ${HOTEL_CONFIG.hotelName.toUpperCase()}*`,
    `_${HOTEL_CONFIG.tagline}_`,
    ``,
    `*ROOM DETAILS*`,
    `• Room: ${activeRoom.name}`,
    `• Category: ${activeRoom.categoryLabel}`,
    `• Rate: ${formatMoney(activeRoom.price)} / night`,
    `• Breakfast: ${activeRoom.breakfastIncluded ? 'Complimentary Included' : 'Available on request'}`,
    `• Rooms Required: ${roomsCount}`,
    ``,
    `*STAY DETAILS*`,
    `• Check-In: ${formatHumanDate(checkIn)}`,
    `• Check-Out: ${formatHumanDate(checkOut)}`,
    `• Duration: ${nights} Night${nights > 1 ? 's' : ''}`,
    `• Guests: ${adults} Adult${adults > 1 ? 's' : ''}${children > 0 ? `, ${children} Child${children > 1 ? 'ren' : ''}` : ''}`,
    `• Estimated Total: ${formatMoney(estTotal)} (+ taxes)`,
    ``,
    `*GUEST INFORMATION*`,
    `• Name: ${name}`,
    `• Phone: ${phone}`
  ];

  if (email) lines.push(`• Email: ${email}`);
  if (requests) lines.push(`• Special Requests: ${requests}`);

  lines.push('', `Please confirm availability for my stay. Thank you!`);
  return lines.join('\n');
}

function updateBookingTotalsAndPreview() {
  const checkInEl = document.getElementById('bfCheckIn');
  const checkOutEl = document.getElementById('bfCheckOut');
  const roomsCount = Number(document.getElementById('bfRooms').value || 1);

  if (checkInEl.value) {
    const nextDay = new Date(`${checkInEl.value}T00:00:00`);
    nextDay.setDate(nextDay.getDate() + 1);
    checkOutEl.min = toISODate(nextDay);
    if (getNightsBetween(checkInEl.value, checkOutEl.value) <= 0) {
      checkOutEl.value = toISODate(nextDay);
    }
  }

  const nights = Math.max(1, getNightsBetween(checkInEl.value, checkOutEl.value));
  const estTotal = nights * activeRoom.price * roomsCount;

  document.getElementById('bmNightsText').textContent = `${nights} Night${nights > 1 ? 's' : ''}`;
  document.getElementById('bmTotalText').textContent = formatMoney(estTotal);
  document.getElementById('bmMessagePreview').textContent = buildWhatsappMessage();
}

function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const errorEl = document.getElementById('bfError');
  if (!form) return;

  ['bfCheckIn', 'bfCheckOut', 'bfRooms', 'bfAdults', 'bfChildren', 'bfName', 'bfPhone', 'bfEmail', 'bfRequests']
    .forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', updateBookingTotalsAndPreview);
      if (el) el.addEventListener('change', updateBookingTotalsAndPreview);
    });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorEl.textContent = '';

    const checkIn = document.getElementById('bfCheckIn').value;
    const checkOut = document.getElementById('bfCheckOut').value;
    const name = document.getElementById('bfName').value.trim();
    const phone = document.getElementById('bfPhone').value.trim();

    if (!checkIn || !checkOut || getNightsBetween(checkIn, checkOut) <= 0) {
      errorEl.textContent = 'Please select valid Check-In and Check-Out dates.';
      return;
    }
    if (name.length < 2) {
      errorEl.textContent = 'Please enter your full name.';
      document.getElementById('bfName').focus();
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      errorEl.textContent = 'Please enter a valid phone / WhatsApp number.';
      document.getElementById('bfPhone').focus();
      return;
    }

    lastWhatsappMessage = buildWhatsappMessage();
    const waUrl = `https://wa.me/${HOTEL_CONFIG.whatsappNumber}?text=${encodeURIComponent(lastWhatsappMessage)}`;

    document.getElementById('successRoomName').textContent = activeRoom.name;
    document.getElementById('manualWhatsappLink').href = waUrl;
    document.getElementById('bookingFormView').classList.add('hidden');
    document.getElementById('bookingSuccessView').classList.remove('hidden');

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your booking details...');
  });

  document.getElementById('copyMsgBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(lastWhatsappMessage || buildWhatsappMessage());
      showToast('Booking message copied to clipboard!');
    } catch {
      showToast('Unable to copy automatically — please use Open WhatsApp.');
    }
  });

  document.getElementById('editBookingBtn').addEventListener('click', () => {
    document.getElementById('bookingSuccessView').classList.add('hidden');
    document.getElementById('bookingFormView').classList.remove('hidden');
  });
}

function initQuickBook() {
  const form = document.getElementById('quickBookForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ci = document.getElementById('qbCheckIn').value;
    const co = document.getElementById('qbCheckOut').value;
    const guests = document.getElementById('qbGuests').value;
    const params = new URLSearchParams({ checkin: ci, checkout: co, guests });
    window.location.href = `rooms.html?${params.toString()}`;
  });
}

// Auto-open room modal on rooms.html#room-id & read query params from quickBookForm
function checkRoomsPageParams() {
  const params = new URLSearchParams(window.location.search);
  const ci = params.get('checkin');
  const co = params.get('checkout');
  const guests = params.get('guests');
  if (ci && document.getElementById('bfCheckIn')) document.getElementById('bfCheckIn').value = ci;
  if (co && document.getElementById('bfCheckOut')) document.getElementById('bfCheckOut').value = co;
  if (guests && document.getElementById('bfAdults')) document.getElementById('bfAdults').value = guests;
  if (document.getElementById('bfCheckIn')) updateBookingTotalsAndPreview();

  const hashId = window.location.hash.replace('#', '');
  if (hashId && document.getElementById('roomsGrid') && ROOMS_DATA.some((r) => r.id === hashId)) {
    setTimeout(() => openRoomModal(hashId), 250);
  }
}

/* ==========================================================================
   MODAL HELPERS
   ========================================================================== */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal-backdrop.open')) {
    document.body.style.overflow = '';
  }
}

function initModals() {
  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.openBooking;
      openBookingModal(target && target !== 'general' ? target : activeRoom.id);
    });
  });

  const fab = document.getElementById('fabWhatsapp');
  if (fab) fab.addEventListener('click', () => openBookingModal(activeRoom.id));

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
    }
  });
}

/* ==========================================================================
   SCROLL REVEAL, ANIMATED COUNTERS & REVIEWS
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  elements.forEach((el) => io.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1500;
      const start = performance.now();

      function step(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach((c) => io.observe(c));
}

function initTestimonialsAutoPulse() {
  const cards = document.querySelectorAll('.review-card');
  if (!cards.length) return;
  let active = 0;
  setInterval(() => {
    cards.forEach((c, i) => {
      c.style.borderColor = i === active ? 'rgba(212, 175, 100, 0.55)' : 'rgba(212, 175, 100, 0.18)';
    });
    active = (active + 1) % cards.length;
  }, 4200);
}
