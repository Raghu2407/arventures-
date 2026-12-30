/* ==========================================================================
   A R Ventures — Shared Interactions
   ========================================================================== */

(function () {
  var PHONE = '918317469922';

  function waUrl(message) {
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message);
  }

  // Mobile navigation drawer
  var menuBtn = document.getElementById('menuToggle');
  var mobileNav = document.getElementById('mobileNav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var isOpen = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Duplicate marquee items for seamless infinite scroll
  var track = document.getElementById('marqueeTrack');
  if (track) {
    track.innerHTML += track.innerHTML;
  }

  // Progressive scroll reveal (elements remain visible by default)
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
      reveals.forEach(function (el) { observer.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }
  }

  function isKn() {
    return window.ARV_I18N && window.ARV_I18N.getLang() === 'kn';
  }
  function tr(en) {
    return window.ARV_I18N ? window.ARV_I18N.t(en) : en;
  }
  function trPlaceholder(en) {
    return window.ARV_I18N ? window.ARV_I18N.placeholder(en) : en;
  }

  // Quick WhatsApp Enquiry Builder (Home & Contact pages)
  var form = document.getElementById('enquiryForm');
  if (form) {
    var mode = 'product';
    var segProduct = document.getElementById('segProduct');
    var segService = document.getElementById('segService');
    var catLabel = document.getElementById('catLabel');
    var catSelect = document.getElementById('catSelect');
    var nameInput = document.getElementById('nameInput');
    var detailInput = document.getElementById('detailInput');
    var sendBtn = document.getElementById('sendBtn');

    function updateEnquiryLink() {
      var name = nameInput ? nameInput.value.trim() : '';
      var detail = detailInput ? detailInput.value.trim() : '';
      var catVal = catSelect ? catSelect.value : 'electrical items';
      var msg;
      if (isKn()) {
        var greetingKn = name ? ('ನಮಸ್ಕಾರ ಎ ಆರ್ ವೆಂಚರ್ಸ್, ನಾನು ' + name + '. ') : 'ನಮಸ್ಕಾರ ಎ ಆರ್ ವೆಂಚರ್ಸ್, ';
        var bodyKn = mode === 'product'
          ? (tr(catVal) + ' ದರ ಮತ್ತು ಲಭ್ಯತೆ ತಿಳಿಸಿ.')
          : 'ನನಗೆ ಸೇವೆ/ರಿಪೇರಿ ಸಹಾಯ ಬೇಕು. ದಯವಿಟ್ಟು ಮಾರ್ಗದರ್ಶನ ನೀಡಿ.';
        msg = greetingKn + bodyKn;
        if (detail) msg += ' ವಿವರ: ' + detail;
      } else {
        var greeting = name ? ('Namaskara A R Ventures, I am ' + name + '. ') : 'Namaskara A R Ventures, ';
        var body = mode === 'product'
          ? ('please share rates and availability for ' + catVal + '.')
          : 'I need service/repair help. Please guide me.';
        msg = greeting + body;
        if (detail) msg += ' Detail: ' + detail;
      }
      if (sendBtn) sendBtn.href = waUrl(msg);
    }

    function setMode(nextMode) {
      mode = nextMode;
      if (segProduct) segProduct.setAttribute('aria-pressed', nextMode === 'product' ? 'true' : 'false');
      if (segService) segService.setAttribute('aria-pressed', nextMode === 'service' ? 'true' : 'false');
      if (catLabel) catLabel.style.display = nextMode === 'product' ? '' : 'none';
      if (detailInput) {
        var rawPh = nextMode === 'product'
          ? 'e.g. 1.5 sq mm wire, 2 coils'
          : 'e.g. ceiling fan not working, switchboard sparking';
        detailInput.placeholder = trPlaceholder(rawPh);
      }
      updateEnquiryLink();
    }

    if (segProduct) segProduct.addEventListener('click', function () { setMode('product'); });
    if (segService) segService.addEventListener('click', function () { setMode('service'); });
    if (catSelect) catSelect.addEventListener('change', updateEnquiryLink);
    if (nameInput) nameInput.addEventListener('input', updateEnquiryLink);
    if (detailInput) detailInput.addEventListener('input', updateEnquiryLink);
    window.addEventListener('arv:langchange', function () { setMode(mode); });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    updateEnquiryLink();
  }

  // Product Category Filter (Products page)
  var filterBtns = document.querySelectorAll('[data-filter]');
  var prodCards = document.querySelectorAll('[data-group]');
  if (filterBtns.length && prodCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        prodCards.forEach(function (card) {
          var group = card.getAttribute('data-group');
          card.hidden = !(filter === 'all' || group === filter);
        });
      });
    });
  }

  // Material List Builder (Products page)
  var builderForm = document.getElementById('listBuilderForm');
  if (builderForm) {
    var itemCat = document.getElementById('builderCategory');
    var itemSpec = document.getElementById('builderSpec');
    var listEl = document.getElementById('builderList');
    var emptyEl = document.getElementById('builderEmpty');
    var sendListBtn = document.getElementById('builderSendWa');
    var items = [];

    function renderList() {
      listEl.innerHTML = '';
      if (items.length === 0) {
        emptyEl.hidden = false;
        sendListBtn.href = waUrl(
          isKn()
            ? 'ನಮಸ್ಕಾರ ಎ ಆರ್ ವೆಂಚರ್ಸ್, ನಾನು ಎಲೆಕ್ಟ್ರಿಕಲ್ ಸಾಮಗ್ರಿ ಪಟ್ಟಿಯನ್ನು ದರ ಮತ್ತು ಲಭ್ಯತೆಗಾಗಿ ಕಳುಹಿಸಲು ಬಯಸುತ್ತೇನೆ.'
            : 'Namaskara A R Ventures, I would like to share an electrical material list for rates and availability.'
        );
        return;
      }
      emptyEl.hidden = true;
      var lines = [];
      items.forEach(function (entry, idx) {
        var li = document.createElement('li');
        li.className = 'list-item';

        var displayCat = tr(entry.category);
        var text = document.createElement('span');
        var strong = document.createElement('strong');
        strong.textContent = displayCat;
        text.appendChild(strong);
        if (entry.spec) {
          text.appendChild(document.createTextNode(' — ' + entry.spec));
        }

        var rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'list-remove';
        rm.setAttribute('aria-label', tr('Remove') + ' ' + displayCat);
        rm.textContent = tr('Remove');
        rm.addEventListener('click', function () {
          items.splice(idx, 1);
          renderList();
        });

        li.appendChild(text);
        li.appendChild(rm);
        listEl.appendChild(li);

        lines.push((idx + 1) + '. ' + displayCat + (entry.spec ? ' (' + entry.spec + ')' : ''));
      });

      var msg = (isKn()
        ? 'ನಮಸ್ಕಾರ ಎ ಆರ್ ವೆಂಚರ್ಸ್, ಈ ಪಟ್ಟಿಯ ದರ ಮತ್ತು ಲಭ್ಯತೆ ತಿಳಿಸಿ:\n'
        : 'Namaskara A R Ventures, please share rates and availability for this list:\n') + lines.join('\n');
      sendListBtn.href = waUrl(msg);
    }

    function addItem() {
      var cat = itemCat.value;
      var spec = itemSpec.value.trim();
      items.push({ category: cat, spec: spec });
      itemSpec.value = '';
      itemSpec.focus();
      renderList();
    }

    builderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      addItem();
    });

    window.addEventListener('arv:langchange', renderList);

    // Quick-add buttons inside product cards
    document.querySelectorAll('[data-add-item]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-add-item');
        items.push({ category: cat, spec: '' });
        renderList();
        var target = document.getElementById('material-list');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    renderList();
  }
})();
