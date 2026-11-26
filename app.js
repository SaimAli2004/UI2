/* Noore — shared site behaviour */
(function () {
  'use strict';

  var CITY_KEY = 'noore-city';

  /* ---------------- helpers ---------------- */
  function fmt(n) { return 'Rs ' + n.toLocaleString('en-PK'); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var toastEl = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }

  /* ---------------- header / footer ---------------- */
  var NAV = [
    { href: 'shop.html', label: 'New In' },
    { href: 'shop.html?c=lawn', label: 'Lawn' },
    { href: 'shop.html?c=formals', label: 'Formals' },
    { href: 'bridal.html', label: 'Bridal' },
    { href: 'shop.html?c=dupatte', label: 'Dupattas' },
    { href: 'about.html', label: 'Our Story' }
  ];

  function pinIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>';
  }

  function buildHeader(active) {
    var links = NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.href === active ? ' class="active"' : '') + '>' + n.label + '</a>';
    }).join('');

    var html =
      '<div class="announce">Free delivery across Pakistan on orders above Rs. 5,000</div>' +
      '<header><div class="wrap nav">' +
        '<nav class="nav-links">' + links + '</nav>' +
        '<a href="index.html" class="brand">Noore</a>' +
        '<div class="nav-tools">' +
          '<button class="loc-btn" id="locBtn" type="button" aria-label="Change delivery city">' + pinIcon() + '<b id="locLabel">Pakistan</b></button>' +
          '<a href="shop.html">Search</a>' +
          '<a href="shop.html">Cart (0)</a>' +
          '<button class="burger" id="burger" type="button" aria-label="Menu"><i></i><i></i><i></i></button>' +
        '</div>' +
      '</div></header>' +
      '<div class="drawer" id="drawer">' +
        '<div class="drawer-top"><span class="brand" style="font-size:1rem">Noore</span>' +
          '<button id="drawerClose" type="button" aria-label="Close" style="font-size:1.2rem">\u2715</button></div>' +
        links +
        '<button class="loc-btn" id="locBtn2" type="button">' + pinIcon() + '<b id="locLabel2">Pakistan</b></button>' +
      '</div>';

    var host = document.getElementById('site-header');
    if (host) host.innerHTML = html;
  }

  function buildFooter() {
    var html =
      '<footer><div class="wrap">' +
        '<div class="foot-grid">' +
          '<div class="foot-col"><h5>Noore</h5><a href="about.html">About Us</a><a href="contact.html">FAQs</a><a href="contact.html">Returns / Exchanges</a><a href="contact.html">Contact Us</a></div>' +
          '<div class="foot-col"><h5>Sign up and save</h5>' +
            '<form class="foot-nl" id="footNl"><input type="email" placeholder="Enter your email" aria-label="Email address" required><button type="submit">Subscribe</button></form></div>' +
          '<div class="foot-col"><h5>Customer service</h5><a href="contact.html">Email</a><a href="contact.html">WhatsApp</a><span>Monday \u2013 Saturday</span></div>' +
          '<div class="foot-col"><h5>Store location</h5><span>Lahore \u2014 Studio</span><span>Karachi</span><a href="bridal.html">Book a bridal appointment</a></div>' +
        '</div>' +
        '<div class="foot-bottom"><span>\u00a9 2026 Noore</span><div class="pay"><span>Cash on Delivery</span><span>Easypaisa</span><span>JazzCash</span></div></div>' +
      '</div></footer>';
    var host = document.getElementById('site-footer');
    if (host) host.innerHTML = html;
  }

  /* ---------------- location gate ---------------- */
  function getCity() {
    try { return localStorage.getItem(CITY_KEY) || ''; } catch (e) { return ''; }
  }
  function setCity(name) {
    try { localStorage.setItem(CITY_KEY, name); } catch (e) {}
    paintCity();
  }
  function paintCity() {
    var c = getCity();
    var label = c ? c : 'Pakistan';
    ['locLabel', 'locLabel2'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = label;
    });
  }

  function buildGate() {
    var list = NOORE_CITIES.map(function (c) {
      return '<button type="button" data-city="' + esc(c.name) + '"><b>' + esc(c.name) + '</b><span>' + esc(c.prov) + '</span></button>';
    }).join('');

    var html =
      '<div class="gate" id="gate" role="dialog" aria-modal="true" aria-label="Choose your delivery city">' +
        '<div class="gate-bg" aria-hidden="true"></div>' +
        '<button class="gate-close" id="gateClose" type="button" aria-label="Close">\u2715</button>' +
        '<div class="gate-box" id="gateBox">' +
          '<div class="gate-logo">NOORE</div>' +
          '<button class="gate-select" id="gateSelect" type="button" aria-haspopup="listbox" aria-expanded="false"><span>Select City</span><i aria-hidden="true"></i></button>' +
          '<div class="gate-drop" id="gateDrop">' +
            '<input class="gate-search" id="gateSearch" type="search" placeholder="Search city\u2026" aria-label="Search cities" autocomplete="off">' +
            '<div class="gate-list" id="gateList" role="listbox">' + list + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var host = document.createElement('div');
    host.innerHTML = html;
    document.body.appendChild(host.firstChild);
  }

  function openGate(force) {
    var gate = document.getElementById('gate');
    if (!gate) return;
    gate.classList.toggle('can-close', !!force);
    gate.classList.add('open');
    document.body.style.overflow = 'hidden';
    toggleList(false);
    var s = document.getElementById('gateSearch');
    if (s) { s.value = ''; filterGate(''); }
  }
  function toggleList(on) {
    var box = document.getElementById('gateBox');
    var btn = document.getElementById('gateSelect');
    if (!box || !btn) return;
    box.classList.toggle('list-open', on);
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) { var s = document.getElementById('gateSearch'); if (s) setTimeout(function () { s.focus(); }, 50); }
  }
  function closeGate() {
    var gate = document.getElementById('gate');
    if (!gate) return;
    gate.classList.remove('open');
    document.body.style.overflow = '';
  }
  function filterGate(q) {
    q = (q || '').toLowerCase().trim();
    $$('#gateList button').forEach(function (b) {
      var t = (b.dataset.city + ' ' + b.querySelector('span').textContent).toLowerCase();
      b.style.display = t.indexOf(q) > -1 ? '' : 'none';
    });
  }

  function wireGate() {
    var gate = document.getElementById('gate');
    if (!gate) return;

    gate.addEventListener('click', function (e) {
      if (e.target === gate && gate.classList.contains('can-close')) closeGate();
    });
    var selBtn = document.getElementById('gateSelect');
    if (selBtn) selBtn.addEventListener('click', function () {
      toggleList(!document.getElementById('gateBox').classList.contains('list-open'));
    });
    var closeBtn = document.getElementById('gateClose');
    if (closeBtn) closeBtn.addEventListener('click', closeGate);

    var search = document.getElementById('gateSearch');
    if (search) search.addEventListener('input', function () { filterGate(this.value); });

    var list = document.getElementById('gateList');
    if (list) list.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-city]');
      if (!b) return;
      setCity(b.dataset.city);
      closeGate();
      toast('Delivery city set to ' + b.dataset.city + ', Pakistan');
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && gate.classList.contains('can-close')) closeGate();
    });

    ['locBtn', 'locBtn2'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () {
        var d = document.getElementById('drawer');
        if (d) d.classList.remove('open');
        openGate(true);
      });
    });
  }

  /* ---------------- drawer ---------------- */
  function wireDrawer() {
    var burger = document.getElementById('burger');
    var drawer = document.getElementById('drawer');
    var close = document.getElementById('drawerClose');
    if (burger && drawer) burger.addEventListener('click', function () { drawer.classList.add('open'); });
    if (close && drawer) close.addEventListener('click', function () { drawer.classList.remove('open'); });
  }

  /* ---------------- product cards ---------------- */
  function tagClass(t) {
    if (t === 'Sale') return 'sale';
    if (t === 'Bridal') return 'bridal';
    return 'new';
  }

  function cardHTML(p) {
    var off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    return '<article class="card">' +
      '<a class="card-media" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
        (off ? '<span class="tag sale">' + off + '% off</span>' : (p.tag ? '<span class="tag ' + tagClass(p.tag) + '">' + esc(p.tag) + '</span>' : '')) +
        '<img src="' + p.img + '" alt="' + esc(p.name) + ' \u2014 ' + esc(p.fabric) + '" loading="lazy">' +
        '<span class="quick" aria-hidden="true">+</span>' +
      '</a>' +
      '<div class="card-body">' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<div class="price">' + (p.old ? '<s>' + fmt(p.old) + '</s>' : '') +
          '<span class="' + (p.old ? 'now' : '') + '">' + fmt(p.price) + '</span></div>' +
        '<div class="fabric">' + esc(p.fabric) + '</div>' +
      '</div></article>';
  }

  function renderGrid(host, items) {
    if (!host) return;
    host.innerHTML = items.map(cardHTML).join('');
  }

  /* ---------------- boot ---------------- */
  function boot() {
    var page = document.body.dataset.page || 'index.html';
    buildHeader(page);
    buildFooter();
    buildGate();
    wireGate();
    wireDrawer();
    paintCity();

    // gate opens on first visit (no city stored yet)
    if (!getCity()) openGate(false);

    // grids
    $$('[data-grid]').forEach(function (host) {
      var mode = host.dataset.grid;
      var items = NOORE_PRODUCTS.slice();
      if (mode === 'new') {
        items = items.filter(function (p) { return p.tag === 'New' || p.tag === 'Sale'; }).slice(0, 8);
      }
      if (mode === 'lawn' || mode === 'formals' || mode === 'dupatte') {
        items = items.filter(function (p) { return p.cats.indexOf(mode) > -1; });
      }
      if (mode === 'bridal') {
        items = items.filter(function (p) {
          return p.cats.indexOf('bridal') > -1 || p.cats.indexOf('formals') > -1;
        });
      }
      renderGrid(host, items);
    });

    // shop filters
    var chips = $$('.chip[data-filter]');
    if (chips.length) {
      var grid = document.getElementById('shopGrid');
      var count = document.getElementById('shopCount');
      function apply(f) {
        var items = f === 'all'
          ? NOORE_PRODUCTS.slice()
          : NOORE_PRODUCTS.filter(function (p) { return p.cats.indexOf(f) > -1; });
        renderGrid(grid, items);
        if (count) count.textContent = items.length + (items.length === 1 ? ' piece' : ' pieces');
        chips.forEach(function (c) { c.classList.toggle('on', c.dataset.filter === f); });
      }
      chips.forEach(function (c) {
        c.addEventListener('click', function () {
          apply(c.dataset.filter);
          var u = new URL(location.href);
          if (c.dataset.filter === 'all') u.searchParams.delete('c');
          else u.searchParams.set('c', c.dataset.filter);
          history.replaceState(null, '', u);
        });
      });
      var start = new URLSearchParams(location.search).get('c') || 'all';
      apply(start);
    }

    // newsletter (demo only)
    var nl = document.getElementById('nlForm');
    if (nl) nl.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = document.getElementById('nlNote');
      if (note) note.textContent = 'Thank you. This is a demo page — your email is not stored or sent anywhere.';
    });

    // footer newsletter (demo only)
    var fnl = document.getElementById('footNl');
    if (fnl) fnl.addEventListener('submit', function (e) {
      e.preventDefault();
      toast('This is a demo page — your email is not stored.');
    });

    // contact form (demo only)
    var cf = document.getElementById('contactForm');
    if (cf) cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = document.getElementById('contactNote');
      if (note) note.textContent = 'Thank you. This is a demo page — your message is not sent anywhere. For a real enquiry, message us on WhatsApp.';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.Noore = { fmt: fmt, toast: toast, products: NOORE_PRODUCTS, cardHTML: cardHTML };
})();
