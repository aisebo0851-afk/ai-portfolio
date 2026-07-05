/* ============================================================
   1. ライトボックス
   ============================================================ */
(function () {
  const lb    = document.getElementById('lb');
  const lbImg = lb.querySelector('img');

  function openLb(src) {
    lbImg.src = src;
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    lb.classList.remove('active');
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  // カードクリックで開く
  document.querySelectorAll('.card[data-full]').forEach(function (card) {
    card.addEventListener('click', function () {
      openLb(card.dataset.full);
    });

    // キーボード操作 (Enter / Space)
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLb(card.dataset.full);
      }
    });
  });

  // 暗幕クリックで閉じる
  lb.addEventListener('click', function (e) {
    if (e.target === lb) {
      closeLb();
    }
  });

  // Escape キーで閉じる
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb.classList.contains('active')) {
      closeLb();
    }
  });
})();

/* ============================================================
   2. スクロール出現 (IntersectionObserver)
   ============================================================ */
(function () {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade').forEach(function (el) {
    observer.observe(el);
  });
})();

/* ============================================================
   3. スムーススクロール
   ============================================================ */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
})();
