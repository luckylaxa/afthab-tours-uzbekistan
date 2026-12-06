/* Let's Go Uzbek! landing page motion. Vanilla JS, no libraries.
   Every piece of content is in the HTML; this file only adds motion. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* 1. Split headings into words for the blur-in reveal */
  function splitWords(root) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var parts = child.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            var s = document.createElement('span');
            s.className = 'w';
            s.style.setProperty('--i', i++);
            s.textContent = p;
            frag.appendChild(s);
          });
          child.parentNode.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    })(root);
  }
  document.querySelectorAll('[data-split]').forEach(splitWords);

  /* 2. Reveal on scroll */
  var revealEls = document.querySelectorAll('[data-reveal], [data-split]');
  if (hasIO && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* 3. Count-up numbers */
  var counters = document.querySelectorAll('[data-count]');
  function runCount(el) {
    var end = parseInt(el.getAttribute('data-count'), 10), start = null, dur = 1400;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = '0';
    requestAnimationFrame(step);
  }
  if (hasIO && !reduce) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* 4. Scroll-linked effects: progress bar, photo tilt, timeline fill, image parallax */
  var bar = document.querySelector('.progress');
  var nav = document.querySelector('.nav');
  var lastY = -1; /* read on the first frame, so the script never forces an early page layout */
  var poster = document.querySelector('.poster');
  var timeline = document.querySelector('.timeline');
  var fill = document.querySelector('.timeline-fill');
  var medias = document.querySelectorAll('.day-media img');
  var sec = document.getElementById('itinerary');
  var hz = document.querySelector('.hz');
  var days = timeline ? timeline.querySelectorAll('.day') : [];
  var tlBus = document.querySelector('.tl-bus');
  var road = document.querySelector('.road');
  var roadBus = document.querySelector('.road-bus');
  var stops = document.querySelectorAll('.stop');
  var items = timeline ? timeline.querySelectorAll('.day, .stopcard') : [];
  var hzOn = false, hzMax = 0, hzRate = 0.85, centers = [], dayC = [], scImgs = [], startX = 0;

  var glance = document.getElementById('glance');
  var quick = false, lastW = 0, lastH = 0;

  /* Pin the itinerary and slide the days and their places sideways, on phones and desktops,
     only when every day fits the screen (a day may drop to a slim photo strip to fit) */
  function overflows(d) { return d.scrollHeight > d.clientHeight + 2; }
  function setupHz() {
    if (!sec || !hz || days.length < 2) return;
    sec.classList.remove('hz-on');
    hz.style.height = '';
    timeline.style.transform = '';
    for (var a = 0; a < days.length; a++) days[a].classList.remove('compact');
    hzOn = false;
    lastW = window.innerWidth; lastH = window.innerHeight;
    if (quick || reduce || window.innerWidth < 320 || window.innerHeight < 560) return;
    sec.classList.add('hz-on');
    /* Read every day first, then write, so the browser lays the page out twice at most */
    var tight = [], i;
    for (i = 0; i < days.length; i++) days[i].classList.add('in');
    for (i = 0; i < days.length; i++) if (overflows(days[i])) tight.push(days[i]);
    for (i = 0; i < tight.length; i++) tight[i].classList.add('compact');
    for (i = 0; i < tight.length; i++) {
      if (overflows(tight[i])) { sec.classList.remove('hz-on'); for (var b = 0; b < days.length; b++) days[b].classList.remove('compact'); return; }
    }
    items = Array.prototype.filter.call(timeline.querySelectorAll('.day, .stopcard'), function (el) { return el.offsetWidth > 0; });
    centers = []; dayC = []; scImgs = [];
    for (var j = 0; j < items.length; j++) {
      var c = items[j].offsetLeft + items[j].offsetWidth / 2;
      centers.push(c);
      if (items[j].classList.contains("day")) dayC.push(c);
      var im = items[j].querySelector('.sc-media img');
      if (im) scImgs.push([j, im]);
    }
    hzMax = centers[centers.length - 1] - centers[0];
    /* The first card starts flush with the page container, then later cards glide to the centre */
    var head = sec.querySelector('.section-head') || sec.querySelector('.wrap');
    var hl = head ? head.getBoundingClientRect().left + parseFloat(getComputedStyle(head).paddingLeft || 0) : 0;
    startX = Math.min(hl + items[0].offsetWidth / 2, window.innerWidth / 2);
    /* On phones and tablets the in-tour Quick view button lines up with the container's left edge */
    var qb = sec.querySelector('.hz-quick');
    if (qb) { if (window.innerWidth < 1100) { qb.style.left = Math.round(hl) + 'px'; qb.style.right = 'auto'; } else { qb.style.left = ''; qb.style.right = ''; } }
    hz.style.height = (window.innerHeight + hzMax * hzRate) + 'px';
    hzOn = true;
  }

  /* Scroll tour or quick view of all five days; the choice is remembered on this device only */
  function setView(v, jump) {
    quick = v === 'quick';
    if (hz) hz.hidden = quick;
    if (glance) glance.hidden = !quick;
    document.querySelectorAll('.vs-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === v)); });
    try { localStorage.setItem('itinView', v); } catch (e) {}
    setupHz(); requestTick();
    var sw = document.querySelector('.view-switch');
    if (jump && sw) window.scrollTo({ top: sw.getBoundingClientRect().top + window.scrollY - 96, behavior: 'instant' });
  }
  document.querySelectorAll('[data-view]').forEach(function (b) {
    b.addEventListener('click', function () { setView(b.getAttribute('data-view'), b.classList.contains('hz-quick')); });
  });
  /* Hide the in-tour Quick view button while the main view switch is on screen, so it never shows twice */
  var vsw = document.querySelector('.view-switch'), qbtn = document.querySelector('.hz-quick');
  if (vsw && qbtn && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var show = !en[0].isIntersecting;
      qbtn.classList.toggle('is-hidden', !show);
      qbtn.tabIndex = show ? 0 : -1;
      if (show) qbtn.removeAttribute('aria-hidden'); else qbtn.setAttribute('aria-hidden', 'true');
    }).observe(vsw);
  }
  try { if (localStorage.getItem('itinView') === 'quick') { quick = true; if (hz) hz.hidden = true; if (glance) glance.hidden = false;
    document.querySelectorAll('.vs-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === 'quick')); }); } } catch (e) {}

  var ticking = false;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function onScroll() {
    ticking = false;
    var vh = window.innerHeight;
    var doc = document.documentElement;
    var max = doc.scrollHeight - vh;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';

    /* Hide the top menu while scrolling down, show it again on scroll up or near the top */
    if (nav) {
      var y = Math.max(window.scrollY, 0);
      if (lastY < 0) lastY = y;
      if (y < 80 || nav.contains(document.activeElement)) nav.classList.remove('nav-hidden');
      else if (y > lastY + 6) nav.classList.add('nav-hidden');
      else if (y < lastY - 6) nav.classList.remove('nav-hidden');
      if (Math.abs(y - lastY) > 6 || y < 80) lastY = y;
    }
    if (reduce) return;

    if (poster) {
      var r = poster.getBoundingClientRect();
      var p = clamp((vh - r.top) / (vh * 0.75), 0, 1);
      poster.style.setProperty('--tilt', ((1 - p) * 10).toFixed(2) + 'deg');
      poster.style.setProperty('--scale', (0.94 + p * 0.06).toFixed(3));
    }
    /* Nothing below touches the itinerary until it is set up, so it is never laid out early */
    if (!hzReady) return;
    if (hzOn) {
      var hp = clamp(-hz.getBoundingClientRect().top / (hzMax * hzRate), 0, 1);
      var t = centers[0] + hp * hzMax;
      var vw = window.innerWidth;
      var ramp = centers.length > 1 ? centers[1] - centers[0] : 1;
      var fx = startX + (vw / 2 - startX) * clamp((t - centers[0]) / ramp, 0, 1);
      timeline.style.transform = 'translate3d(' + (fx - t).toFixed(1) + 'px,0,0)';
      var best = 0;
      for (var k = 1; k < centers.length; k++) if (Math.abs(centers[k] - t) < Math.abs(centers[best] - t)) best = k;
      for (var q = 0; q < items.length; q++) items[q].classList.toggle('is-active', q === best);
      /* Which day the bus is in: day n sits exactly on stop n of the road */
      var pos = 0;
      for (var g = 0; g < dayC.length - 1; g++) {
        if (t >= dayC[g]) pos = g + clamp((t - dayC[g]) / (dayC[g + 1] - dayC[g]), 0, 1);
      }
      var rp = pos / (dayC.length - 1);
      for (var m = 0; m < stops.length; m++) stops[m].classList.toggle('on', pos >= m - 0.02);
      if (road && roadBus) {
        road.style.setProperty('--rp', rp.toFixed(4));
        roadBus.style.setProperty('--bx', (rp * road.clientWidth).toFixed(1) + 'px');
        road.style.setProperty('--spin', ((t - centers[0]) * 0.8).toFixed(0) + 'deg');
      }
      for (var z = 0; z < scImgs.length; z++) {
        var dx = centers[scImgs[z][0]] - t;
        if (Math.abs(dx) < vw) scImgs[z][1].style.setProperty('--px', (dx * -0.06).toFixed(1) + 'px');
      }
    } else if (timeline && fill) {
      var tr = timeline.getBoundingClientRect();
      var tp = clamp((vh * 0.55 - tr.top) / tr.height, 0, 1);
      fill.style.height = (tp * 100).toFixed(2) + '%';
      if (tlBus) {
        tlBus.style.top = (8 + tp * (tr.height - 16)).toFixed(1) + 'px';
        tlBus.style.setProperty('--spin', (tp * tr.height * 2.2).toFixed(0) + 'deg');
      }
    }
    medias.forEach(function (img) {
      var box = img.parentNode.getBoundingClientRect();
      if (box.bottom < 0 || box.top > vh) return;
      var c = (box.top + box.height / 2 - vh / 2) / vh;
      img.style.setProperty('--py', (c * -36).toFixed(1) + 'px');
    });
  }
  function requestTick() { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }
  window.addEventListener('scroll', requestTick, { passive: true });
  if (nav) nav.addEventListener('focusin', function () { nav.classList.remove('nav-hidden'); });
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      /* Phone browsers resize slightly when the address bar shows or hides: ignore that */
      if (!hzReady || (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 160)) return;
      setupHz(); requestTick();
    }, 150);
  });
  /* Measure the tour once, as it nears the screen and after the fonts are in (they change text widths),
     so the page does none of this work while it first loads */
  var hzReady = false;
  function initHz() {
    if (hzReady) return; hzReady = true;
    if (!sec) return;
    /* If the tour is already above the screen (a jump to a later section), keep the view still while it changes height */
    var root = document.documentElement, next = sec.nextElementSibling;
    var above = sec.getBoundingClientRect().bottom < 0, y0 = next ? next.getBoundingClientRect().top : 0;
    root.style.overflowAnchor = 'none';
    sec.classList.add('hz-ready');
    setupHz();
    if (above && next) {
      var d = next.getBoundingClientRect().top - y0;
      if (Math.abs(d) > 1) window.scrollTo({ top: window.scrollY + d, behavior: 'instant' });
    }
    root.style.overflowAnchor = '';
    requestTick();
  }
  function whenFonts(fn) { if (document.fonts && document.fonts.ready) document.fonts.ready.then(fn); else fn(); }
  if (sec && hasIO) {
    var hio = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { hio.disconnect(); whenFonts(initHz); }
    }, { rootMargin: '1200px 0px' });
    hio.observe(sec);
  } else {
    window.addEventListener('load', initHz);
  }
  requestTick();

  /* 5. Curved 3D photo ring: auto-moves, drag or swipe to explore */
  var ring = document.querySelector('[data-ring]');
  if (ring) {
    var cards = Array.prototype.slice.call(ring.querySelectorAll('.ring-card'));
    var n = cards.length, offset = 0, speed = reduce ? 0 : 34, last = 0;
    var visible = !hasIO, hover = false, drag = null;
    var cw = 0, half = 1;
    /* Card and ring sizes are read only on start and resize, never inside the animation frame */
    function measure() { cw = cards[0].offsetWidth; half = ring.clientWidth / 2 || 1; }

    function layout() {
      var pitch = cw + 18, L = n * pitch;
      cards.forEach(function (card, i) {
        var x = ((i * pitch - offset) % L + L) % L;
        if (x > L / 2) x -= L;
        var norm = x / half;
        var a = clamp(norm, -1.8, 1.8);
        var z = Math.abs(a) * Math.min(110, half * 0.3);
        var rot = -a * (half < 300 ? 24 : 30);
        var op = clamp(1.6 - Math.abs(norm) * 0.55, 0, 1);
        card.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,' + z.toFixed(1) + 'px) rotateY(' + rot.toFixed(2) + 'deg)';
        card.style.opacity = op.toFixed(3);
        card.style.zIndex = String(100 - Math.round(Math.abs(norm) * 10));
      });
    }

    function frame(t) {
      var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      if (visible && !drag && !hover) offset += speed * dt;
      if (visible) layout();
      requestAnimationFrame(frame);
    }

    /* The ring is measured and started only when it nears the screen, so it costs nothing while the page loads */
    var started = false;
    function start() { if (started) return; started = true; ring.classList.add('on'); measure(); layout(); requestAnimationFrame(frame); }
    if (hasIO) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) start(); }, { rootMargin: '600px 0px' }).observe(ring);
    }
    ring.addEventListener('mouseenter', function () { hover = true; });
    ring.addEventListener('mouseleave', function () { hover = false; });
    ring.addEventListener('pointerdown', function (e) {
      drag = { x: e.clientX, o: offset, id: e.pointerId };
      ring.classList.add('dragging');
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      offset = drag.o - (e.clientX - drag.x) * 1.2;
    });
    function endDrag() { drag = null; ring.classList.remove('dragging'); }
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', function () { if (started) { measure(); layout(); } });

    if (!hasIO) start();
  }

  /* 5b. Gallery arrows (swipe works on its own) */
  var gal = document.querySelector('[data-gallery]');
  if (gal) {
    var track = gal.querySelector('.gallery-track');
    var btns = gal.querySelectorAll('.g-btn');
    var update = function () {
      var max = track.scrollWidth - track.clientWidth - 2;
      btns[0].disabled = track.scrollLeft <= 2;
      btns[1].disabled = track.scrollLeft >= max;
    };
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var card = track.querySelector('.g-card');
        var step = card ? card.getBoundingClientRect().width + 14 : track.clientWidth * 0.8;
        track.scrollBy({ left: step * parseInt(b.getAttribute('data-dir'), 10), behavior: reduce ? 'auto' : 'smooth' });
      });
    });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    /* The gallery starts at its first photo; it is measured only once someone scrolls or resizes it */
    btns[0].disabled = true; btns[1].disabled = false;
  }

  /* 6. Dark / light theme switch (choice is remembered on this device only) */
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    if (metaTheme) metaTheme.setAttribute('content', t === 'light' ? '#FFFFFF' : '#121112');
    if (toggle) toggle.setAttribute('aria-label', t === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  }
  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* 7. Sticky WhatsApp bar shows once the hero button scrolls away */
  var cta = document.getElementById('main-cta');
  var sticky = document.getElementById('sticky');
  if (sticky) {
    var link = sticky.querySelector('a');
    var setBar = function (show) {
      sticky.classList.toggle('show', show);
      sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
      link.tabIndex = show ? 0 : -1;
    };
    if (cta && hasIO) {
      setBar(false);
      new IntersectionObserver(function (entries) {
        var e = entries[0];
        setBar(!e.isIntersecting && e.boundingClientRect.top < 0);
      }).observe(cta);
    } else {
      setBar(true);
    }
  }
})();
