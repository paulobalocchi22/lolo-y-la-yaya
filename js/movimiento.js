// Movimiento: iconos que se dibujan, aparición suave y antenas del logo.
(function () {
  var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Iconos que se dibujan al entrar en pantalla, y bloques que aparecen suavemente.
  var dibujables = document.querySelectorAll('.icono[data-dibujar], .revelar');
  if (reducir || !('IntersectionObserver' in window)) {
    dibujables.forEach(function (el) { el.classList.add('dibujar', 'visible'); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add(e.target.classList.contains('revelar') ? 'visible' : 'dibujar');
        e.target.querySelectorAll && e.target.querySelectorAll('.icono[data-dibujar]').forEach(function (i) { i.classList.add('dibujar'); });
        obs.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    dibujables.forEach(function (el) { obs.observe(el); });
  }

  if (reducir) document.querySelectorAll('svg.lolo, svg.yaya').forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });

  // Lolo: al tocarlo mueve las antenas; con "reducir movimiento" la sonrisa queda quieta.
  var lolo = document.querySelector('.lolo');
  if (lolo) {
    lolo.addEventListener('click', function () {
      lolo.classList.remove('toque'); void lolo.getBoundingClientRect(); lolo.classList.add('toque');
      setTimeout(function () { lolo.classList.remove('toque'); }, 750);
    });
  }

  // Al tocar el logo, Lolo mueve las antenas.
  var logo = document.querySelector('.logo');
  if (logo) {
    logo.addEventListener('click', function () {
      logo.classList.remove('toque');
      void logo.offsetWidth;
      logo.classList.add('toque');
    });
    logo.addEventListener('animationend', function (e) {
      if (e.animationName === 'antena-rapida') logo.classList.remove('toque');
    });
  }
})();
