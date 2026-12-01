// Reproductor de una sola canción. El audio se indica en data-audio del contenedor.
(function () {
  var cont = document.querySelector('[data-audio]');
  if (!cont) return;

  var audio = new Audio();
  audio.preload = 'metadata';
  audio.src = cont.getAttribute('data-audio');

  var boton = cont.querySelector('.play');
  var barra = cont.querySelector('input[type=range]');
  var actual = cont.querySelector('.t-actual');
  var total = cont.querySelector('.t-total');
  var aviso = cont.querySelector('.aviso');
  var arrastrando = false;

  function fmt(s) {
    if (!isFinite(s) || s < 0) return '0:00';
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' : '') + r;
  }
  function pintar() {
    var d = audio.duration || 0;
    var p = d ? (audio.currentTime / d) * 100 : 0;
    if (!arrastrando) barra.value = p;
    barra.style.setProperty('--p', p + '%');
    actual.textContent = fmt(audio.currentTime);
    barra.setAttribute('aria-valuetext', fmt(audio.currentTime) + ' de ' + fmt(d));
  }
  function estado(sonando) {
    document.body.classList.toggle('sonando', sonando);
    boton.setAttribute('aria-pressed', sonando ? 'true' : 'false');
    boton.setAttribute('aria-label', sonando ? 'Pausar' : 'Reproducir');
  }

  boton.addEventListener('click', function () {
    if (audio.paused) {
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    } else {
      audio.pause();
    }
  });
  audio.addEventListener('play', function () { estado(true); });
  audio.addEventListener('pause', function () { estado(false); });
  audio.addEventListener('ended', function () { estado(false); audio.currentTime = 0; pintar(); });
  audio.addEventListener('loadedmetadata', function () { total.textContent = fmt(audio.duration); pintar(); });
  audio.addEventListener('timeupdate', pintar);
  audio.addEventListener('error', function () {
    boton.disabled = true;
    barra.disabled = true;
    aviso.textContent = 'Esta canción estará disponible muy pronto.';
  });

  barra.addEventListener('input', function () {
    arrastrando = true;
    barra.style.setProperty('--p', barra.value + '%');
    if (audio.duration) actual.textContent = fmt(audio.duration * barra.value / 100);
  });
  barra.addEventListener('change', function () {
    if (audio.duration) audio.currentTime = audio.duration * barra.value / 100;
    arrastrando = false;
  });
})();
