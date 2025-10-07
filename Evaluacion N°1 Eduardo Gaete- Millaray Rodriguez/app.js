
// AÑO DINÁMICO EN EL FOOTER
// Obtiene el elemento con id "year" y le pone el año actual
document.getElementById('year').textContent = new Date().getFullYear();


// VALIDACIÓN DE FORMULARIO (solo si existe el formulario)
// Se activa solo en contacto.html, donde hay un formulario con id="contactForm"
const form = document.getElementById('contactForm');

if(form){
  // Escucha el evento "submit" del formulario
  form.addEventListener('submit', e => {
    e.preventDefault(); // Evita que el formulario se envíe automáticamente

    // Obtener valores ingresados por el usuario y quitar espacios al inicio/final
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();

    // Obtener el elemento donde se mostrarán los mensajes de error o éxito
    const msg = document.getElementById('formMsg');

    // VALIDACIÓN DEL NOMBRE
    // Debe tener al menos 2 caracteres
    if(nombre.length < 2){
      msg.textContent = "Ingresa un nombre válido";
      msg.style.color = "red"; // mensaje de error en rojo
      return; // detener el envío
    }

    // VALIDACIÓN DEL CORREO
    // Verifica que tenga formato válido: algo@algo.algo
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      msg.style.color = "red";
      msg.textContent = "Correo inválido";
      return; // detener el envío
    }

    // VALIDACIÓN DEL MENSAJE
    // Debe tener al menos 6 caracteres
    if(mensaje.length < 6){
      msg.style.color = "red";
      msg.textContent = "Escribe un mensaje más largo";
      return; // detener el envío
    }

    // SI TODO ESTÁ CORRECTO
    // Simula el envío mostrando un mensaje y reseteando el formulario
    msg.style.color = "green"; // mensaje de éxito en verde
    msg.textContent = "Mensaje enviado (simulado)";
    form.reset(); // limpia todos los campos del formulario
  });
}
