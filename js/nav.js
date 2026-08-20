/* Mava Studios — nav.js
   Dropdown navigation + mobile accordion */
(function () {
  'use strict';

  /* ── DESKTOP DROPDOWN ── */
  var navItem  = document.getElementById('nav-palvelut');
  if (!navItem) return;

  var trigger  = navItem.querySelector('.nav-dropdown-trigger');
  var dropdown = navItem.querySelector('.nav-dropdown');
  var items    = Array.from(dropdown.querySelectorAll('.dropdown-item'));
  var closeTimer = null;

  function openDropdown() {
    clearTimeout(closeTimer);
    navItem.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
  }

  function closeDropdown() {
    navItem.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
  }

  function scheduleClose() {
    closeTimer = setTimeout(closeDropdown, 140);
  }

  /* Hover (desktop) */
  navItem.addEventListener('mouseenter', openDropdown);
  navItem.addEventListener('mouseleave', scheduleClose);
  dropdown.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });

  /* Click toggle */
  trigger.addEventListener('click', function () {
    clearTimeout(closeTimer);
    if (navItem.classList.contains('is-open')) {
      closeDropdown();
    } else {
      openDropdown();
    }
  });

  /* Click outside */
  document.addEventListener('click', function (e) {
    if (!navItem.contains(e.target)) closeDropdown();
  });

  /* Keyboard — trigger */
  trigger.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      openDropdown();
      items[0] && items[0].focus();
    } else if (e.key === 'Escape') {
      closeDropdown();
    }
  });

  /* Keyboard — inside dropdown */
  dropdown.addEventListener('keydown', function (e) {
    var idx = items.indexOf(document.activeElement);

    if (e.key === 'Escape') {
      e.preventDefault();
      closeDropdown();
      trigger.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      (items[idx + 1] || items[0]).focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      (items[idx - 1] || items[items.length - 1]).focus();
    } else if (e.key === 'Tab') {
      closeDropdown();
    }
  });

  /* Focus leaves dropdown via Tab */
  items[items.length - 1] && items[items.length - 1].addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && !e.shiftKey) closeDropdown();
  });


  /* ── MOBILE ACCORDION ── */
  var mTrigger = document.querySelector('.mobile-submenu-trigger');
  var mSubmenu = document.querySelector('.mobile-submenu');

  if (!mTrigger || !mSubmenu) return;

  mTrigger.addEventListener('click', function () {
    var isOpen = mTrigger.getAttribute('aria-expanded') === 'true';
    mTrigger.setAttribute('aria-expanded', String(!isOpen));
    mTrigger.classList.toggle('is-open', !isOpen);
    if (isOpen) {
      mSubmenu.setAttribute('hidden', '');
    } else {
      mSubmenu.removeAttribute('hidden');
    }
  });

  /* Close mobile menu when a sublink is clicked */
  mSubmenu.querySelectorAll('.mobile-sublink').forEach(function (link) {
    link.addEventListener('click', function () {
      var menu = document.getElementById('mobile-menu');
      var ham  = document.getElementById('hamburger');
      if (menu) {
        menu.setAttribute('hidden', '');
        if (ham) ham.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

})();
