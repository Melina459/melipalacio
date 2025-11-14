$(document).ready(function () {

  //VALIDACION DE FORMULARIO DE CONTACTO
  $(".form-contacto").on("submit", function (event) {
    event.preventDefault(); // Evita que se envíe el formulario automáticamente

    // Obtiene los valores de los campos
    let nombre = $("#nombre").val().trim();
    let email = $("#email").val().trim();
    let mensaje = $("#mensaje").val().trim();

    // Expresión regular para validar el correo electrónico
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validaciones
    if (nombre === "" || email === "" || mensaje === "") {
      alert("Por favor, completá todos los campos antes de enviar.");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Por favor, ingresá un correo electrónico válido.");
      return;
    }

    // Si todo está correcto
    alert("¡Mensaje enviado correctamente! ✉️");
    this.reset(); // Limpia los campos del formulario
  });

});
 // MODO OSCURO Y CLARO

$(document).ready(function() {
  // Aplicar el modo guardado
  if (localStorage.getItem('modo') === 'oscuro') {
    $('body').addClass('modo-oscuro');
    $('#toggle-modo').text('Modo Claro');
  }

  // Alternar modo
  $('#toggle-modo').click(function() {
    $('body').toggleClass('modo-oscuro');
    if ($('body').hasClass('modo-oscuro')) {
      $('#toggle-modo').text('Modo Claro');
      localStorage.setItem('modo', 'oscuro');
    } else {
      $('#toggle-modo').text('Modo Oscuro');
      localStorage.setItem('modo', 'claro');
    }
  });
});

// TAMAÑO DE LA FUENTE
let fontSize = 16;

// Función para actualizar el tamaño de fuente de todo el body
function actualizarFuente() {
    document.body.style.fontSize = fontSize + 'px';
}

// Función para aumentar la fuente
function aumentarFuente() {
    fontSize += 2;
    actualizarFuente();
}

// Función para disminuir la fuente
function disminuirFuente() {
    fontSize -= 2;
    if (fontSize < 10) fontSize = 10; // tamaño mínimo
    actualizarFuente();
}

// Función para reiniciar tamaño de fuente
$(document).ready(function () {
    $("#btn-persiana").click(function () {

        $("#panel-persiana").slideToggle(300, function () {

            if ($("#panel-persiana").is(":visible")) {
                $("#btn-persiana").text("Ocultar");
            } else {
                $("#btn-persiana").text("Mostrar");
            }

        });

    });
});
