/* 아쉐레이 ASHREI BOOKS — 스위스 그리드 매거진 스크립트
   - books.js(ASHREI_BOOKS)로 서지 테이블·예정작 프리뷰를 자동 렌더링
   - 1강 미리보기 모달·글자 크기·인덱스 이동 */
(function () {
  'use strict';

  var BOOKS = (window.ASHREI_BOOKS || []).slice().sort(function (a, b) {
    return (a.volume || 0) - (b.volume || 0);
  });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function isHtml(s) { return /<br\s*\/?>/i.test(s || ''); }

  function actionHtml(a) {
    if (a.type === 'preview') {
      return '<button class="btn btn-black btn-sq" type="button" data-open-preview>' + esc(a.label) + '</button>';
    }
    var cls = a.style === 'line' ? 'btn-outline' : 'btn-black';
    var ext = a.external ? ' target="_blank" rel="noopener"' : '';
    return '<a class="btn ' + cls + ' btn-sq" href="' + esc(a.href) + '"' + ext + '>' + esc(a.label) + '</a>';
  }

  function editionRow(b) {
    var tagCls = b.status === 'available' ? 'tag-red' : (b.status === 'upcoming' ? 'tag-line' : 'tag-mute');
    var mark = b.status === 'available' ? '●' : (b.status === 'upcoming' ? '○' : '■');
    var actions = (b.actions || []).map(actionHtml).join('');
    return (
      '<article class="cat-row" id="book-vol' + b.volume + '" role="row">' +
        '<div class="cat-no" aria-hidden="true">' + pad2(b.volume) + '</div>' +
        '<div class="cat-cover">' +
          '<img src="' + esc(b.cover) + '" width="1000" height="1480" alt="' + esc(b.coverAlt) + '" loading="lazy">' +
          (b.coverNote ? '<span class="cover-note">' + esc(b.coverNote) + '</span>' : '') +
        '</div>' +
        '<div class="cat-bib">' +
          '<p class="cat-en">' + esc(b.original) + '</p>' +
          '<h3>' + esc(b.title) + '</h3>' +
          (b.subtitle ? '<p class="cat-sub">' + esc(b.subtitle) + '</p>' : '') +
          '<p class="cat-by">' + esc(b.author) + ' (' + esc(b.authorEn) + ') 지음 · ' + esc(b.translator) + ' 옮김</p>' +
        '</div>' +
        '<div class="cat-cell"><span class="m-lbl">판형</span>' + esc(b.format) +
          (b.sourceNote ? '<small>' + esc(b.sourceNote) + '</small>' : '') + '</div>' +
        '<div class="cat-cell"><span class="m-lbl">정가</span>' + esc(b.price) +
          (b.priceNote ? '<small>' + (isHtml(b.priceNote) ? b.priceNote : esc(b.priceNote)) + '</small>' : '') + '</div>' +
        '<div class="cat-cell"><span class="m-lbl">상태</span>' +
          '<span class="tag ' + tagCls + '">' + mark + ' ' + esc(b.statusLabel) + '</span>' +
          (b.statusNote ? '<small>' + b.statusNote + '</small>' : '') + '</div>' +
        '<div class="cat-act">' + actions + '</div>' +
      '</article>'
    );
  }

  function previewCard(b) {
    return (
      '<article class="up-card" id="book-vol' + b.volume + '">' +
        '<p class="up-en">' + esc(b.original) + '</p>' +
        '<div class="up-top">' +
          '<span class="up-no" aria-hidden="true">' + pad2(b.volume) + '</span>' +
          '<span class="tag tag-mute">■ ' + esc(b.statusLabel) + '</span>' +
        '</div>' +
        '<h4>' + esc(b.title) + '</h4>' +
        '<p class="up-by">' + esc(b.author) + ' (' + esc(b.authorEn) + ') 지음 · ' + esc(b.translator) + ' 옮김</p>' +
        (b.note ? '<p class="up-note">' + esc(b.note) + '</p>' : '') +
      '</article>'
    );
  }

  var rowsBox = document.getElementById('catalogRows');
  var upBox = document.getElementById('upcomingGrid');
  var upBand = document.getElementById('upcoming');

  if (rowsBox) {
    var editions = BOOKS.filter(function (b) { return b.tier !== 'preview' && b.cover; });
    rowsBox.innerHTML = editions.map(editionRow).join('');
  }
  if (upBox && upBand) {
    var previews = BOOKS.filter(function (b) { return b.tier === 'preview' || !b.cover; });
    if (previews.length) {
      upBox.innerHTML = previews.map(previewCard).join('');
    } else {
      upBand.hidden = true;
    }
  }

  /* ── 1강 미리보기 모달 ─────────────────────────────── */
  var modal = document.getElementById('previewModal');
  var reader = document.getElementById('reader');
  var scrollBox = document.getElementById('modalScroll');
  var lastFocus = null;
  var fontSizes = [15, 17, 19, 21, 24];
  var fontIdx = 1;

  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (scrollBox) scrollBox.scrollTop = 0;
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-open-preview]')) { openModal(); return; }
    if (t.closest('[data-close-modal]')) { closeModal(); return; }
    if (modal && t === modal) { closeModal(); return; }
    var go = t.closest('[data-goto]');
    if (go) {
      var target = document.getElementById(go.getAttribute('data-goto'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeModal();
  });

  function applyFont() {
    if (reader) reader.style.fontSize = fontSizes[fontIdx] + 'px';
  }
  var up = document.getElementById('fontUp');
  var down = document.getElementById('fontDown');
  if (up) up.addEventListener('click', function () {
    fontIdx = Math.min(fontSizes.length - 1, fontIdx + 1); applyFont();
  });
  if (down) down.addEventListener('click', function () {
    fontIdx = Math.max(0, fontIdx - 1); applyFont();
  });
  applyFont();
})();
