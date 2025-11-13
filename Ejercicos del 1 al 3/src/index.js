import _ from 'lodash';
import './estilo.css';
import Imagen from './image.png';
import Datos from './datos.csv';
import yaml from './datos.yaml';
import json5 from './datos.json5';
import './estilo.scss';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log('SW registrado con éxito:', registration);
      })
      .catch(error => {
        console.log('Falló el registro del SW:', error);
      });
  });
}


function componente(){
    const elemento = document.createElement('div');
    //lodash

    elemento.innerHTML = _.join(['Hola', 'webpack'], ' ');
    elemento.classList.add('fondo');
    const img = new Image();
    img.src = Imagen;
    elemento.appendChild(img);
    

    console.log(Datos);
    return elemento;
}

console.log('Datos YAML:', yaml.nombre);
console.log('Config JSON5:', json5.name);
document.body.appendChild(componente());
document.body.classList.add('fondo');