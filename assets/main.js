(function () {
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canObserve = 'IntersectionObserver' in window;
  var heroItems = Array.prototype.slice.call(document.querySelectorAll('.hero-enter'));
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var revealObserver;

  function revealAll() {
    revealItems.forEach(function (item) {
      item.classList.add('is-visible');
      if (revealObserver) revealObserver.unobserve(item);
    });
  }

  if (!reducedMotion && canObserve) {
    document.documentElement.classList.add('motion-ready');
    revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '12% 0px 12% 0px', threshold: 0.01 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });

    // Two frames so the initial translateY state is painted before the transition starts.
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        heroItems.forEach(function (item) {
          item.classList.add('is-visible');
        });
      });
    });

    var workbook = document.querySelector('[data-workbook]');
    if (workbook) {
      // Fill column by column (one date at a time, every employee), like daily entry.
      var rowsInBody = workbook.querySelectorAll('tbody tr');
      Array.prototype.forEach.call(rowsInBody, function (row, rowIndex) {
        Array.prototype.forEach.call(row.querySelectorAll('.wb-status'), function (cell, colIndex) {
          var order = colIndex * rowsInBody.length + rowIndex;
          cell.style.setProperty('--fill-delay', (450 + order * 40) + 'ms');
        });
      });
      // Two frames so the hidden state is painted before the fill transition starts.
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          workbook.classList.add('is-filled');
        });
      });
    }

    window.addEventListener('hashchange', revealAll);
    window.addEventListener('keydown', function (event) {
      if (event.key === 'End') revealAll();
    });
    window.setTimeout(revealAll, 2600);
  } else {
    heroItems.forEach(function (item) {
      item.classList.add('is-visible');
    });
    revealAll();
  }

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav-link]'));
  var navSections = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute('data-nav-link') === id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  var navFrame = 0;

  function updateActiveNav() {
    navFrame = 0;
    var probe = window.innerHeight * 0.31;
    var atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    var currentSection = atPageEnd ? navSections[navSections.length - 1] : navSections.find(function (section) {
      var rect = section.getBoundingClientRect();
      return rect.top <= probe && rect.bottom > probe;
    });
    setActiveNav(currentSection ? currentSection.getAttribute('data-nav') : '');
  }

  function queueNavUpdate() {
    if (navFrame) return;
    navFrame = window.requestAnimationFrame(updateActiveNav);
  }

  if (navSections.length) {
    window.addEventListener('scroll', queueNavUpdate, { passive: true });
    window.addEventListener('resize', queueNavUpdate);
    window.requestAnimationFrame(updateActiveNav);
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setActiveNav(link.getAttribute('data-nav-link'));
    });
  });

  var copyButtons = Array.prototype.slice.call(document.querySelectorAll('[data-copy-email]'));
  copyButtons.forEach(function (button) {
    var email = button.getAttribute('data-copy-email');
    var defaultLabel = button.textContent;
    var statusEl = button.parentElement ? button.parentElement.querySelector('[data-copy-status]') : null;
    var resetTimer = 0;

    function showCopyFeedback(ok) {
      var message = ok ? 'Copied ' + email : 'Email: ' + email;
      button.textContent = message;
      if (statusEl) statusEl.textContent = message;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        button.textContent = defaultLabel;
        if (statusEl) statusEl.textContent = '';
      }, 2500);
    }

    button.addEventListener('click', function () {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(email).then(
          function () { showCopyFeedback(true); },
          function () { showCopyFeedback(false); }
        );
        return;
      }
      try {
        var helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.className = 'visually-hidden';
        document.body.appendChild(helper);
        helper.select();
        var copied = document.execCommand('copy');
        document.body.removeChild(helper);
        showCopyFeedback(copied);
      } catch (err) {
        showCopyFeedback(false);
      }
    });
  });

  var mobileMenu = document.querySelector('.mobile-nav');
  if (mobileMenu) {
    var menuSummary = mobileMenu.querySelector('summary');
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.removeAttribute('open');
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.open) {
        mobileMenu.removeAttribute('open');
        menuSummary.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (mobileMenu.open && !mobileMenu.contains(event.target)) {
        mobileMenu.removeAttribute('open');
      }
    });

    mobileMenu.addEventListener('focusout', function (event) {
      if (!mobileMenu.open) return;
      if (event.relatedTarget && mobileMenu.contains(event.relatedTarget)) return;
      window.requestAnimationFrame(function () {
        if (mobileMenu.open && !mobileMenu.contains(document.activeElement)) {
          mobileMenu.removeAttribute('open');
        }
      });
    });
  }
}());
