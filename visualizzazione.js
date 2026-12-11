const pulsantiVista = document.querySelectorAll('[data-view-button]');
const vistaRichiesta = new URLSearchParams(location.search).get('vista');

function cambiaVista(vista) {
  document.documentElement.dataset.view = vista;
  for (const pulsante of pulsantiVista) {
    pulsante.setAttribute('aria-pressed', String(pulsante.dataset.viewButton === vista));
  }
}

if (vistaRichiesta === 'cellulare' || vistaRichiesta === 'lim') {
  cambiaVista(vistaRichiesta);
} else {
  cambiaVista(matchMedia('(min-width: 75rem)').matches ? 'lim' : 'cellulare');
}

for (const pulsante of pulsantiVista) {
  pulsante.addEventListener('click', () => cambiaVista(pulsante.dataset.viewButton));
}
