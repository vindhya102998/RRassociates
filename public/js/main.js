(function () {

  // ── Hamburger toggle ───────────────────────────────────────────
  var hamburger = document.getElementById('hamburger');
  var mainNav   = document.getElementById('main-nav');

  if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('nav-open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !mainNav.contains(e.target)) {
        mainNav.classList.remove('nav-open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── Header scroll transparency ─────────────────────────────────
  var siteHeader = document.getElementById('site-header');
  if (siteHeader && !siteHeader.classList.contains('solid-header')) {
    function updateHeader() {
      siteHeader.classList.toggle('scrolled', window.scrollY > 60);
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  // ── Hero Swiper ────────────────────────────────────────────────
  if (document.querySelector('.hero-swiper') && typeof Swiper !== 'undefined') {
    new Swiper('.hero-swiper', {
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      autoplay: { delay: 5500, disableOnInteraction: false },
      speed: 900,
      pagination: {
        el: '.hero-swiper .swiper-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.hero-swiper .swiper-button-next',
        prevEl: '.hero-swiper .swiper-button-prev'
      },
      a11y: {
        prevSlideMessage: 'Previous slide',
        nextSlideMessage: 'Next slide'
      }
    });
  }

  // ── Testimonials Swiper ────────────────────────────────────────
  if (document.querySelector('.testimonials-swiper') && typeof Swiper !== 'undefined') {
    new Swiper('.testimonials-swiper', {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 24,
      autoplay: { delay: 4200, disableOnInteraction: false },
      speed: 700,
      pagination: {
        el: '.testimonials-swiper .swiper-pagination',
        clickable: true
      },
      breakpoints: {
        640:  { slidesPerView: 1 },
        768:  { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      },
      a11y: true
    });
  }

  // ── Scroll reveal ──────────────────────────────────────────────
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ── Stat counter animation ─────────────────────────────────────
  if ('IntersectionObserver' in window) {
    var statObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseInt(el.dataset.count, 10);
          if (!target) return;
          var hasSuffix = el.textContent.trim().endsWith('+');
          var current = 0;
          var increment = Math.ceil(target / 25);
          var timer = setInterval(function () {
            current = Math.min(current + increment, target);
            el.textContent = current + (hasSuffix ? '+' : '');
            if (current >= target) clearInterval(timer);
          }, 50);
          statObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number[data-count]').forEach(function (el) {
      statObserver.observe(el);
    });
  }

  // ── Contact form submission ────────────────────────────────────
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var submitBtn = contactForm.querySelector('[type="submit"]');
      var status    = document.getElementById('form-status');

      submitBtn.disabled    = true;
      submitBtn.textContent = 'Sending…';
      status.className      = 'form-status';

      var data = {
        name:         contactForm.elements['name'].value,
        organisation: contactForm.elements['organisation'].value,
        phone:        contactForm.elements['phone'].value,
        queryType:    contactForm.elements['queryType'].value,
        message:      contactForm.elements['message'].value
      };

      fetch('/contact.html', {
        method:  'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body:    new URLSearchParams(Object.assign({ 'form-name': 'contact' }, data)).toString()
      })
        .then(function (res) {
          if (res.ok) {
            status.className  = 'form-status success';
            status.textContent = 'Thank you — we will be in touch shortly.';
            contactForm.reset();
          } else {
            throw new Error('server');
          }
        })
        .catch(function () {
          status.className  = 'form-status error';
          status.textContent = 'Something went wrong. Please email us at info@rrassociates.in.';
        })
        .finally(function () {
          submitBtn.disabled    = false;
          submitBtn.textContent = 'Send message';
        });
    });
  }

})();
