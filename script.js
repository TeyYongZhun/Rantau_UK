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

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 8);
    toTop.classList.toggle('is-visible', y > window.innerHeight * 1.2);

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
    const tick = () => {
      let diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      parts.d.textContent = d;
      parts.h.textContent = pad(h);
      parts.m.textContent = pad(m);
      parts.s.textContent = pad(s);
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

  /* Open the right form if someone lands on a deep link like /#apply-stall */
  const deepLinks = { '#apply-stall': 'stall', '#become-member': 'join', '#buy-tickets': 'tickets' };
  if (deepLinks[location.hash]) openForm(deepLinks[location.hash]);
})();
