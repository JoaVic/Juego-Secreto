let numeroSecreto = 0;
let intentos = 0;
let listaNumeroSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto){
let elementoHTML= document.querySelector(elemento);
elementoHTML.innerHTML = texto;
}
function verificarIntento() {
let numeroUsuario = parseInt(document.getElementById('ValorUsuario').value);


console.log(intentos);
if(numeroUsuario === numeroSecreto) {
  asignarTextoElemento('p', `¡Felicidades! Has acertado el número secreto, en ${intentos} ${(intentos === 1) ? 'vez':'veces'}`);
document.getElementById('reiniciar').removeAttribute('disabled');
} else {
    //EL usuario no acerto.
    if(numeroUsuario > numeroSecreto){
        asignarTextoElemento('p', 'El número secreto es menor que');
    }else{
        asignarTextoElemento('p', 'El número secreto es mayor que');
    }
    intentos++;
    limpiarCaja();
  }
  return;
}

function limpiarCaja() {
 document.querySelector('#ValorUsuario').value = '';
}

function generarNumeroSecreto() {
 let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
 console.log(numeroGenerado);
 console.log(listaNumeroSorteados);
//Si ya sorteo todos los numeros
if (listaNumeroSorteados.length === numeroMaximo){
  asignarTextoElemento('p', 'Ya se han sorteado todos los números disponibles');

 //Si el numero generado esta incluido procede sino otra
 if (listaNumeroSorteados.includes(numeroGenerado)){
return generarNumeroSecreto();
 }else {
  listaNumeroSorteados.push(numeroGenerado);
  return numeroGenerado;
 }
}
}

function condicionesIniciales(){
asignarTextoElemento('h1', 'Juego del número secreto!');
asignarTextoElemento('p', `Indica el número entre 1 y ${numeroMaximo}`);

numeroSecreto = generarNumeroSecreto();
  intentos = 1;
}
function reiniciarJuego() {
  //limpiar caja
  limpiarCaja();
  //Indicar nmensaje de intervalo de numeros
  condicionesIniciales();
  //Generar nuevo numero aleatorio
  //Deshabilitar boton de nuevo juego
  document.querySelector('#reiniciar').setAttribute('disabled', 'true');
  //Inicializar el numero de intentos
}
condicionesIniciales();
