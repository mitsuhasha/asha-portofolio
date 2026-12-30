/* Asha Portofolio — interactions. Data: config.js, gallery-data.js + assets-data.js (generated). */
(function () {
  'use strict';
  var cfg = window.ASHA_CONFIG || {};
  var items = window.GALLERY_ITEMS || [];
  var illustrations = window.ILLUSTRATIONS || {};
  var icons = window.ICONS || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(t._h); t._h = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* --- Illustration / icon slots: swap in a real file when one exists --- */
  function fillSlot(el, src) {
    if (!src) return;
    var img = document.createElement('img');
    img.src = src; img.alt = ''; img.loading = 'lazy';
    img.onerror = function () { img.remove(); el.classList.remove('has-img'); };
    img.onload = function () { el.classList.add('has-img'); };
    el.textContent = ''; el.appendChild(img);
  }
  $$('[data-slot]').forEach(function (el) { fillSlot(el, illustrations[el.dataset.slot]); });

  /* --- About text + tools --- */
  $('#aboutText').textContent = cfg.aboutText || '';
  var toolList = $('#toolList');
  (cfg.tools || []).forEach(function (name) {
    var li = document.createElement('li'); li.className = 'tool';
    var slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    var slot = document.createElement('span');
    slot.className = 'slot tool-icon'; slot.dataset.label = name; slot.setAttribute('aria-hidden', 'true');
    fillSlot(slot, icons[slug]);
    li.appendChild(slot);
    var label = document.createElement('span'); label.textContent = name; li.appendChild(label);
    toolList.appendChild(li);
  });

  /* --- Terms accordion (built from config.js) --- */
  var acc = $('#accordion');
  (cfg.terms || []).forEach(function (term, i) {
    var wrap = document.createElement('div'); wrap.className = 'acc-item';
    var panelId = 'acc-panel-' + i;
    var head = document.createElement('button');
    head.type = 'button'; head.className = 'acc-head';
    head.setAttribute('aria-expanded', 'false'); head.setAttribute('aria-controls', panelId);
    head.innerHTML = '<span></span><span class="acc-icon" aria-hidden="true">+</span>';
    head.firstChild.textContent = term.title;
    var panel = document.createElement('div');
    panel.className = 'acc-panel'; panel.id = panelId; panel.setAttribute('role', 'region');
    var inner = document.createElement('div');
    var p = document.createElement('p'); p.textContent = term.body; inner.appendChild(p);
    panel.appendChild(inner);
    head.addEventListener('click', function () {
      var open = wrap.classList.toggle('open');
      head.setAttribute('aria-expanded', String(open));
      head.querySelector('.acc-icon').textContent = open ? '−' : '+';
    });
    wrap.appendChild(head); wrap.appendChild(panel); acc.appendChild(wrap);
  });

  /* --- Contact (links driven by config.js) --- */
  var emailBtn = $('#emailBtn');
  if (cfg.email) emailBtn.href = 'mailto:' + cfg.email;
  var discordBtn = $('#discordBtn');
  if (cfg.discordUrl) {
    discordBtn.href = cfg.discordUrl;
    discordBtn.target = '_blank';
    discordBtn.rel = 'noopener noreferrer';
  }

  /* --- Gallery --- */
  var grid = $('#galleryGrid');
  var currentFilter = 'all';

  function buildArt(item, idx) {
    var fig = document.createElement('figure');
    fig.className = 'art' + (item.src ? ' is-real' : '');
    fig.dataset.category = item.category;
    var frame = document.createElement(item.src ? 'button' : 'div');
    frame.className = 'art-frame';
    if (!item.src) frame.style.aspectRatio = item.ratio || '4 / 3'; /* real art keeps its natural aspect ratio */
    if (item.src) {
      frame.type = 'button';
      frame.setAttribute('aria-label', 'View ' + item.title + ' full size');
      var img = document.createElement('img');
      img.src = item.src; img.alt = item.title; img.loading = 'lazy';
      img.onerror = function () { /* missing file → fall back to placeholder look */ frame.replaceChildren(ph()); fig.classList.remove('is-real'); item.src = null; };
      frame.appendChild(img);
      frame.addEventListener('click', function () { openLightbox(idx); });
    } else {
      frame.appendChild(ph());
    }
    function ph() {
      var d = document.createElement('div');
      d.className = 'art-ph' + (idx % 2 ? ' blue' : '');
      d.innerHTML = '<span class="ph-num">' + (item.n || '') + '</span><span>Placeholder — drop art in<br>assets/gallery/' + item.category + '/</span>';
      return d;
    }
    var cap = document.createElement('figcaption');
    cap.className = 'art-caption'; cap.textContent = item.title;
    fig.appendChild(frame); fig.appendChild(cap);
    return fig;
  }

  function columnCount() {
    var w = window.innerWidth;
    return w >= 1000 ? 4 : w >= 700 ? 3 : 2;
  }
  var lastCols = 0;
  function renderGallery() {
    grid.textContent = '';
    var visible = items.filter(function (it) { return currentFilter === 'all' || it.category === currentFilter; });
    var cols = columnCount(); lastCols = cols;
    var colEls = [];
    for (var c = 0; c < cols; c++) {
      var col = document.createElement('div'); col.className = 'masonry-col';
      grid.appendChild(col); colEls.push(col);
    }
    /* round-robin → first row reads 01 02 03 04 like the reference, heights still vary */
    visible.forEach(function (it, i) { colEls[i % cols].appendChild(buildArt(it, items.indexOf(it))); });
    $('#galleryEmpty').hidden = visible.length > 0;
  }
  renderGallery();
  var resizeT;
  window.addEventListener('resize', function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { if (columnCount() !== lastCols) renderGallery(); }, 150);
  });

  /* Filters */
  $$('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      $$('.filter').forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('is-active'); btn.setAttribute('aria-selected', 'true');
      currentFilter = btn.dataset.filter;
      renderGallery();
    });
  });

  /* --- Lightbox (real artwork only) --- */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbStage = $('#lbStage');
  var lbIndex = -1, lastFocus = null, zoom = 1;

  function visibleReal() {
    return items.filter(function (it) { return it.src && (currentFilter === 'all' || it.category === currentFilter); });
  }
  function applyZoom() {
    lbImg.style.transform = 'scale(' + zoom + ')';
    lbStage.classList.toggle('zoomed', zoom > 1);
  }
  function show(i) {
    var list = visibleReal(); if (!list.length) return;
    lbIndex = (i + list.length) % list.length;
    var it = list[lbIndex];
    var src = lbImg.src;
    lbImg.src = it.src; lbImg.alt = it.title;
    if (src !== lbImg.src) { /* GIFs restart by resetting src */ }
    $('#lbTitle').textContent = it.title;
    $('#lbCount').textContent = (lbIndex + 1) + ' / ' + list.length;
    zoom = 1; applyZoom();
    $('#lbPrev').disabled = $('#lbNext').disabled = list.length < 2;
  }
  function openLightbox(globalIdx) {
    var list = visibleReal();
    var pos = list.indexOf(items[globalIdx]);
    if (pos < 0) return;
    lastFocus = document.activeElement;
    lb.hidden = false; document.body.style.overflow = 'hidden';
    show(pos); $('#lbClose').focus();
  }
  function closeLightbox() {
    lb.hidden = true; document.body.style.overflow = '';
    lbImg.src = ''; zoom = 1; applyZoom();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', function () { show(lbIndex - 1); });
  $('#lbNext').addEventListener('click', function () { show(lbIndex + 1); });
  $('#lbZoomIn').addEventListener('click', function () { zoom = Math.min(3, zoom + 0.25); applyZoom(); });
  $('#lbZoomOut').addEventListener('click', function () { zoom = Math.max(1, zoom - 0.25); applyZoom(); });
  $('#lbZoomReset').addEventListener('click', function () { zoom = 1; applyZoom(); });
  lbImg.addEventListener('click', function () { zoom = zoom > 1 ? 1 : 1.75; applyZoom(); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') show(lbIndex - 1);
    else if (e.key === 'ArrowRight') show(lbIndex + 1);
  });
  /* Swipe */
  var touchX = null;
  lb.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null || zoom > 1) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) show(dx < 0 ? lbIndex + 1 : lbIndex - 1);
    touchX = null;
  }, { passive: true });

  /* --- Active nav section --- */
  var navMap = {};
  $$('.main-nav a').forEach(function (a) { navMap[a.dataset.nav] = a; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          $$('.main-nav a').forEach(function (a) { a.classList.remove('is-active'); });
          var a = navMap[en.target.id]; if (a) a.classList.add('is-active');
        }
      });
    }, { rootMargin: '-38% 0px -52% 0px' });
    ['home', 'gallery', 'about', 'terms', 'contact'].forEach(function (id) {
      var s = document.getElementById(id); if (s) io.observe(s);
    });
  }
})();
