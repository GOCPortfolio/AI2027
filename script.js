'use strict';
/* =====================================================================
   ONE CONFIG OBJECT: everything you may want to change lives here.
   The code below it should never need editing.
   Items marked  // TO CONFIRM  are placeholders waiting for your details.
   ===================================================================== */
const CONFIG = {
  siteUrl: 'https://gocportfolio.github.io/AI2027/',

  couple: {
    bride: { title: 'Miss', given: 'Amara Stella', surname: 'Ekeke', short: 'Amara', parents: 'Daughter of Mr & Mrs Godfrey Ekeke' },
    groom: { title: 'Mr', given: 'Ikechukwu', surname: 'Kajetan', short: 'Iyke', parents: 'Son of Late Mr & Mrs Kajetan Ononogbo' },
    seal: 'A & I',
    hashtag: '#Amaike2027',
    tagline: 'Together forever',
    shortNames: 'Amara & Iyke'
  },

  event: {
    startISO: '2027-04-03T10:00:00+01:00',   // Africa/Lagos (WAT, UTC+1)
    durationHours: 6,
    dateLong: 'Saturday, 3rd April 2027',
    timeLabel: '10:00 AM',
    cityLabel: 'Lagos, Nigeria',
    timeZone: 'Africa/Lagos'
  },

  // Slides in the hero. Replace the files in assets/ (same names) or edit the list.
  hero: {
    interval: 6000,
    slides: [
      { src: 'assets/hero-1.webp', alt: 'Amara and Iyke', pos: '50% 8%' },
      { src: 'assets/hero-2.webp', alt: 'Iyke, with Amara beside him', pos: '50% 20%' },   // PLACEHOLDER photo: swap in your 2nd photo
      { src: 'assets/hero-3.webp', alt: 'Amara, with Iyke behind her', pos: '50% 30%' }    // PLACEHOLDER photo: swap in your 3rd photo
    ]
  },

  colours: [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Coffee Brown', hex: '#4B2E22' }
  ],

  venues: [
    { key: 'ceremony', label: 'Ceremony', name: "St. Peter's Anglican Church", address: '12 Fagbola Street, Shogunle, Oshodi, Lagos State', time: '10:00 AM',
      mapQuery: '12, Fagbola Street, Shogunle, Lagos State, Nigeria', mapsUrl: 'https://maps.app.goo.gl/UqFwoUtDLR3WXphC8' },
    { key: 'reception', label: 'Reception', name: 'OGRA Hall', address: '7 Jemibewon Street, Ojota, Lagos 105102, Lagos', time: '', tba: false,   // TO CONFIRM: add the venue's name above
      mapQuery: '7 Jemibewon St, Ojota, Lagos 105102, Lagos, Nigeria', mapsUrl: 'https://maps.app.goo.gl/9aFRMmV9qcsqdp9H8' }
  ],

  father: { name: 'MR. DESMOND', role: 'Career Mentor' },   // delete this line to hide the section

  story: {
    intro: '',
    moments: [
      { label: 'Where it began', title: 'A simple hello', photo: 'assets/story-1.webp',
        text: 'Two years ago, our beautiful journey began when we met online. What started as a simple online conversation gradually developed into a meaningful connection.' },
      { label: 'Getting closer', title: 'Learning each other', photo: 'assets/story-2.webp',
        text: 'We began communicating, sharing our thoughts, learning about each other, and discovering how much we had in common.' },
      { label: 'Becoming forever', title: 'Love, trust and commitment', photo: 'assets/story-3.webp',
        text: 'With time, friendship grew into love, trust, and commitment. Our connection became something special and meaningful.' }
    ],
    closing: 'Looking back, we are grateful that a simple online encounter brought us together and became the beginning of our beautiful love story.'
  },

  // Add photos here and the Gallery section appears. Each needs a full image and a small -sm thumbnail.
  gallery: [
    // { full: 'assets/gallery-01.webp', thumb: 'assets/gallery-01-sm.webp', w: 900, h: 1200, alt: 'Amara and Iyke at ...' }
  ],

  toast: [
    'Today, two families become one, and two hearts begin one beautiful journey.',
    'As our elders say, a single bracelet does not jingle: love sounds sweeter when two hands are joined.',
    'May your home be filled with laughter, peace, and the warmth of good food shared.',
    'May the love that began with one simple hello grow deeper with every season.',
    'May your families stand beside you, your friends rejoice with you, and God bless your union.',
    'To Amara and Iyke: together forever!'
  ],

  phones: { call: '0903 251 1742', callTel: '+2349032511742', whatsapp: '2349032511742' },

  rsvp: {
    // Your Google Apps Script Web App URL. After pasting the NEW google-apps-script.gs, redeploy a New version.
    endpoint: 'https://script.google.com/macros/s/AKfycbyIXH4h_khAd9W8HKQIgHlWwj86-Jlpa4ziCjVjq8pLlyDUPeLLnttDu_2OeJNlT5cm/exec',
    codePrefix: 'AI27',
    maxGuests: 10
  },

  gifts: {
    message: 'Your presence is the greatest gift of all. Should you wish to bless us with a gift, you may do so below. Thank you for your love and generosity.',
    bank: 'OPAY', accountName: 'EKEKE STELLA AMARACHI', accountNumber: '8081664177'
  },

  faq: {
    contactName: 'Oluchi',
    dress: 'Kindly dress in our colours of the day: White and Coffee Brown.',
    parking: 'Parking details will be shared closer to the day. For any help, please reach out to Oluchi.',                // TO CONFIRM
    accommodation: 'Accommodation suggestions will be shared soon. For any help, please reach out to Oluchi.'             // TO CONFIRM
  },

  // Website credit shown in the FAQ ("Chat with us on WhatsApp" button appears once a number is set)
  credit: {
    name: 'G.O.C | Brand Strategist × AI',
    whatsapp: '2348027134537'
  },

  vendors: [
    // { role: 'Photography', name: 'Name' },   // TO CONFIRM: add your other vendors here
    { role: 'Website Design & Development', name: 'G.O.C | Brand Strategist × AI' }
  ],

  footer: { thanks: 'Thank you for being part of our story. We cannot wait to celebrate with you.' },

  music: { src: 'assets/music.mp3', volume: 0.55 }
};

/* ============================ APP CODE ============================ */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const params = new URLSearchParams(location.search);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C = CONFIG;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clockNow = (() => { const fake = params.get('now'); const off = fake ? new Date(fake).getTime() - Date.now() : 0; return () => Date.now() + (isNaN(off) ? 0 : off); })();

  function fillCfg() {
    $$('[data-cfg]').forEach(el => { const v = get(C, el.getAttribute('data-cfg')); if (v != null) el.textContent = v; });
  }


  /* ------------------------------------------------------------ SITE */
  function initSite() {
    fillCfg();
    makeLogos();
    guestGreeting();
    renderSwatches();
    initHero();
    renderVenues();
    renderFather();
    renderStory();
    initGallery();
    renderToast();
    initGifts();
    renderFaq();
    renderVendors();
    initLinks();
    initCountdown();
    initRsvp();
    initReveal();
    initSound();
    initIntro();
  }

  function makeLogos() {
    $$('[data-logo]').forEach(svg => {
      let leaves = '';
      [-1, 1].forEach(sd => {
        for (let i = 0; i < 9; i++) {
          const th = (28 + i * 15) * Math.PI / 180, x = 50 + sd * 38 * Math.sin(th), y = 54 + 38 * Math.cos(th);
          const rot = Math.atan2(sd * Math.cos(th), Math.sin(th)) * 180 / Math.PI + sd * 28;
          leaves += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2.7" ry="6.4" transform="rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
        }
      });
      svg.innerHTML = `<g fill="#B38A3D" opacity=".9">${leaves}</g><g fill="none" stroke="#B38A3D" stroke-width="2.4"><circle cx="43" cy="52" r="10.5"/><circle cx="57" cy="52" r="10.5"/></g><path d="M50 36l2.4 4.4-2.4 2.8-2.4-2.8z" fill="#B38A3D"/>`;
    });
  }

  function guestGreeting() {
    const g = (params.get('guest') || '').trim().slice(0, 60);
    if (!g) return;
    const d1 = $('#envDear'); d1.textContent = 'Dear ' + g; d1.hidden = false;
    const d2 = $('#cardDear'); d2.textContent = 'Dear ' + g; d2.hidden = false;
    const n = $('#rName'); if (n) n.value = g;
  }

  function renderSwatches() {
    const metal = h => /^#?(c8a25a|b38a3d|d4af37)$/i.test(h);
    $('#swatchesCard').innerHTML = C.colours.map(c => `<li><span class="sw${metal(c.hex) ? ' metal' : ''}" style="background:${esc(c.hex)}"></span>${esc(c.name)}</li>`).join('');
  }

  /* ------------------------------------------------ hero slider */
  function initHero() {
    const media = $('#heroMedia'), dots = $('#heroDots'), slides = C.hero.slides;
    let cur = 0, timer = null;
    const imgs = slides.map((s, i) => {
      const im = new Image(); im.className = 'slide' + (i === 0 ? ' is-active' : ''); im.alt = i === 0 ? s.alt : s.alt;
      im.style.objectPosition = s.pos || '50% 25%'; im.decoding = 'async';
      if (i === 0) { im.src = s.src; im.fetchPriority = 'high'; } else { im.dataset.src = s.src; }
      media.appendChild(im); return im;
    });
    const btns = slides.map((s, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show photo ' + (i + 1) + ' of ' + slides.length);
      b.addEventListener('click', () => { go(i); restart(); }); dots.appendChild(b); return b;
    });
    function load(i) { const im = imgs[i]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } }
    function go(i) {
      i = (i + slides.length) % slides.length; load(i); load((i + 1) % slides.length);
      imgs[cur].classList.remove('is-active'); imgs[i].classList.add('is-active'); cur = i;
      btns.forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
    }
    function restart() { clearInterval(timer); if (reduced || slides.length < 2) return; timer = setInterval(() => { if (!document.hidden) go(cur + 1); }, C.hero.interval); }
    btns[0] && btns[0].setAttribute('aria-current', 'true');
    window.addEventListener('load', () => { slides.forEach((s, i) => load(i)); });
    let sx = null;
    media.addEventListener('pointerdown', e => { sx = e.clientX; });
    media.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 45) { go(cur + (dx < 0 ? 1 : -1)); restart(); } });
    initHero.start = restart;
    if (slides.length < 2) dots.hidden = true;
  }

  /* ------------------------------------------------ venues */
  function mapLinks(v) {
    const q = encodeURIComponent(v.mapQuery || '');
    return { open: v.mapsUrl || ('https://www.google.com/maps/search/?api=1&query=' + q), dir: 'https://www.google.com/maps/dir/?api=1&destination=' + q };
  }
  function renderVenues() {
    $('#venueGrid').innerHTML = C.venues.map(v => {
      const body = v.tba
        ? `<p class="v-tba">Venue details will be shared soon.</p>`
        : `<p class="v-addr">${esc(v.address)}</p>${v.time ? `<p class="v-time">${esc(v.time)}</p>` : ''}<div class="btn-row"><a class="btn btn-solid" target="_blank" rel="noopener" href="${esc(mapLinks(v).open)}">Open in Google Maps</a><a class="btn btn-ghost-d" target="_blank" rel="noopener" href="${esc(mapLinks(v).dir)}">Get directions</a></div>`;
      return `<article class="vcard reveal"><p class="v-label">${esc(v.label)}</p><h3 class="v-name">${esc(v.name)}</h3>${body}</article>`;
    }).join('');
  }

  function renderFather() { if (C.father && C.father.name) $('#father').hidden = false; }

  /* ------------------------------------------------ story */
  function renderStory() {
    const S = C.story;
    if (S.intro) { const i = $('#storyIntro'); i.textContent = S.intro; i.hidden = false; }
    $('#timeline').innerHTML = S.moments.map(m => {
      const frame = m.photo
        ? `<div class="m-frame"><img data-src="${esc(m.photo)}" width="640" height="480" alt="${esc(m.title)}" loading="lazy"></div>`
        : `<div class="m-frame flo" aria-hidden="true"><img data-src="assets/flora.webp" width="560" height="545" alt=""></div>`;
      return `<li class="moment reveal">${frame}<p class="m-label">${esc(m.label)}</p><h3 class="m-title">${esc(m.title)}</h3><p class="m-text">${esc(m.text)}</p></li>`;
    }).join('');
    $('#storyClose').textContent = S.closing;
  }

  /* ------------------------------------------------ gallery + lightbox */
  function initGallery() {
    const G = C.gallery; if (!G.length) return;
    $('#gallery').hidden = false;
    $('#masonry').innerHTML = G.map((g, i) => `<button type="button" data-i="${i}" aria-label="Open photo ${i + 1}: ${esc(g.alt)}"><img src="${esc(g.thumb)}" width="${g.w}" height="${g.h}" alt="${esc(g.alt)}" loading="lazy" decoding="async"></button>`).join('');
    const lb = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCap'), cnt = $('#lbCount');
    img.draggable = false;
    let idx = 0, opener = null;
    const show = i => { idx = (i + G.length) % G.length; img.src = G[idx].full; img.alt = G[idx].alt; cap.textContent = G[idx].alt; cnt.textContent = (idx + 1) + ' / ' + G.length; };
    const open = (i, el) => { opener = el; show(i); lb.hidden = false; document.documentElement.classList.add('locked'); $('#lbClose').focus(); };
    const close = () => { lb.hidden = true; document.documentElement.classList.remove('locked'); opener && opener.focus(); };
    $('#masonry').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) open(+b.dataset.i, b); });
    $('#lbClose').addEventListener('click', close);
    $('#lbPrev').addEventListener('click', () => show(idx - 1));
    $('#lbNext').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
      else if (e.key === 'Tab') {
        const f = $$('button', lb), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let sx = null;
    lb.addEventListener('pointerdown', e => { sx = e.clientX; });
    lb.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
  }

  function renderToast() { $('#toastLines').innerHTML = C.toast.map(t => `<p class="reveal">${esc(t)}</p>`).join(''); }

  /* ------------------------------------------------ toast message + gifts */
  let toastTimer;
  function toast(msg) { const t = $('#toastMsg'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }
  function initGifts() {
    $('#copyAcct').addEventListener('click', async () => {
      const n = C.gifts.accountNumber;
      try { await navigator.clipboard.writeText(n); }
      catch (e) { const ta = document.createElement('textarea'); ta.value = n; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (_) {} ta.remove(); }
      toast('Account number copied');
    });
  }

  /* ------------------------------------------------ FAQ */
  function renderFaq() {
    const F = C.faq, ph = C.phones;
    const sw = '<div class="faq-sw">' + C.colours.map(c => `<span><i class="sw" style="background:${esc(c.hex)}"></i>${esc(c.name)}</span>`).join('') + '</div>';
    const items = [
      { q: 'What is the dress code?', a: `<p>${esc(F.dress)}</p>${sw}` },
      { q: 'Where can I park?', a: `<p>${esc(F.parking)}</p>` },
      { q: 'Where can I stay?', a: `<p>${esc(F.accommodation)}</p>` },
      { q: 'Who can I contact?', a: `<p>${esc(F.contactName)} is happy to help with any questions.</p><p>Call <a href="tel:${esc(ph.callTel)}">${esc(ph.call)}</a> or message on <a target="_blank" rel="noopener" href="https://wa.me/${esc(ph.whatsapp)}">WhatsApp</a>.</p>` },
      { q: 'Who created this beautiful wedding website?', a: `<p>This website was proudly designed by <strong>${esc(C.credit.name)}</strong>, where we create beautiful, personalized digital wedding experiences.</p><p>Planning your wedding? Let's create yours too!</p>${C.credit.whatsapp ? `<a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${esc(C.credit.whatsapp)}?text=${encodeURIComponent('Hello! I saw the wedding website for ' + C.couple.shortNames + ' and I would love one for my wedding.')}">Chat with us on WhatsApp</a>` : ''}` }
    ];
    const list = $('#faqList');
    list.innerHTML = items.map((it, i) => `<div class="faq-item"><h3><button class="faq-q" type="button" id="fq${i}" aria-expanded="false" aria-controls="fa${i}">${esc(it.q)}<i aria-hidden="true"></i></button></h3><div class="faq-a" id="fa${i}" role="region" aria-labelledby="fq${i}"><div><div class="faq-a-in">${it.a}</div></div></div></div>`).join('');
    list.addEventListener('click', e => {
      const b = e.target.closest('.faq-q'); if (!b) return;
      const open = b.getAttribute('aria-expanded') === 'true';
      $$('.faq-q', list).forEach(x => { x.setAttribute('aria-expanded', 'false'); $('#' + x.getAttribute('aria-controls')).classList.remove('open'); });
      if (!open) { b.setAttribute('aria-expanded', 'true'); $('#' + b.getAttribute('aria-controls')).classList.add('open'); }
    });
  }

  function renderVendors() {
    if (!C.vendors.length) { $('#vendors').hidden = true; return; }
    $('#vendorList').innerHTML = C.vendors.map(v => `<li><span class="vd-role">${esc(v.role)}</span><span class="vd-name">${esc(v.name)}</span></li>`).join('');
  }

  /* ------------------------------------------------ links (WhatsApp, call, share) */
  function initLinks() {
    const ph = C.phones;
    $('#callRsvp').href = 'tel:' + ph.callTel;
    $('#callRsvp').textContent = 'Call to RSVP';
    const upd = () => {
      const f = $('#rsvpForm'), name = f.name.value.trim(), yes = f.attending.value === 'yes';
      let m = `Hello ${C.faq.contactName}, I would like to RSVP for ${C.couple.shortNames}'s wedding on ${C.event.dateLong}.`;
      if (name) m += ` My name is ${name}. I will ${yes ? 'be attending with ' + (f.guests.value || 1) + ' guest(s) in total' : 'regretfully not be able to attend'}.`;
      $('#waRsvp').href = 'https://wa.me/' + ph.whatsapp + '?text=' + encodeURIComponent(m);
    };
    $('#rsvpForm').addEventListener('input', upd); $('#rsvpForm').addEventListener('change', upd); upd();
    initLinks.upd = upd;
    const msg = `You are invited to the wedding of ${C.couple.shortNames}, ${C.event.dateLong}. Open your invitation: ${C.siteUrl}`;
    $('#waShare').href = 'https://wa.me/?text=' + encodeURIComponent(msg);
  }

  /* ------------------------------------------------ countdown + calendar */
  function initCountdown() {
    const start = new Date(C.event.startISO).getTime(), end = start + C.event.durationHours * 3600e3;
    const nums = {}; $$('.cd-n').forEach(n => nums[n.dataset.u] = n);
    const pad = n => String(n).padStart(2, '0');
    const set = (k, v) => { if (nums[k].textContent !== v) { nums[k].textContent = v; if (!reduced) { nums[k].classList.remove('flip'); void nums[k].offsetWidth; nums[k].classList.add('flip'); } } };
    let first = true;
    function tick() {
      const now = clockNow(), diff = start - now;
      if (diff <= 0) {
        $('#cd').hidden = true; const d = $('#cdDone'); d.hidden = false;
        d.textContent = now < end ? 'Today is the day!' : 'We are married!';
        return;
      }
      $('#cd').hidden = false; $('#cdDone').hidden = true;
      const s = Math.floor(diff / 1000);
      const vals = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
      Object.keys(vals).forEach(k => { const v = k === 'd' ? String(vals[k]).padStart(2, '0') : pad(vals[k]); if (first) nums[k].textContent = v; else set(k, v); });
      first = false;
    }
    tick(); setInterval(tick, 1000);

    const fmt = t => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const ceremony = C.venues[0];
    const loc = ceremony.name + ', ' + ceremony.address;
    const title = C.couple.shortNames + ' Wedding';
    const desc = `Join us as we celebrate our union in marriage. ${C.couple.hashtag}\n${C.siteUrl}`;
    $('#gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + fmt(start) + '/' + fmt(end) + '&details=' + encodeURIComponent(desc) + '&location=' + encodeURIComponent(loc);
    $('#ics').addEventListener('click', () => {
      const e = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Amara and Iyke//Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
        'UID:' + fmt(start) + '-amara-iyke-wedding@gocportfolio', 'DTSTAMP:' + fmt(Date.now()), 'DTSTART:' + fmt(start), 'DTEND:' + fmt(end),
        'SUMMARY:' + e(title), 'LOCATION:' + e(loc), 'DESCRIPTION:' + e(desc), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      const a = document.createElement('a'); a.href = url; a.download = 'Amara-and-Iyke-Wedding.ics'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
  }

  /* ------------------------------------------------ RSVP + QR entry pass */
  function genCode() {
    const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; const b = new Uint8Array(6);
    (window.crypto || window.msCrypto).getRandomValues(b);
    return C.rsvp.codePrefix + '-' + Array.from(b, x => A[x % A.length]).join('');
  }
  function loadScript(src) { return new Promise((res, rej) => { if (window.qrcode) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function drawQR(canvas, text, size) {
    const qr = window.qrcode(0, 'M'); qr.addData(text); qr.make();
    const n = qr.getModuleCount(), quiet = 2, cell = Math.floor(size / (n + quiet * 2)), px = cell * (n + quiet * 2);
    canvas.width = canvas.height = px; const x = canvas.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, px, px); x.fillStyle = '#2A1A12';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) x.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
  }
  const qrText = code => C.siteUrl + 'checkin.html?code=' + code;

  function initRsvp() {
    const form = $('#rsvpForm'), note = $('#rNote'), btn = $('#rSubmit'), done = $('#rsvpDone');
    const guestsField = $('#guestsField'), g = $('#rGuests');
    const setGuests = v => { g.value = Math.max(1, Math.min(C.rsvp.maxGuests, v)); initLinks.upd(); };
    g.max = C.rsvp.maxGuests;
    $('#gMinus').addEventListener('click', () => setGuests((parseInt(g.value, 10) || 1) - 1));
    $('#gPlus').addEventListener('click', () => setGuests((parseInt(g.value, 10) || 1) + 1));
    form.addEventListener('change', () => { guestsField.hidden = form.attending.value === 'no'; });

    const setErr = (id, msg) => { const e = $('#' + id + '-e'), i = $('#' + id); e.textContent = msg || ''; if (msg) { i.classList.add('invalid'); i.setAttribute('aria-invalid', 'true'); } else { i.classList.remove('invalid'); i.removeAttribute('aria-invalid'); } return !msg; };
    function validate() {
      const name = form.name.value.trim(), phone = form.phone.value.trim(), digits = phone.replace(/\D/g, '');
      let ok = true, first = null;
      const mark = (good, el) => { if (!good) { ok = false; first = first || el; } };
      mark(setErr('rName', name.length < 2 ? 'Please enter your full name.' : ''), form.name);
      mark(setErr('rPhone', (digits.length < 7 || digits.length > 15 || /[^\d+\s()-]/.test(phone)) ? 'Please enter a valid phone number.' : ''), form.phone);
      if (form.attending.value === 'yes') { const n = parseInt(g.value, 10); mark(setErr('rGuests', (!(n >= 1) || n > C.rsvp.maxGuests) ? 'Please enter between 1 and ' + C.rsvp.maxGuests + ' guests.' : ''), g); } else setErr('rGuests', '');
      if (first) first.focus();
      return ok;
    }

    async function showPass(p, welcomeBack) {
      form.hidden = true; done.hidden = false; $('.rsvp-alt').hidden = false;
      const yes = p.attending === 'Yes';
      $('#doneH').textContent = welcomeBack ? 'Welcome back, ' + p.name.split(' ')[0] + '!' : (yes ? 'We cannot wait to celebrate with you!' : 'Thank you for letting us know');
      $('#doneP').textContent = yes ? (welcomeBack ? 'Your entry pass is below.' : 'Your RSVP has been received. Here is your personal entry pass.') : 'We will miss you, and we are grateful for your love and prayers.';
      const pass = $('#pass'); pass.hidden = !yes;
      if (yes) {
        $('#passName').textContent = p.name;
        $('#passMeta').textContent = p.guests + (p.guests > 1 ? ' guests' : ' guest') + ' · ' + C.event.dateLong.replace('Saturday, ', 'Sat ');
        $('#passCode').textContent = p.code;
        try { await loadScript('assets/qr.js'); drawQR($('#qrCanvas'), qrText(p.code), 520); } catch (e) { toast('Could not draw the QR code. Please take a screenshot of your code below it.'); }
      }
      if (!welcomeBack) done.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
    $('#rsvpAgain').addEventListener('click', () => { done.hidden = true; form.hidden = false; guestsField.hidden = form.attending.value === 'no'; note.textContent = ''; form.name.focus(); });

    $('#passSave').addEventListener('click', () => {
      const p = JSON.parse(store.get('ai27-pass') || 'null'); if (!p) return;
      const W = 720, H = 1000, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
      x.fillStyle = '#FBF8F2'; x.fillRect(0, 0, W, H);
      x.strokeStyle = '#8E6A28'; x.lineWidth = 3; x.strokeRect(24, 24, W - 48, H - 48); x.lineWidth = 1; x.strokeRect(36, 36, W - 72, H - 72);
      x.textAlign = 'center'; x.fillStyle = '#8E6A28'; x.font = '600 26px Georgia, serif'; x.fillText('YOU ARE INVITED', W / 2, 110);
      x.fillStyle = '#3B261D'; x.font = '84px "Great Vibes", "Brush Script MT", cursive'; x.fillText(C.couple.shortNames, W / 2, 215);
      x.font = '28px Georgia, serif'; x.fillText(C.event.dateLong, W / 2, 275); x.fillStyle = '#6B574B'; x.font = 'italic 24px Georgia, serif'; x.fillText(C.event.timeLabel + ' · ' + C.venues[0].name, W / 2, 312);
      const q = document.createElement('canvas'); drawQR(q, qrText(p.code), 480); x.drawImage(q, (W - 440) / 2, 350, 440, 440);
      x.fillStyle = '#3B261D'; x.font = '600 34px Georgia, serif'; x.fillText(p.name.toUpperCase(), W / 2, 850);
      x.fillStyle = '#6B574B'; x.font = '24px Georgia, serif'; x.fillText(p.guests + (p.guests > 1 ? ' guests' : ' guest'), W / 2, 890);
      x.font = '26px "Courier New", monospace'; x.fillStyle = '#3B261D'; x.fillText(p.code, W / 2, 935);
      cv.toBlob(b => { const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = 'Wedding-Entry-Pass-' + p.code + '.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); toast('Pass saved to your device'); }, 'image/png');
    });

    form.addEventListener('submit', async e => {
      e.preventDefault(); note.className = 'form-note'; note.textContent = '';
      if (form.company.value) return;                                 // honeypot
      if (!validate()) return;
      if (!C.rsvp.endpoint) { note.className = 'form-note bad'; note.textContent = 'Online RSVP is not switched on yet. Please use the WhatsApp or Call buttons below.'; return; }
      const yes = form.attending.value === 'yes';
      const prev = JSON.parse(store.get('ai27-pass') || 'null');
      const payload = { name: form.name.value.trim(), phone: form.phone.value.trim(), attending: yes ? 'Yes' : 'No', guests: yes ? parseInt(g.value, 10) : 0, message: form.message.value.trim().slice(0, 400), code: yes ? ((prev && prev.code && prev.phone === form.phone.value.trim()) ? prev.code : genCode()) : '', submittedAt: new Date().toISOString(), company: '' };
      btn.disabled = true; btn.textContent = 'Sending…';
      const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 20000);
      try {
        await fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload), signal: ctl.signal });
        const p = { code: payload.code, name: payload.name, phone: payload.phone, guests: payload.guests, attending: payload.attending };
        store.set('ai27-pass', JSON.stringify(p));
        await showPass(p, false);
      } catch (err) {
        note.className = 'form-note bad'; note.textContent = 'We could not send your RSVP just now. Please check your connection and try again, or use the WhatsApp or Call buttons below.';
      } finally { clearTimeout(to); btn.disabled = false; btn.textContent = 'Send RSVP'; }
    });

    const saved = JSON.parse(store.get('ai27-pass') || 'null');
    if (saved && saved.code && saved.attending === 'Yes') showPass(saved, true).then(() => window.scrollTo(0, 0));
  }

  /* ------------------------------------------------ reveal + lazy images */
  function initReveal() {
    const lazy = img => { if (img.dataset.src) { img.onload = () => img.classList.add('ld'); img.src = img.dataset.src; delete img.dataset.src; } };
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(e => e.classList.add('in')); $$('img[data-src]').forEach(lazy); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    const refresh = () => $$('.reveal:not(.in)').forEach(el => io.observe(el));
    refresh();
    const io2 = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { lazy(en.target); io2.unobserve(en.target); } }), { rootMargin: '600px 0px' });
    $$('img[data-src]').forEach(i => io2.observe(i));
  }

  /* ------------------------------------------------ music */
  const music = { a: null, muted: store.get('ai27-muted') === '1', started: false, fade: null };
  function setSoundUI() { const b = $('#sound'); b.classList.toggle('is-muted', music.muted); b.setAttribute('aria-pressed', String(music.muted)); b.setAttribute('aria-label', music.muted ? 'Unmute music' : 'Mute music'); }
  function fadeTo(v, ms, cb) {
    clearInterval(music.fade); const a = music.a, from = a.volume, t0 = performance.now();
    music.fade = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); a.volume = Math.max(0, Math.min(1, from + (v - from) * k)); if (k >= 1) { clearInterval(music.fade); cb && cb(); } }, 50);
  }
  function startMusic() {
    if (music.started || music.muted) return;
    if (!music.a) { music.a = new Audio(C.music.src); music.a.loop = true; music.a.preload = 'auto'; }
    music.started = true; music.a.volume = 0;
    const p = music.a.play(); if (p && p.then) p.then(() => fadeTo(C.music.volume, 2500)).catch(() => { music.started = false; });
  }
  function initSound() {
    setSoundUI();
    $('#sound').addEventListener('click', () => {
      music.muted = !music.muted; store.set('ai27-muted', music.muted ? '1' : '0'); setSoundUI();
      if (music.muted) { if (music.a) fadeTo(0, 400, () => music.a.pause()); }
      else if (music.a && music.started) { music.a.play().then(() => fadeTo(C.music.volume, 800)).catch(() => {}); }
      else { music.started = false; startMusic(); }
    });
  }

  /* ------------------------------------------------ envelope intro */
  function initIntro() {
    const intro = $('#intro'), page = $('#page'), root = document.documentElement, sound = $('#sound');
    const seal = $('#seal'), flap = $('#envFlap'), card = $('#envCard'), stage = $('#envStage'), env = $('#env');
    const finish = () => {
      intro.remove(); root.classList.remove('locked'); page.removeAttribute('inert'); page.removeAttribute('aria-hidden');
      const m = $('#main'); m.focus({ preventScroll: true }); if (initHero.start) initHero.start();
    };
    sound.hidden = false;
    if (params.has('nointro')) { finish(); return; }
    root.classList.add('locked'); page.setAttribute('inert', ''); page.setAttribute('aria-hidden', 'true'); seal.focus({ preventScroll: true });
    let opened = false;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const anim = (el, kf, o) => el.animate(kf, Object.assign({ fill: 'forwards', easing: 'ease' }, o)).finished;
    const out = () => anim(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: 600 }).then(finish);

    async function open(skip) {
      if (opened) return; opened = true; startMusic(); seal.blur();
      $('#envHint').style.visibility = 'hidden'; $('#introSkip').hidden = true;
      if (skip || reduced) { await anim(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: skip ? 350 : 500 }); finish(); return; }
      // 1. press and crack the seal, sparkle burst
      anim(seal, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(.9)' }], { duration: 200 });
      await wait(200);
      seal.classList.add('cracked');
      const sp = $('#sparks'); sp.innerHTML = '';
      for (let i = 0; i < 16; i++) { const d = document.createElement('i'); sp.appendChild(d); const a = i / 16 * Math.PI * 2, r = 50 + Math.random() * 40; anim(d, [{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(.2)`, opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'ease-out' }); }
      anim($('.seal-half.l'), [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(-22px,10px) rotate(-18deg)', opacity: 0 }], { duration: 600 });
      anim($('.seal-half.r'), [{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(22px,10px) rotate(18deg)', opacity: 0 }], { duration: 600 });
      anim($('.env-flora'), [{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 100 });
      anim($('.env-invited'), [{ opacity: 1 }, { opacity: 0 }], { duration: 400 }); anim($('#envDear'), [{ opacity: 1 }, { opacity: 0 }], { duration: 400 });
      await wait(350);
      // 2. flap opens in 3D
      const fa = anim(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { duration: 800, easing: 'cubic-bezier(.5,0,.2,1)' });
      setTimeout(() => flap.classList.add('is-open'), 380);
      await wait(650);
      // 3. photo slides out of the envelope
      await anim(card, [{ transform: 'translate(-50%,0) scale(.55)' }, { transform: 'translate(-50%,-62%) scale(1)' }], { duration: 750, easing: 'cubic-bezier(.2,.8,.2,1)' });
      // 4. photo grows to fill the screen, envelope drops away
      const r = card.getBoundingClientRect();
      const fly = document.createElement('div'); fly.className = 'fly'; fly.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
      fly.innerHTML = card.innerHTML; intro.appendChild(fly); card.style.visibility = 'hidden';
      const s = Math.min(innerWidth * .94 / r.width, innerHeight * .8 / r.height);
      const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
      anim(fly, [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx}px,${dy}px) scale(${s})` }], { duration: 750, easing: 'cubic-bezier(.3,.7,.2,1)' });
      anim(stage, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(60vh)', opacity: 0 }], { duration: 700, easing: 'ease-in', delay: 100 });
      await wait(900);
      // 5. cross-fade into the page
      out();
    }
    seal.addEventListener('click', () => open(false));
    $('#introSkip').addEventListener('click', () => open(true));
  }

  /* ------------------------------------------------------------ CHECK-IN (staff page) */
  if (document.body.hasAttribute('data-checkin')) fillCfg(); else initSite();
})();

/* check-in logic kept outside the closure for clarity */
(function () {
  if (!document.body.hasAttribute('data-checkin')) return;
  const $ = s => document.querySelector(s), C = CONFIG;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pin = $('#pin'), codeIn = $('#code'), res = $('#result'), stats = $('#stats'), video = $('#cam');
  pin.value = store.get('ai27-pin') || '';
  const re = new RegExp(C.rsvp.codePrefix + '-[A-Z0-9]{6}', 'i');
  const extract = t => { const m = String(t || '').match(re); return m ? m[0].toUpperCase() : ''; };
  let current = null, stream = null, scanning = false;

  async function call(action, code) {
    const u = C.rsvp.endpoint + '?action=' + action + '&pin=' + encodeURIComponent(pin.value.trim()) + (code ? '&code=' + encodeURIComponent(code) : '') + '&_=' + Date.now();
    const r = await fetch(u); return r.json();
  }
  function show(cls, h, who, sub, extra) { res.className = 'ck-res ' + cls; res.innerHTML = `<h2>${esc(h)}</h2>${who ? `<p class="who">${esc(who)}</p>` : ''}${sub ? `<p>${esc(sub)}</p>` : ''}${extra || ''}`; res.hidden = false; res.scrollIntoView({ block: 'nearest' }); }
  async function loadStats() {
    try { const s = await call('stats'); if (s.ok) stats.textContent = `Checked in ${s.arrivedGuests} of ${s.expectedGuests} expected guests · ${s.parties} parties`; } catch (e) {}
  }
  async function verify(raw) {
    const code = extract(raw); if (!code) { show('bad', 'Not a valid code', '', 'That does not look like an entry pass for this wedding.'); return; }
    if (!pin.value.trim()) { show('warn', 'Enter the staff PIN first', '', ''); pin.focus(); return; }
    store.set('ai27-pin', pin.value.trim()); codeIn.value = code; show('warn', 'Checking…', '', code);
    try {
      const r = await call('verify', code); current = r;
      if (!r.ok) { show('bad', r.error === 'pin' ? 'Wrong staff PIN' : 'Error', '', r.error === 'pin' ? 'Please re-enter the PIN.' : (r.error || 'Try again.')); return; }
      if (!r.found) { show('bad', 'Not found', '', 'This code is not on the guest list.'); return; }
      if (r.attending !== 'Yes') { show('warn', 'Guest declined', r.name, 'This guest replied that they cannot attend.'); return; }
      if (r.checkedIn) { show('warn', 'Already checked in', r.name, `Party of ${r.guests} · arrived ${r.checkedInAt}`); return; }
      show('ok', 'Valid pass', r.name, `Party of ${r.guests}`, `<button class="btn btn-solid" id="confirm" type="button" style="margin-top:14px">Check in ${esc(r.guests)} ${r.guests > 1 ? 'guests' : 'guest'}</button>`);
      $('#confirm').addEventListener('click', async () => {
        $('#confirm').disabled = true;
        try { const k = await call('checkin', code); if (k.ok && k.done) { show('ok', 'Checked in', r.name, `Party of ${r.guests}. Welcome!`); loadStats(); } else if (k.ok && k.already) show('warn', 'Already checked in', r.name, 'arrived ' + k.checkedInAt); else show('bad', 'Could not check in', '', k.error || ''); }
        catch (e) { show('bad', 'Network problem', '', 'Please try again.'); }
      });
    } catch (e) { show('bad', 'Network problem', '', 'Could not reach the guest list. Check your internet connection.'); }
  }
  $('#verify').addEventListener('click', () => verify(codeIn.value));
  codeIn.addEventListener('keydown', e => { if (e.key === 'Enter') verify(codeIn.value); });
  $('#scan').addEventListener('click', async () => {
    if (scanning) { stop(); return; }
    if (!('BarcodeDetector' in window)) { show('warn', 'Camera scanning is not available in this browser', '', 'Use the phone\'s normal Camera app to scan the QR code (it opens this page), or type the code.'); return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      video.srcObject = stream; video.hidden = false; await video.play(); scanning = true; $('#scan').textContent = 'Stop camera';
      const det = new BarcodeDetector({ formats: ['qr_code'] });
      (async function loop() { while (scanning) { try { const f = await det.detect(video); if (f.length) { const c = extract(f[0].rawValue); if (c) { stop(); verify(c); break; } } } catch (e) {} await new Promise(r => setTimeout(r, 250)); } })();
    } catch (e) { show('bad', 'Camera blocked', '', 'Allow camera access, or type the code instead.'); }
  });
  function stop() { scanning = false; if (stream) stream.getTracks().forEach(t => t.stop()); video.hidden = true; $('#scan').textContent = 'Scan QR code'; }
  const q = new URLSearchParams(location.search).get('code');
  if (q) { codeIn.value = extract(q); if (pin.value) verify(q); else show('warn', 'Enter the staff PIN', '', 'Then tap Verify.'); }
  if (pin.value) loadStats();
})();
