// Abre la ventana de agradecimiento al presionar "Descargar APK"
const gracias = document.getElementById('gracias');

document.querySelector('.boton-descarga').addEventListener('click', () => gracias.showModal());
