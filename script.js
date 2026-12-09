/* Rantau UK demo site — vanilla JS, no dependencies.
   Nothing typed into the forms is sent or stored anywhere. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Fast first paint, exact anchor jumps ----------
     styles.css skips rendering sections below the fold (content-visibility: auto),
     so the first paint only lays out the hero. Their real heights are unknown until
     they are rendered, which would make anchor links land in the wrong place.
     So render everything as soon as the visitor first scrolls, taps, clicks or presses
     a key, or arrives on a #link. Doing it on the first scroll means sections never
     change height under a finger that is about to tap something further down. */
  const renderAll = () => document.documentElement.classList.add('cv-off');
  if (location.hash) renderAll();
  ['pointerdown', 'keydown'].forEach((type) =>
    window.addEventListener(type, renderAll, { once: true, capture: true, passive: true }));
  window.addEventListener('scroll', () => requestAnimationFrame(renderAll), { once: true, passive: true });
  // After load, render the remaining sections one at a time while the browser is idle,
  // so full-page screenshots and quick scrolls never meet an unrendered section.
  // One section per idle period keeps every piece of work small (no long tasks).
  const pending = $$('main > .section, .site-footer');
  const renderNext = () => {
    const next = pending.shift();
    if (!next) {
      // everything is laid out: fetch the lazy festival photos too, so they are ready before anyone scrolls there
      $$('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
      return;
    }
    next.classList.add('is-rendered');
    requestIdleCallback(renderNext, { timeout: 2000 });
  };
  window.addEventListener('load', () => {
    if ('requestIdleCallback' in window) setTimeout(() => requestIdleCallback(renderNext, { timeout: 2000 }), 1000);
    else setTimeout(renderAll, 1500);
  });
  window.addEventListener('hashchange', renderAll);

  /* ---------- Header: scrolled state, mobile menu ---------- */
  const header = $('.site-header');
  const nav = $('#site-nav');
  const toggle = $('.nav-toggle');
  const toTop = $('.to-top');

  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
    toggle.querySelector('.visually-hidden').textContent = open ? 'Close menu' : 'Open menu';
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !header.contains(e.target)) setMenu(false);
  });

  /* ---------- Scroll-linked: header shadow, back-to-top, timeline thread ---------- */
  let ticking = false;
  let lastY = window.scrollY;
  const roomy = window.matchMedia('(min-width: 1280px)'); // wide screens have a margin for the button; smaller ones tuck it away while you read down

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    toTop.classList.toggle('is-visible', y > window.innerHeight * 1.2);
    const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 160;
    if (Math.abs(y - lastY) > 6) { toTop.classList.toggle('is-tucked', !roomy.matches && y > lastY && !nearEnd); lastY = y; }
    if (nearEnd) toTop.classList.remove('is-tucked');

    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll spy for nav ---------- */
  const navLinks = $$('.site-nav a');
  const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Countdown to gates opening (UK time, BST = UTC+1) ---------- */
  const target = Date.parse('2027-06-12T11:00:00+01:00');
  const cd = $('[data-countdown]');
  if (cd) {
    const parts = { d: $('[data-cd="d"]', cd), h: $('[data-cd="h"]', cd), m: $('[data-cd="m"]', cd), s: $('[data-cd="s"]', cd) };
    const pad = (n) => String(n).padStart(2, '0');
    let ticked = false;
    // split-flap: a digit tile flips down whenever its number changes
    const setFlip = (el, value) => {
      const v = String(value);
      if (el.textContent === v) return;
      el.textContent = v;
      if (ticked && !reduceMotion && el.animate) {
        el.animate([{ transform: 'perspective(260px) rotateX(-88deg)' }, { transform: 'perspective(260px) rotateX(0)' }],
          { duration: 380, easing: 'cubic-bezier(.3,1.4,.5,1)' });
      }
    };
    const tick = () => {
      let diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      setFlip(parts.d, d);
      setFlip(parts.h, pad(h));
      setFlip(parts.m, pad(m));
      setFlip(parts.s, pad(s));
      ticked = true;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Passport stamps thunk in as they scroll into view ---------- */
  const visas = $$('.visa');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const stampObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const i = visas.indexOf(entry.target) % 4;
        setTimeout(() => entry.target.classList.add('is-stamped'), i * 120);
        stampObserver.unobserve(entry.target);
      });
    }, { threshold: 0.45 });
    visas.forEach((v) => stampObserver.observe(v));
  } else {
    visas.forEach((v) => v.classList.add('is-stamped'));
  }

  /* ---------- Reveal sections as they scroll in ----------
     Set up on the first scroll, not at load: the hero is never revealed, so nothing
     needs it before then, and it keeps this work out of the page-load window. */
  const setupReveal = () => {
    const groups = '.section-title, .section-lede, .sub-title, .stamps-row > li, .board, .uk-map, .passport, .vm-item, .commit > li, .value, .pass, .fest-stats, .snap, .stall, .map-fig, .prog, .tk, .pitch, .postcard, .env, .envelope-big, .contact-list';
    const items = $$(groups).filter((el) => !el.closest('.hero'));
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => {
      // stagger siblings in the same grid, a little
      el.style.setProperty('--d', [...el.parentElement.children].indexOf(el) % 4);
      el.classList.add('reveal');
      revealer.observe(el);
    });
  };
  if ('IntersectionObserver' in window && !reduceMotion) {
    window.addEventListener('scroll', setupReveal, { once: true, passive: true });
  }

  /* ---------- Programme day tabs on phones (WAI-ARIA tabs pattern) ---------- */
  const tabs = $$('[role="tab"]');
  const selectTab = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      // a class, not [hidden]: on wider screens CSS shows both days side by side
      $('#' + t.getAttribute('aria-controls')).classList.toggle('is-active', on);
    });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next); next.focus(); }
    });
  });

  /* ---------- Committee on phones: 4 officers first, the rest on request ---------- */
  const passes = $('#passes');
  const passesToggle = $('.passes-toggle');
  if (passes && passesToggle) {
    passesToggle.hidden = false; // CSS only shows it on phones
    passesToggle.addEventListener('click', () => {
      const open = !passes.classList.contains('is-expanded');
      passes.classList.toggle('is-expanded', open);
      passesToggle.setAttribute('aria-expanded', String(open));
      passesToggle.textContent = open ? 'Show fewer' : 'Show all 8 committee members';
      if (open) $('.pass-more h3', passes).scrollIntoView({ block: 'nearest' });
      else passes.scrollIntoView({ block: 'start' });
    });
  }

  /* ---------- Add to calendar (.ics generated in the browser) ---------- */
  const icsBtn = $('[data-ics]');
  if (icsBtn) {
    icsBtn.addEventListener('click', () => {
      const ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rantau UK demo//Festival Rantau//EN', 'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        'UID:festival-rantau-2027@rantau-uk.example',
        'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''),
        'DTSTART;VALUE=DATE:20270612',
        'DTEND;VALUE=DATE:20270614',
        'SUMMARY:Festival Rantau 2027 (demo)',
        'LOCATION:Riverside Fields\\, London (fictional venue)',
        'DESCRIPTION:11:00–21:00 both days (UK time). Demo content — fictional organisation created for the WEB \'26 hackathon.',
        'END:VEVENT', 'END:VCALENDAR'
      ].join('\r\n');
      const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: 'festival-rantau-2027.ics' });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  /* ---------- Mock forms in a <dialog> ---------- */
  const modal = $('#modal');
  const body = $('#modal-body');
  let lastTrigger = null;
  const money = (n) => '£' + n.toLocaleString('en-GB');

  const openForm = (type, opts = {}) => {
    const tpl = $('#tpl-' + type);
    if (!tpl) return;
    body.replaceChildren(tpl.content.cloneNode(true));
    const form = $('form', body);
    if (type === 'tickets') setupTickets(form, opts.ticket);
    form.addEventListener('submit', (e) => onSubmit(e, form, type));
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.body.classList.add('modal-open');
    const first = form.querySelector('input:not([type="hidden"]):not([type="number"]), select, textarea');
    if (first && type !== 'tickets') first.focus();
  };

  const closeModal = () => {
    if (modal.open) modal.close();
  };
  modal.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    body.replaceChildren();
    if (lastTrigger) lastTrigger.focus();
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('[data-close]')) closeModal();
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-form]');
    if (!trigger) return;
    lastTrigger = trigger;
    openForm(trigger.dataset.form, { ticket: trigger.dataset.ticket });
  });

  function setupTickets(form, preset) {
    const rows = $$('.qty', form);
    const totalEl = $('[data-total]', form);
    const update = () => {
      let total = 0;
      rows.forEach((row) => {
        const input = $('input', row);
        let v = parseInt(input.value, 10);
        if (Number.isNaN(v) || v < 0) v = 0;
        if (v > 10) v = 10;
        input.value = v;
        row.classList.toggle('is-picked', v > 0);
        total += v * Number(row.dataset.price);
      });
      totalEl.textContent = money(total);
      $('[data-error]', form).hidden = true;
    };
    rows.forEach((row) => {
      const input = $('input', row);
      $$('[data-step]', row).forEach((b) => b.addEventListener('click', () => {
        input.value = (parseInt(input.value, 10) || 0) + Number(b.dataset.step);
        update();
      }));
      input.addEventListener('input', update);
    });
    if (preset) {
      const input = form.elements[preset];
      if (input) input.value = 1;
    }
    update();
  }

  function onSubmit(e, form, type) {
    e.preventDefault();
    const data = new FormData(form);
    const vars = {};
    data.forEach((v, k) => { vars[k] = String(v).trim(); });
    const fullName = vars.name;
    if (vars.name) vars.name = vars.name.split(/\s+/)[0];

    if (type === 'tickets') {
      const picked = $$('.qty', form)
        .map((row) => ({ label: row.dataset.label, n: parseInt($('input', row).value, 10) || 0, price: Number(row.dataset.price) }))
        .filter((r) => r.n > 0);
      if (!picked.length) {
        const err = $('[data-error]', form);
        err.hidden = false;
        $('.stepper button[data-step="1"]', form).focus();
        return;
      }
      form.reset(); // nothing is kept
      showTicket(fullName || 'Friend', picked);
      return;
    }

    const message = form.dataset.success.replace(/\{(\w+)\}/g, (_, k) => vars[k] || 'friend');
    // what the visitor picked, as they saw it (radio and select labels, not their codes)
    const shown = {};
    [...form.elements].forEach((el) => {
      if (!el.name) return;
      if (el.type === 'radio') { if (el.checked) shown[el.name] = el.parentElement.textContent.trim(); }
      else if (el.tagName === 'SELECT') shown[el.name] = (el.options[el.selectedIndex] || {}).text || '';
      else if (el.type !== 'checkbox') shown[el.name] = el.value.trim();
    });
    form.reset(); // nothing is kept
    body.replaceChildren($('#tpl-success').content.cloneNode(true));
    const look = SUCCESS[type];
    if (look) {
      $('.success', body).classList.add('has-card');
      $('.success .modal-title', body).textContent = look.title;
      $('.success .modal-title', body).after(buildCard(type, look, shown));
    }
    $('.success-msg', body).textContent = message;
    $('.success [data-close]', body).focus({ preventScroll: true });
    modal.scrollTop = 0; // show the card from the top, even on short screens
  }

  /* Each form ends on its own keepsake card, filled in with what the visitor entered */
  const SUCCESS = {
    join: { icon: 'i-people', title: 'Welcome aboard!', card: 'Membership card', nameLabel: 'Member', nameField: 'name', stamp: 'Welcome',
      fields: [['Chapter', 'chapter'], ['Joining as', 'as'], ['Member since', () => String(new Date().getFullYear())]] },
    volunteer: { icon: 'i-support', title: "You're on the crew!", card: 'Volunteer pass', nameLabel: 'Volunteer', nameField: 'name', stamp: 'Crew',
      fields: [['Role', 'help'], ['Chapter', 'chapter'], ['Festival dates', (s) => (s.help === 'Festival crew' ? 'Sat 12 – Sun 13 June 2027' : ''), true]] },
    stall: { icon: 'i-tent', title: 'Application sent', card: 'Stall application', nameLabel: 'Stall', nameField: 'stall', stamp: 'Received',
      fields: [['Stall holder', 'name'], ['Type', 'type'], ['State', 'state'], ['Selling', 'desc', true]] },
    affiliate: { icon: 'i-connect', title: 'Request sent', card: 'Affiliation request', nameLabel: 'Association', nameField: 'assoc', stamp: 'Received',
      fields: [['Group', 'type'], ['Town or city', 'city']] },
    partner: { icon: 'i-hall', title: 'Enquiry sent', card: 'Partnership enquiry', nameLabel: 'Organisation', nameField: 'org', stamp: 'Sent',
      fields: [['Contact', 'name'], ['Interested in', 'interest', true]] },
  };

  function buildCard(type, look, shown) {
    const el = (tag, cls, text) => {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    };
    const icon = (id, cls) => {
      const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('aria-hidden', 'true');
      if (cls) s.setAttribute('class', cls);
      const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      u.setAttribute('href', '#' + id);
      s.append(u);
      return s;
    };
    const card = el('div', 'kp kp-' + type);
    if (type === 'stall') { const a = el('span', 'awning'); a.setAttribute('aria-hidden', 'true'); card.append(a); }
    const head = el('div', 'kp-head');
    const words = el('span', 'kp-words');
    words.append(el('span', 'kp-kicker', 'Rantau UK'), el('span', 'kp-title', look.card));
    head.append(icon(look.icon), words);
    const inner = el('div', 'kp-body');
    if (type === 'join') inner.append(icon('i-hibiscus', 'kp-mark'));
    inner.append(el('p', 'kp-label', look.nameLabel), el('p', 'kp-name', shown[look.nameField] || 'Friend'));
    const list = el('dl', 'kp-fields');
    look.fields.forEach(([label, key, wide]) => {
      const value = typeof key === 'function' ? key(shown) : shown[key];
      if (!value) return;
      const row = el('div', wide ? 'wide' : '');
      row.append(el('dt', '', label), el('dd', '', value));
      list.append(row);
    });
    const stamp = el('span', 'kp-stamp', look.stamp);
    stamp.setAttribute('aria-hidden', 'true');
    inner.append(list, stamp);
    card.append(head, inner);
    return card;
  }

  /* Tickets: show a festival e-ticket with every line, the total and the event details */
  function showTicket(name, picked) {
    body.replaceChildren($('#tpl-ticket-success').content.cloneNode(true));
    $('[data-et-name]', body).textContent = name;
    const list = $('[data-et-lines]', body);
    picked.forEach((r) => {
      const li = document.createElement('li');
      const qty = Object.assign(document.createElement('span'), { className: 'et-qty', textContent: r.n + '×' });
      const label = Object.assign(document.createElement('span'), { className: 'et-type', textContent: r.label });
      const amount = Object.assign(document.createElement('span'), { className: 'et-amt', textContent: r.price ? money(r.n * r.price) : 'Free' });
      li.append(qty, label, amount);
      list.append(li);
    });
    const people = picked.reduce((t, r) => t + r.n, 0);
    $('[data-et-total]', body).textContent = money(picked.reduce((t, r) => t + r.n * r.price, 0));
    $('[data-et-count]', body).textContent = people + (people === 1 ? ' ticket' : ' tickets');
    $('.success [data-close]', body).focus({ preventScroll: true });
    modal.scrollTop = 0; // show the card from the top, even on short screens
  }

  /* =========================================================
     Creative layer. Nothing here adds or hides content: it only
     decorates what is already on the page, and every motion
     respects prefers-reduced-motion.
     ========================================================= */
  const svgNS = 'http://www.w3.org/2000/svg';
  const hasIO = 'IntersectionObserver' in window;

  /* ---------- Scroll journey + passport visibility (one rAF per scroll) ---------- */
  const journey = $('.journey');
  const plane = journey && $('.journey-plane', journey);
  const trail = journey && $('.journey-trail', journey);
  const pw = $('[data-passport]');
  let travel = 0;
  const measureJourney = () => { if (journey) travel = journey.clientWidth - plane.getBoundingClientRect().width; };
  const onJourney = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (journey) {
      plane.style.transform = `translateX(${(p * travel).toFixed(1)}px)`;
      trail.style.transform = `scaleX(${p.toFixed(4)})`;
    }
  };
  let journeyTick = false;
  window.addEventListener('scroll', () => {
    if (!journeyTick) { journeyTick = true; requestAnimationFrame(() => { onJourney(); journeyTick = false; }); }
  }, { passive: true });
  window.addEventListener('resize', () => { measureJourney(); onJourney(); }, { passive: true });
  measureJourney(); onJourney();

  /* ---------- Rantau passport: a stamp for each of the five main sections ---------- */
  if (pw && hasIO) {
    const btn = $('.pw-btn', pw);
    const panel = $('.pw-panel', pw);
    const toast = $('[data-pw-toast]', pw);
    const stops = $$('.pw-stops li', pw);
    const got = new Set();
    let toastTimer;
    const say = (msg, ms) => {
      toast.textContent = msg;
      toast.classList.add('is-on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('is-on'), ms || 2200);
    };
    const confetti = () => {
      if (reduceMotion) return;
      const from = $('.pw-book', pw).getBoundingClientRect();
      const burst = Object.assign(document.createElement('div'), { className: 'pw-burst' });
      burst.setAttribute('aria-hidden', 'true');
      document.body.append(burst);
      setTimeout(() => burst.remove(), 1600);
      const colours = ['#B4182D', '#F5C400', '#2A3A8C', '#1F7A5A', '#FFFFFF'];
      for (let i = 0; i < 22; i++) {
        const c = document.createElement('span');
        const a = Math.PI * (0.08 + Math.random() * 0.84); // spray down out of the header
        const dist = 90 + Math.random() * 140;
        c.className = 'pw-confetti';
        c.style.background = colours[i % colours.length];
        c.style.setProperty('--x', (Math.cos(a) * dist).toFixed(0) + 'px');
        c.style.setProperty('--y', (Math.sin(a) * dist).toFixed(0) + 'px');
        c.style.setProperty('--rot', (Math.random() * 720 - 360).toFixed(0) + 'deg');
        c.style.animationDelay = (Math.random() * 120).toFixed(0) + 'ms';
        c.style.left = (from.left + from.width / 2).toFixed(0) + 'px';
        c.style.top = (from.top + from.height / 2).toFixed(0) + 'px';
        burst.append(c);
      }
    };
    const setOpen = (open) => { panel.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
    const stamp = (id) => {
      if (got.has(id)) return;
      const li = stops.find((l) => l.dataset.stop === id);
      if (!li) return;
      got.add(id);
      li.classList.add('is-stamped');
      $('.pw-state', li).textContent = 'Stamped';
      $('[data-pw-count]', pw).textContent = got.size;
      $('[data-pw-sr]', pw).textContent = got.size;
      if (!reduceMotion) {
        $('.pw-book', pw).animate([{ transform: 'none' }, { transform: 'scale(1.3) rotate(-10deg)' }, { transform: 'none' }],
          { duration: 520, easing: 'cubic-bezier(.3,1.6,.5,1)' });
      }
      if (got.size === stops.length) {
        pw.classList.add('is-complete');
        say('Passport complete! You visited all five stops.', 3800);
        confetti();
      } else {
        say(`Stamped: ${$('.pw-name', li).textContent} (${got.size}/${stops.length})`);
      }
    };
    const stopIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) stamp(e.target.id); });
    }, { rootMargin: '-35% 0px -55% 0px' });
    stops.forEach((l) => { const s = document.getElementById(l.dataset.stop); if (s) stopIO.observe(s); });
    btn.addEventListener('click', () => setOpen(panel.hidden));
    panel.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { setOpen(false); btn.focus(); } });
    document.addEventListener('click', (e) => { if (!panel.hidden && !pw.contains(e.target)) setOpen(false); });
  }

  /* ---------- Departures board + chapter map ---------- */
  const board = $('.board');
  const ukMap = $('.uk-map');
  if (board && ukMap) {
    const rows = $$('.board-row', board);
    const groups = [...ukMap.children].filter((n) => n.tagName.toLowerCase() === 'g');
    const routes = [...groups[0].querySelectorAll('path')]; // London to chapters 2–7, in order
    const pins = groups.slice(1);                              // chapters 1–7, in order
    pins.forEach((p) => p.classList.add('ukm-pin'));
    routes.forEach((r) => r.classList.add('ukm-route'));

    // a little plane flies along a route from London
    const flyTo = (route) => {
      if (reduceMotion || !route || !route.getTotalLength) return;
      const g = document.createElementNS(svgNS, 'g');
      const use = document.createElementNS(svgNS, 'use');
      g.setAttribute('class', 'ukm-plane');
      use.setAttribute('href', '#i-plane');
      ['width', 'height'].forEach((k) => use.setAttribute(k, '22'));
      ['x', 'y'].forEach((k) => use.setAttribute(k, '-11'));
      g.append(use);
      ukMap.append(g);
      const len = route.getTotalLength();
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / 950);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const at = Math.max(1, e * len);
        const p = route.getPointAtLength(at);
        const q = route.getPointAtLength(at - 1);
        const angle = Math.atan2(p.y - q.y, p.x - q.x) * 180 / Math.PI;
        g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
        if (k < 1) requestAnimationFrame(step);
        else setTimeout(() => g.remove(), 250);
      };
      requestAnimationFrame(step);
    };

    let current = -1;
    const light = (i, fly) => {
      rows.forEach((r, j) => r.classList.toggle('is-on', j === i));
      pins.forEach((p, j) => p.classList.toggle('is-on', j === i || (i > 0 && j === 0)));
      routes.forEach((r, j) => {
        const on = j === i - 1;
        if (on && !r.classList.contains('is-on')) r.setAttribute('pathLength', '100');
        if (!on) r.removeAttribute('pathLength');
        r.classList.toggle('is-on', on);
      });
      if (fly !== false && i > 0 && i !== current) flyTo(routes[i - 1]);
      current = i;
    };
    const unlight = () => light(-1, false);
    rows.forEach((row, i) => {
      row.tabIndex = 0;
      row.addEventListener('pointerenter', () => light(i));
      row.addEventListener('focus', () => light(i));
      row.addEventListener('click', () => light(i));
    });
    board.addEventListener('pointerleave', unlight);
    board.addEventListener('focusout', (e) => { if (!board.contains(e.relatedTarget)) unlight(); });
    pins.forEach((p, i) => {
      p.style.cursor = 'pointer';
      p.addEventListener('pointerenter', () => light(i));
      p.addEventListener('click', () => light(i));
    });
    ukMap.addEventListener('pointerleave', unlight);

    // split-flap: the chapter names shuffle into place, and as each row lands a plane flies to that chapter
    const CHARS = 'ABCDEFGHIJKLMNOPRSTUVWY';
    const splitRow = (el) => {
      const text = el.textContent;
      const sr = Object.assign(document.createElement('span'), { className: 'visually-hidden', textContent: text });
      const shown = document.createElement('span');
      shown.setAttribute('aria-hidden', 'true');
      const letters = [];
      text.split(' ').forEach((word, wi) => {
        if (wi) shown.append(' ');
        const w = Object.assign(document.createElement('span'), { className: 'fw' });
        [...word].forEach((ch) => {
          const l = Object.assign(document.createElement('span'), { className: 'fl', textContent: ch });
          l.dataset.ch = ch;
          w.append(l);
          letters.push(l);
        });
        shown.append(w);
      });
      el.replaceChildren(sr, shown);
      return letters;
    };
    const runBoard = () => {
      const perRow = rows.map((r) => splitRow($('.flap-text', r)));
      const all = perRow.flat();
      const widths = all.map((l) => l.getBoundingClientRect().width); // read all first…
      all.forEach((l, k) => { l.style.width = widths[k] + 'px'; });   // …then write, so the row never jiggles
      const jobs = [];
      perRow.forEach((letters, ri) => letters.forEach((l, li) => {
        const start = ri * 230 + li * 26;
        jobs.push({ l, start, end: start + 420, shuffle: /[A-Z]/i.test(l.dataset.ch) });
      }));
      const rowEnds = perRow.map((letters, ri) => ri * 230 + (letters.length - 1) * 26 + 420);
      const landed = new Set();
      const t0 = performance.now();
      let lastSwap = 0;
      const step = (now) => {
        const t = now - t0;
        const swap = now - lastSwap > 85;
        if (swap) lastSwap = now;
        let busy = false;
        jobs.forEach((job) => {
          if (job.done) return;
          if (t >= job.end) {
            job.l.textContent = job.l.dataset.ch;
            job.done = true;
            job.l.animate([{ transform: 'perspective(160px) rotateX(-80deg)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.3,1.4,.5,1)' });
            return;
          }
          busy = true;
          if (job.shuffle && t >= job.start && swap) job.l.textContent = CHARS[(Math.random() * CHARS.length) | 0];
        });
        rowEnds.forEach((end, ri) => { if (t >= end && !landed.has(ri)) { landed.add(ri); light(ri); } });
        if (busy) { requestAnimationFrame(step); return; }
        all.forEach((l) => { l.style.width = ''; }); // back to natural widths, so resizing the window later is safe
        setTimeout(() => { if (!board.matches(':hover') && !board.contains(document.activeElement)) unlight(); }, 1100);
      };
      requestAnimationFrame(step);
    };
    if (!reduceMotion && hasIO) {
      const boardIO = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { boardIO.disconnect(); runBoard(); }
      }, { threshold: 0.4 });
      boardIO.observe(board);
    }
  }

  /* ---------- Festival: day turns to night as the Pasar Malam opens (programme, 18:00) ---------- */
  const fest = $('.festival');
  const prog = $('#programme');
  if (fest && prog && hasIO) {
    // string lights over the programme and a moon: absolutely positioned, so nothing on the page moves
    const lights = document.createElement('div');
    lights.className = 'lights';
    lights.setAttribute('aria-hidden', 'true');
    const wire = document.createElementNS(svgNS, 'svg');
    wire.setAttribute('class', 'lights-wire');
    wire.setAttribute('viewBox', '0 0 100 20');
    wire.setAttribute('preserveAspectRatio', 'none');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M0 1Q25 19 50 1Q75 19 100 1');
    wire.append(path);
    lights.append(wire);
    const count = window.innerWidth < 640 ? 12 : 20;
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) / count;
      const u = (x * 2) % 1;                    // position within one of the two sags
      const y = 1 + 9 * (1 - Math.pow(2 * u - 1, 2)); // the same curve as the wire
      const b = document.createElement('span');
      b.className = 'bulb b' + (i % 4);
      b.style.left = (x * 100).toFixed(2) + '%';
      b.style.top = (y / 20 * 100).toFixed(2) + '%';
      b.style.setProperty('--tw', ((i * 0.43) % 1.8).toFixed(2) + 's');
      lights.append(b);
    }
    const moon = document.createElement('div');
    moon.className = 'fest-moon';
    moon.setAttribute('aria-hidden', 'true');
    prog.append(lights, moon);
    new IntersectionObserver(([e]) => {
      fest.classList.toggle('is-night', e.isIntersecting || e.boundingClientRect.top < 0);
    }, { rootMargin: '0px 0px -45% 0px' }).observe(prog);
  }

  /* ---------- Hero: "Two homes, one sky", a flight from sunny KL to London at night ----------
     The plane is the control: drag it along its route (or tap it, or use the arrow keys) to fly from
     KUL to LON. It banks as you swing it and changes colour with the sky. As it flies, the day turns to night:
     the sun sets through a warm dusk, stars come out, the moon rises, windows light up in both
     skylines, and the hero text turns light so it stays readable. Clouds and birds drift a little
     with the pointer. Everything here is decoration (aria-hidden); the scene only changes opacity
     and transforms, and it follows the scroll directly (no easing) for prefers-reduced-motion. */
  const hero = $('.hero');
  const scene = $('.hero-scene');
  if (hero && scene) {
    const arcSvg = $('.flight-arc', scene);
    const arcPath = $('.flight-route', arcSvg);
    const trail = $('.flight-trail', arcSvg);
    let trailLen = 0;
    const jet = $('.flight-plane', scene);
    const kl = $('.skyline-kl', scene);
    const ldn = $('.skyline-ldn', scene);
    const tagKul = $('.tag-kul', scene);
    const tagLon = $('.tag-lon', scene);
    const clouds = $('.clouds', scene);
    const birds = $('.birds', scene);
    const handle = $('.jet-handle', hero);
    const hint = handle && $('.jet-hint', handle);
    let bank = 0; // extra roll, in degrees, while the plane is swung left and right

    // night versions of both skylines and the sea, cross-faded in as the sky darkens; buildings get lit windows
    [kl, ldn, $('.sea', scene)].forEach((el) => {
      const night = el.cloneNode(true);
      night.classList.add('is-night-layer');
      night.querySelectorAll('.sk-back rect, .sk-front > path:not([class]), .sk-front > rect').forEach((b) => {
        if (b.tagName.toLowerCase() === 'rect' && Number(b.getAttribute('height')) <= 8) return; // not the ground strip or skybridge
        const lit = b.cloneNode(false);
        lit.setAttribute('class', 'win');
        b.after(lit);
      });
      el.after(night);
    });

    let route = [];
    let lengths = [0];
    let total = 0;
    let startY = 0;
    let heroH = 1;
    let heroW = 1;
    const pointAt = (dist) => {
      let i = 1;
      while (i < route.length - 1 && lengths[i] < dist) i++;
      const p = route[i - 1];
      const q = route[i];
      const k = (dist - lengths[i - 1]) / ((lengths[i] - lengths[i - 1]) || 1);
      return { x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k, a: Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI };
    };

    // measure the scene: the route from the KL towers to Big Ben, and where the KUL / LON tags sit
    const layout = () => {
      const H = hero.getBoundingClientRect();
      const W = H.width;
      const Ht = H.height;
      const a = kl.getBoundingClientRect();
      const b = ldn.getBoundingClientRect();
      const A = { x: a.left - H.left + a.width * 0.342, y: a.top - H.top - 10 };                 // above the twin towers
      const B = { x: b.left - H.left + b.width * (122 / 560), y: b.top - H.top + b.height * 0.02 - 10 }; // above Big Ben
      // one graceful arc from KUL to LON, like a route on an airline map. Its highest point stays in the
      // open sky below the hero content, so it never crosses the text, the cards or the postcards.
      const grid = $('.hero-grid').getBoundingClientRect();
      const peak = Math.min(A.y - 36, grid.bottom - H.top + 26); // room for the plane to pass under the content
      const C = { x: (A.x + B.x) / 2, y: 2 * peak - (A.y + B.y) / 2 };
      route = [];
      for (let i = 0; i <= 80; i++) {
        const t = i / 80;
        const u = 1 - t;
        route.push({ x: u * u * A.x + 2 * u * t * C.x + t * t * B.x, y: u * u * A.y + 2 * u * t * C.y + t * t * B.y });
      }
      lengths = [0];
      for (let i = 1; i < route.length; i++) lengths.push(lengths[i - 1] + Math.hypot(route[i].x - route[i - 1].x, route[i].y - route[i - 1].y));
      total = lengths[lengths.length - 1];
      startY = A.y;
      heroH = Ht;
      heroW = W;
      arcSvg.setAttribute('viewBox', `0 0 ${W.toFixed(0)} ${Ht.toFixed(0)}`);
      const d = `M${A.x.toFixed(1)} ${A.y.toFixed(1)}Q${C.x.toFixed(1)} ${C.y.toFixed(1)} ${B.x.toFixed(1)} ${B.y.toFixed(1)}`;
      arcPath.setAttribute('d', d);
      trail.setAttribute('d', d);
      trailLen = trail.getTotalLength();
      trail.style.strokeDasharray = `${trailLen.toFixed(1)} ${trailLen.toFixed(1)}`;
      const hzTop = $('.horizon', scene).getBoundingClientRect().top - H.top; // the tags sit inside the horizon box
      tagKul.style.left = A.x + 'px'; tagKul.style.top = (A.y - hzTop + 2) + 'px';
      tagLon.style.left = B.x + 'px'; tagLon.style.top = (B.y - hzTop + 2) + 'px';
      scene.classList.add('is-placed');
    };

    // the plane changes colour with the sky: navy by day, coral at dusk, warm gold at night
    const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
    const NAVY = [11, 16, 51];
    const CORAL = [226, 84, 70];
    const GOLD = [255, 214, 107];
    const planeColour = (p) => {
      const c = p < 0.5 ? mix(NAVY, CORAL, p / 0.5) : mix(CORAL, GOLD, (p - 0.5) / 0.5);
      return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
    };
    // set opacity on just the layers that change (each is its own compositor layer), so a scroll frame
    // never restyles or repaints the whole scene
    const skyDusk = $('.sky-dusk', scene);
    const skyNight = $('.sky-night', scene);
    const stars = $('.sky-stars', scene);
    const sun = $('.sky-body', scene);
    const moon = $('.sky-moon', scene);
    const nightLayers = [...scene.querySelectorAll('.is-night-layer')];
    const paint = (p) => {
      const dusk = Math.max(0, 1 - Math.abs(p * 2 - 1) * 1.3); // peaks halfway
      skyDusk.style.opacity = dusk.toFixed(3);
      skyNight.style.opacity = p.toFixed(3);
      stars.style.opacity = Math.max(0, (p - 0.55) / 0.45).toFixed(3);
      sun.style.transform = 'translateY(' + (p * 380).toFixed(1) + 'px)';
      sun.style.opacity = Math.max(0, 1 - p * 1.25).toFixed(3);
      sun.style.setProperty('--dusk', dusk.toFixed(3));
      moon.style.translate = '0 ' + ((1 - p) * 260).toFixed(1) + 'px';
      moon.style.opacity = Math.max(0, (p - 0.35) / 0.65).toFixed(3);
      if (trailLen) trail.style.strokeDashoffset = (trailLen * (1 - (0.06 + p * 0.86))).toFixed(1);
      scene.classList.toggle('is-landed', p > 0.97);
      clouds.style.opacity = (1 - p * 0.62).toFixed(3);
      birds.style.opacity = (1 - p).toFixed(3);
      nightLayers.forEach((el) => { el.style.opacity = p.toFixed(3); });
      hero.classList.toggle('is-dark', p > 0.45);
      scene.classList.toggle('is-night-on', p > 0.5);
      if (total > 0) {
        const pt = pointAt(total * (0.06 + p * 0.86));
        const s = 0.8 + Math.min(0.45, Math.max(0, (startY - pt.y) / heroH) * 0.8); // a little bigger as it climbs
        jet.style.transform = `translate(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px) rotate(${(pt.a + bank).toFixed(1)}deg) scale(${s.toFixed(2)})`;
        jet.style.opacity = '1';
        jet.style.color = planeColour(p);
        if (handle) {
          handle.style.transform = `translate(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px)`;
          handle.classList.toggle('is-right', pt.x > heroW * 0.6);
          const v = Math.round(p * 100);
          if (handle.getAttribute('aria-valuenow') !== String(v)) {
            handle.setAttribute('aria-valuenow', String(v));
            handle.setAttribute('aria-valuetext', p < 0.3 ? 'Daytime, leaving Kuala Lumpur' : p < 0.7 ? 'Dusk, over the sea' : p < 0.97 ? 'Night, nearly in London' : 'Night, landed in London');
          }
        }
      }
    };
    // one animation loop: follows a drag, eases key presses, plays a full flight when the plane is tapped
    let target = 0;
    let shown = 0;
    let dragging = false;
    let flight = null;
    let running = false;
    const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
    const tick = (now) => {
      if (flight) {
        const k = Math.min(1, (now - flight.start) / flight.dur);
        const e = easeInOut(k);
        target = shown = flight.from + (flight.to - flight.from) * e;
        bank *= 0.9; // settle any swing
        if (k === 1) { flight = null; landedHint(); }
      } else {
        shown = reduceMotion || Math.abs(target - shown) < 0.001 ? target : shown + (target - shown) * (dragging ? 0.3 : 0.14);
        bank *= dragging ? 0.92 : 0.86;
      }
      if (Math.abs(bank) < 0.2) bank = 0;
      paint(shown);
      if (flight || shown !== target || bank !== 0 || dragging) requestAnimationFrame(tick);
      else running = false;
    };
    const run = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
    const flyTo = (to) => {
      if (reduceMotion) { flight = null; target = to; shown = to; paint(shown); landedHint(); return; }
      flight = { from: shown, to, start: performance.now(), dur: 900 + 1900 * Math.abs(to - shown) };
      run();
    };

    layout();
    paint(shown);
    window.addEventListener('load', () => { layout(); paint(shown); }); // fonts and late layout can move the skylines
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { layout(); paint(shown); }, 150);
    }, { passive: true });

    // drag the plane along the route, swing it left and right, or tap it to fly all the way
    function landedHint() {
      if (hint) hint.textContent = shown > 0.5 ? 'Fly me home to KL' : 'Drag me to London';
    }
    if (handle) {
      // the route runs left to right, so the pointer's x picks the point on it
      const pAtX = (x) => {
        let i = 0;
        while (i < route.length - 1 && route[i + 1].x < x) i++;
        const d = lengths[i] / (total || 1);
        return Math.min(1, Math.max(0, (d - 0.06) / 0.86));
      };
      let startX = 0;
      let lastX = 0;
      let moved = false;
      const used = () => handle.classList.add('is-used');
      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        handle.setPointerCapture(e.pointerId);
        startX = lastX = e.clientX;
        moved = false;
        flight = null;
        used();
      });
      handle.addEventListener('pointermove', (e) => {
        if (!handle.hasPointerCapture(e.pointerId)) return;
        if (!moved && Math.abs(e.clientX - startX) < 5) return;
        moved = true;
        dragging = true;
        hero.classList.add('is-flying');
        const H = hero.getBoundingClientRect();
        target = pAtX(e.clientX - H.left);
        bank = Math.max(-28, Math.min(28, bank + (e.clientX - lastX) * 0.9)); // tilt into the swing
        lastX = e.clientX;
        run();
      });
      const release = (e) => {
        if (!handle.hasPointerCapture(e.pointerId)) return;
        handle.releasePointerCapture(e.pointerId);
        hero.classList.remove('is-flying');
        if (!moved) flyTo(shown < 0.5 ? 1 : 0); // a tap flies the whole way
        dragging = false;
        landedHint();
        run();
      };
      handle.addEventListener('pointerup', release);
      handle.addEventListener('pointercancel', release);
      handle.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05, PageUp: 0.2, PageDown: -0.2 }[e.key];
        if (step !== undefined) { flight = null; target = Math.min(1, Math.max(0, target + step)); bank = step > 0 ? -10 : 10; run(); }
        else if (e.key === 'Home') flyTo(0);
        else if (e.key === 'End') flyTo(1);
        else if (e.key === 'Enter' || e.key === ' ') flyTo(shown < 0.5 ? 1 : 0);
        else return;
        e.preventDefault();
        used();
        landedHint();
      });
    }
    // the hero fills the screen, so its height follows the viewport: re-measure the route as soon as it changes size
    if (window.ResizeObserver) {
      let lastH = 0;
      new ResizeObserver(() => {
        const h = hero.offsetHeight;
        if (h === lastH) return;
        lastH = h;
        requestAnimationFrame(() => { layout(); paint(shown); });
      }).observe(hero);
    }

    // pause the clouds, birds, waves and the London Eye while the hero is off screen
    if (hasIO) new IntersectionObserver(([e]) => scene.classList.toggle('is-paused', !e.isIntersecting)).observe(hero);

    // clouds and birds drift a little with the pointer (depth), easing via a CSS transition
    if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let queued = false;
      let px = 0;
      let py = 0;
      hero.addEventListener('pointermove', (e) => {
        px = e.clientX / window.innerWidth - 0.5;
        py = e.clientY / window.innerHeight - 0.5;
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          clouds.style.translate = `${(-px * 36).toFixed(1)}px ${(-py * 14).toFixed(1)}px`;
          birds.style.translate = `${(-px * 20).toFixed(1)}px ${(-py * 10).toFixed(1)}px`;
          queued = false;
        });
      }, { passive: true });
      hero.addEventListener('pointerleave', () => { clouds.style.translate = ''; birds.style.translate = ''; });
    }
  }

  /* ---------- Hero: postcards tilt toward the pointer ---------- */
  const heroArt = $('.hero-art');
  if (hero && heroArt && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let tilt = false;
    let px = 0;
    let py = 0;
    hero.addEventListener('pointermove', (e) => {
      px = e.clientX / window.innerWidth - 0.5;
      py = e.clientY / window.innerHeight - 0.5;
      if (tilt) return;
      tilt = true;
      requestAnimationFrame(() => {
        heroArt.style.transform = `perspective(1100px) rotateY(${(px * 9).toFixed(2)}deg) rotateX(${(-py * 7).toFixed(2)}deg)`;
        tilt = false;
      });
    });
    hero.addEventListener('pointerleave', () => { heroArt.style.transform = ''; });
  }

  /* ---------- Member postcards: a postmark thumps on as each one arrives ---------- */
  const postcards = $$('.postcard');
  if (reduceMotion || !hasIO) postcards.forEach((c) => c.classList.add('is-posted'));
  else {
    const postIO = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-posted'); postIO.unobserve(e.target); }
    }), { threshold: 0.55 });
    postcards.forEach((c) => postIO.observe(c));
  }

  /* ---------- Festival map: the key and the numbered pins light each other ---------- */
  const vmap = $('.venue-map');
  const keyItems = $$('.map-key li');
  if (vmap && keyItems.length) {
    const label = (el) => (el ? el.textContent.trim() : '');
    const vpins = [...vmap.children].filter((n) => n.tagName.toLowerCase() === 'g' && !n.hasAttribute('transform') && n.querySelector('circle') && n.querySelector('text'));
    vpins.forEach((g) => g.classList.add('vm-pin'));
    const ring = document.createElementNS(svgNS, 'circle');
    ring.setAttribute('class', 'vm-ring');
    ring.setAttribute('r', '21');
    const pinFor = (li) => vpins.find((g) => label(g.querySelector('text')) === label($('.mk', li)));
    const show = (li) => {
      keyItems.forEach((k) => k.classList.toggle('is-on', k === li));
      vpins.forEach((g) => g.classList.remove('is-on'));
      const g = li && pinFor(li);
      if (!g) { ring.remove(); return; }
      const c = g.querySelector('circle');
      g.classList.add('is-on');
      ring.setAttribute('cx', c.getAttribute('cx'));
      ring.setAttribute('cy', c.getAttribute('cy'));
      vmap.insertBefore(ring, g);
    };
    keyItems.forEach((li) => {
      li.tabIndex = 0;
      li.addEventListener('pointerenter', () => show(li));
      li.addEventListener('focus', () => show(li));
      li.addEventListener('click', () => show(li));
    });
    $('.map-key').addEventListener('pointerleave', () => show(null));
    $('.map-key').addEventListener('focusout', (e) => { if (!$('.map-key').contains(e.relatedTarget)) show(null); });
    vpins.forEach((g) => {
      const li = keyItems.find((k) => label($('.mk', k)) === label(g.querySelector('text')));
      g.addEventListener('pointerenter', () => show(li));
      g.addEventListener('click', () => show(li));
    });
    vmap.addEventListener('pointerleave', () => show(null));
  }

  /* A word shuffles through letters and lands on its final text, like a split-flap board */
  const flapTo = (el, text) => {
    if (reduceMotion) { el.textContent = text; return; }
    const letters = 'ABCDEFGHIJKLMNOPRSTUVWY';
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 750);
      const settled = Math.floor(k * text.length);
      el.textContent = text.slice(0, settled) + [...text.slice(settled)].map((c) => (c === ' ' ? ' ' : letters[(Math.random() * letters.length) | 0])).join('');
      if (k < 1) setTimeout(() => requestAnimationFrame(step), 55);
      else el.textContent = text;
    };
    requestAnimationFrame(step);
  };

  /* ---------- Committee: each boarding pass flies its route, is scanned, then stamped BOARDED ---------- */
  const passList = $$('.pass');
  if (passList.length) {
    const ready = (pass) => {
      const svg = $('.route2-plane', pass);
      if (svg) svg.style.setProperty('--half', Math.max(0, (svg.getBoundingClientRect().width - 22) / 2).toFixed(1) + 'px');
      pass.classList.add('is-ready');
    };
    if (reduceMotion || !hasIO) passList.forEach((p) => { ready(p); p.classList.add('is-boarded'); });
    else {
      const boardIO = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        boardIO.unobserve(e.target);
        ready(e.target);
        requestAnimationFrame(() => requestAnimationFrame(() => e.target.classList.add('is-boarded')));
      }), { threshold: 0.35 });
      passList.forEach((p) => boardIO.observe(p));
    }
    window.addEventListener('resize', () => passList.filter((p) => p.classList.contains('is-ready')).forEach(ready), { passive: true });
  }

  /* ---------- Hero clocks: the time in London now, and back home in Kuala Lumpur ---------- */
  const clockList = $$('.clock');
  if (clockList.length && window.Intl && Intl.DateTimeFormat.prototype.formatToParts) {
    const formats = clockList.map((c) => new Intl.DateTimeFormat('en-GB', { timeZone: c.dataset.tz, hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' }));
    const tickClocks = () => {
      const now = new Date();
      clockList.forEach((c, k) => {
        const t = {};
        formats[k].formatToParts(now).forEach((p) => { if (p.type !== 'literal') t[p.type] = Number(p.value); });
        const h = t.hour % 24;
        $('.ch', c).style.setProperty('--a', ((h % 12) * 30 + t.minute * 0.5).toFixed(1) + 'deg');
        $('.cm', c).style.setProperty('--a', (t.minute * 6 + t.second * 0.1).toFixed(1) + 'deg');
        $('.cs', c).style.setProperty('--a', (t.second * 6) + 'deg');
        const night = h < 6 || h >= 19;
        c.classList.toggle('is-night', night);
        const label = String(h).padStart(2, '0') + ':' + String(t.minute).padStart(2, '0');
        const out = $('[data-clock-time]', c);
        if (out.dataset.shown !== label + night) {
          out.dataset.shown = label + night;
          out.textContent = label;
          out.append(Object.assign(document.createElement('small'), { textContent: night ? 'night' : 'day' }));
        }
      });
    };
    tickClocks();
    setInterval(tickClocks, 1000);
  }

  /* ---------- Footer: the plane lands in London, the board flips to LANDED, the tagline writes itself ---------- */
  const footerEl = $('.site-footer');
  const runway = $('.runway');
  if (footerEl && runway) {
    const jet = $('.runway-plane', runway);
    const status = $('.arr-status');
    const tagline = $('.footer-tag', footerEl);
    const landed = () => {
      footerEl.classList.add('is-landed');
      status.classList.add('is-landed');
      flapTo(status, status.dataset.final);
    };
    if (reduceMotion || !hasIO) landed();
    else {
      jet.classList.add('will-land');
      if (tagline) tagline.classList.add('will-write');
      const landIO = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        landIO.disconnect();
        const W = runway.clientWidth;
        const rest = W - 72; // where the plane stops (its CSS position)
        const flight = jet.animate([
          { transform: `translate(${-(rest + 60)}px, -60px) rotate(16deg)`, opacity: 0, offset: 0 },
          { opacity: 1, offset: 0.12 },
          { transform: `translate(${-(rest - W * 0.3)}px, 0) rotate(6deg)`, opacity: 1, offset: 0.55, easing: 'ease-out' },
          { transform: `translate(${-(rest - W * 0.4)}px, 0) rotate(0deg)`, opacity: 1, offset: 0.66, easing: 'cubic-bezier(.2,.7,.3,1)' },
          { transform: 'translate(0, 0) rotate(0deg)', opacity: 1, offset: 1 }
        ], { duration: 2900, fill: 'forwards' });
        flight.onfinish = landed;
      }, { threshold: 0.6 });
      landIO.observe(runway);
    }
  }

  /* ---------- Vision and mission: highlighter on the vision, wet ink on the mission ---------- */
  const vmBlock = $('.vm');
  if (vmBlock) {
    const mission = $('.vm-mission', vmBlock);
    if (reduceMotion || !hasIO || !mission) vmBlock.classList.add('is-inked');
    else {
      const words = mission.textContent.trim().split(/\s+/);
      mission.textContent = '';
      words.forEach((w, k) => {
        if (k) mission.append(' ');
        const ink = Object.assign(document.createElement('span'), { className: 'ink', textContent: w });
        ink.style.setProperty('--i', k);
        mission.append(ink);
      });
      const inkIO = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { vmBlock.classList.add('is-inked'); inkIO.disconnect(); }
      }, { rootMargin: '0px 0px -25% 0px' });
      inkIO.observe(vmBlock);
    }
  }

  /* Open the right form if someone lands on a deep link like /#apply-stall */
  const deepLinks = { '#apply-stall': 'stall', '#become-member': 'join', '#buy-tickets': 'tickets' };
  if (deepLinks[location.hash]) openForm(deepLinks[location.hash]);
})();
