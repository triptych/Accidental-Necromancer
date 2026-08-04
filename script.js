// ---------- Smooth scroll for nav anchor links ----------
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var targetId = this.getAttribute('href');
    if (targetId.length <= 1) return;
    var target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    var headerOffset = 80;
    var top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
    window.scrollTo({ top: top, behavior: 'smooth' });

    var navLinks = document.querySelector('.nav-links');
    if (navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
    }
  });
});

// ---------- Mobile nav toggle ----------
var navToggle = document.querySelector('.nav-toggle');
var navLinksEl = document.querySelector('.nav-links');

if (navToggle && navLinksEl) {
  navToggle.addEventListener('click', function (e) {
    e.stopPropagation();
    navLinksEl.classList.toggle('open');
  });

  document.addEventListener('click', function (e) {
    if (navLinksEl.classList.contains('open') &&
        !navLinksEl.contains(e.target) &&
        !navToggle.contains(e.target)) {
      navLinksEl.classList.remove('open');
    }
  });
}

// ---------- Book cover parallax ----------
var bookCover = document.querySelector('.book-cover img, .book-cover .cover-placeholder');
var ticking = false;

function updateCoverTilt() {
  if (!bookCover) return;
  var scrolled = window.pageYOffset;
  var tilt = -3 + Math.min(scrolled / 40, 3);
  bookCover.style.transform = 'rotate(' + tilt + 'deg)';
  ticking = false;
}

window.addEventListener('scroll', function () {
  if (!ticking) {
    window.requestAnimationFrame(updateCoverTilt);
    ticking = true;
  }
}, { passive: true });

// ---------- Fade-in sections on scroll ----------
var fadeEls = document.querySelectorAll('.fade-section, .character-card');

if ('IntersectionObserver' in window) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeEls.forEach(function (el, index) {
    if (el.classList.contains('character-card')) {
      el.style.transitionDelay = (index % 8) * 0.07 + 's';
    }
    observer.observe(el);
  });
} else {
  fadeEls.forEach(function (el) {
    el.classList.add('visible');
  });
}
