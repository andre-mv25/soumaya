(function () {

  /* ===== Preloader ===== */
  (function () {
    var preloader = document.getElementById('preloader');
    if (!preloader) return;
    window.addEventListener('load', function () {
      preloader.classList.add('hidden');
    });
    setTimeout(function () {
      preloader.classList.add('hidden');
    }, 3000);
  })();

  /* ===== Parallax del banner ===== */
  (function () {
    var banner = document.querySelector('.banner');
    if (!banner) return;
    var ticking = false;
    function update() {
      banner.style.backgroundPosition = 'center ' + (window.pageYOffset * .35) + 'px';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    });
  })();

  /* ===== Resplandor del cursor ===== */
  (function () {
    var glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    var ticking = false;
    document.addEventListener('mousemove', function (e) {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          glow.style.left = e.clientX + 'px';
          glow.style.top = e.clientY + 'px';
          ticking = false;
        });
        ticking = true;
      }
    });
    document.addEventListener('mouseleave', function () {
      glow.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
      glow.style.opacity = '1';
    });
  })();

  /* ===== Menú móvil (hamburguesa) ===== */
  (function () {
    var toggle = document.getElementById('headerToggle');
    var nav = document.getElementById('headerNavbar');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
      }
    });
  })();

  /* ===== Botón volver arriba ===== */
  (function () {
    var btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('visible', window.pageYOffset > 400);
    });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();

  /* ===== Revelar elementos al hacer scroll (Intersection Observer) ===== */
  (function () {
    var els = document.querySelectorAll('.reveal');
    if (!els.length || !window.IntersectionObserver) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { obs.observe(el); });
  })();

  /* ===== Scroll horizontal con arrastre del mouse ===== */
  (function () {
    var wraps = document.querySelectorAll('.scroll-wrap');
    if (!wraps.length) return;
    wraps.forEach(function (wrap) {
      var isDown = false, startX, scrollLeft;
      wrap.addEventListener('mousedown', function (e) {
        isDown = true;
        startX = e.pageX - wrap.offsetLeft;
        scrollLeft = wrap.scrollLeft;
      });
      wrap.addEventListener('mouseleave', function () { isDown = false; });
      wrap.addEventListener('mouseup', function () { isDown = false; });
      wrap.addEventListener('mousemove', function (e) {
        if (!isDown) return;
        e.preventDefault();
        var x = e.pageX - wrap.offsetLeft;
        var walk = (x - startX) * 1.5;
        wrap.scrollLeft = scrollLeft - walk;
      });
      /* ocultar sugerencia de scroll al primer desplazamiento */
      var hint = wrap.parentElement.querySelector('.scroll-hint');
      if (hint) {
        wrap.addEventListener('scroll', function () {
          hint.style.opacity = '0';
          hint.style.transition = 'opacity .5s';
        }, { once: true });
      }
    });
  })();

  /* ===== Modal con descripción de cada obra ===== */
  (function () {
    var cards = document.querySelectorAll('.gallery-card');
    if (!cards.length || typeof Swal === 'undefined') return;
    function openObra(card) {
      var img = card.querySelector('img');
      var name = card.getAttribute('data-name') || 'Obra';
      var desc = card.getAttribute('data-desc') || '';
      Swal.fire({
        title: name,
        html: '<div class="obra-modal">' +
                '<img src="' + img.src + '" alt="' + name + '" class="obra-modal-img">' +
                '<p class="obra-modal-desc">' + desc + '</p>' +
              '</div>',
        showConfirmButton: true,
        confirmButtonText: 'Cerrar',
        confirmButtonColor: '#c9a84c',
        width: 500,
        padding: '20px'
      });
    }
    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        openObra(card);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openObra(card);
        }
      });
    });
  })();

  /* ===== Contadores animados ===== */
  (function () {
    var counters = document.querySelectorAll('.stat-number');
    if (!counters.length || !window.IntersectionObserver) return;
    var animated = false;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !animated) {
          animated = true;
          counters.forEach(function (el) {
            var target = parseInt(el.getAttribute('data-target'), 10);
            if (isNaN(target)) return;
            animateCounter(el, target);
          });
          obs.disconnect();
        }
      });
    }, { threshold: 0.5 });
    obs.observe(document.querySelector('.stats-bar'));
  })();

  function animateCounter(el, target) {
    var current = 0;
    var step = Math.max(1, Math.ceil(target / 40));
    var timer = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current.toLocaleString();
    }, 25);
  }

  /* ===== Panel de contacto deslizable ===== */
  (function () {
    var btn = document.getElementById('contacto-btn');
    var panel = document.getElementById('contacto-panel');
    var close = document.getElementById('contacto-close');
    if (!btn || !panel || !close) return;
    btn.addEventListener('click', function () {
      panel.classList.add('open');
    });
    close.addEventListener('click', function () {
      panel.classList.remove('open');
    });
    panel.addEventListener('click', function (e) {
      if (e.target === panel) panel.classList.remove('open');
    });
  })();

  /* ===== Reloj en vivo ===== */
  (function () {
    var clock = document.getElementById('clock');
    if (!clock) return;
    function update() {
      var now = new Date();
      clock.textContent = now.toLocaleDateString('es-MX', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
    }
    update();
    setInterval(update, 1000);
  })();

  /* ===== Scroll suave para enlaces del nav ===== */
  (function () {
    document.querySelectorAll('.header-navbar a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          var headerH = document.querySelector('.header').offsetHeight;
          var top = target.getBoundingClientRect().top + window.pageYOffset - headerH;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  })();

  /* ===== Pestañas de la galería por niveles ===== */
  (function () {
    var tabs = document.querySelectorAll('.galeria-tab');
    if (!tabs.length) return;
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        var id = tab.getAttribute('data-nivel');
        document.querySelectorAll('.galeria-panel').forEach(function (panel) {
          panel.classList.toggle('active', panel.id === id);
        });
      });
    });
  })();

  /* ===== Scrollspy: resaltar sección actual en el menú ===== */
  (function () {
    var links = document.querySelectorAll('.header-navbar a[href^="#"]');
    if (!links.length) return;
    var items = [];
    links.forEach(function (link) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) items.push({ link: link, target: target });
    });
    if (!items.length) return;
    function update() {
      var pos = window.pageYOffset + 140;
      var current = null;
      items.forEach(function (item) {
        if (item.target.offsetTop <= pos) current = item;
      });
      items.forEach(function (item) {
        item.link.classList.toggle('active', item === current);
      });
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  })();

})();
