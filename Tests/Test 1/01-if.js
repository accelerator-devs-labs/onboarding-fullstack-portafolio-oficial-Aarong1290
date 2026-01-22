
// 1. Seleccionar el formulario
const form = document.getElementById('Formulario');
const resultadoDiv = document.getElementById('resultado');
const checkbox = document.getElementById('check');
// 2. leer datos
form.addEventListener('submit', function(event) {

  event.preventDefault();

  // 4. se captura los datos del formulario

  const nombre = document.getElementById('nombre').value;
  const edad = document.getElementById('edad').value;

  // 5. Procesar los datos con un alert
 
    if (edad >= 18){
    alert('El usuario '+nombre+' es mayor de edad')
    alert('Gracias por su compra!')

    }else if(edad >= 13){
        if (checkbox.checked) {
        alert('El usuario '+nombre+' es menor de edad pero se a verificado que va con un adulto')
        alert('Gracias por su compra.');
    }       else {
        alert('El usauario '+nombre+' necesita ser mayor de 13 años y ser acompañado por un adulto.')
        alert('Por favor intente de nuevo con la autorizacion del padre, madre o encargado mayor de edad')

    }}else{

        alert('El usuario '+nombre+' es demasiado menor para la pelicula disculpa las molestias')}


        form.reset();
    });

