import * as _ from 'lodash';


if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Tipo explícito de la promesa de registro
    navigator.serviceWorker
      .register('/service-worker.js')
      .then((registration: ServiceWorkerRegistration) => {
        console.log('SW registrado con éxito:', registration);
      })
      .catch((error: unknown) => {
        console.error('Falló el registro del SW:', error);
      });
  });
} else {
  console.warn('Service Workers no son soportados en este navegador.');
}

function componente(){
    const elemento = document.createElement('div');
    elemento.innerHTML = _.join(['Hola', 'webpack'], ' ');
    return elemento;
}

document.body.appendChild(componente());
