/* Arbor Lawn Tree Service — main.js
   Hamburger menu, sticky header, scroll reveals, quote form (mailto), current year. */
(function () {
  'use strict';

  /* ---------- Mobile menu ---------- */
  var hamburger = document.getElementById('hamburger');
  var topnav = document.getElementById('topnav');
  var scrim = document.getElementById('menu-scrim');

  function closeMenu() {
    document.body.classList.remove('menu-open');
    if (topnav) { topnav.classList.remove('topnav--open'); }
    if (hamburger) {
      hamburger.classList.remove('hamburger--open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open menu');
    }
  }

  if (hamburger && topnav) {
    hamburger.addEventListener('click', function () {
      var open = topnav.classList.toggle('topnav--open');
      hamburger.classList.toggle('hamburger--open', open);
      document.body.classList.toggle('menu-open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    /* Close the menu when a link inside it is tapped, or the scrim is tapped */
    topnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { closeMenu(); }
    });

    if (scrim) { scrim.addEventListener('click', closeMenu); }
  }

  /* ---------- Sticky header shadow ---------- */
  var topbar = document.getElementById('topbar');
  var onScroll = function () {
    if (topbar) {
      topbar.classList.toggle('topbar--scrolled', window.scrollY > 8);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveals ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(function (el, i) {
      /* gentle stagger for grids */
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ---------- Quote form -> mailto composer ---------- */
  var form = document.getElementById('quote-form');
  var status = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var val = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };

      var name = val('f-name');
      var phone = val('f-phone');
      var email = val('f-email');

      if (!name || !phone || !email) {
        if (status) {
          status.textContent = 'Please fill in your name, phone, and email so we can call you back.';
          status.classList.add('qform__status--error');
        }
        return;
      }

      var subject = 'Quote Request — ' + val('f-service') + ' — ' + name;
      var body = [
        'Name: ' + name,
        'Phone: ' + phone,
        'Email: ' + email,
        'Customer type: ' + val('f-type'),
        'Service needed: ' + val('f-service'),
        'Street address: ' + (val('f-street') || '-'),
        'City: ' + (val('f-city') || '-'),
        '',
        'About the job:',
        val('f-message') || '-'
      ].join('\n');

      window.location.href =
        'mailto:arborlawnappt@hotmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      if (status) {
        status.textContent = 'Opening your email app… if nothing happens, call 919-823-7819 and mention this request.';
        status.classList.remove('qform__status--error');
      }
    });
  }

  /* ---------- Current year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
