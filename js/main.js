// Abre la ventana de agradecimiento al presionar "Descargar APK"
const gracias = document.getElementById('gracias');

document.querySelector('.boton-descarga').addEventListener('click', () => gracias.showModal());

// Abre y cierra el menú del header en móvil (se cierra al elegir una sección)
const navegacion = document.querySelector('.navegacion');
const menuBoton = document.querySelector('.menu-boton');

navegacion.addEventListener('click', (e) => {
  const abierta = e.target === menuBoton && !navegacion.classList.contains('abierta');
  navegacion.classList.toggle('abierta', abierta);
  menuBoton.setAttribute('aria-expanded', abierta);
});
