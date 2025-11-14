// cambiarFondo.js
$(document).ready(function () {

  const FONDO_KEY = 'fondoPagina'; 

  function aplicarFondoGuardado() {
    const fondo = localStorage.getItem(FONDO_KEY);

    if (fondo === 'lila') {
      $('body').addClass('fondo-lila');
      $('#toggle-fondo').text('Fondo normal');
    } else {
      $('body').removeClass('fondo-lila');
      $('#toggle-fondo').text('Fondo lila');
    }
  }

  aplicarFondoGuardado();

  $('#toggle-fondo').on('click', function () {
    if ($('body').hasClass('fondo-lila')) {
      $('body').removeClass('fondo-lila');
      localStorage.setItem(FONDO_KEY, 'normal');
      $('#toggle-fondo').text('Fondo lila');
    } else {
      $('body').addClass('fondo-lila');
      localStorage.setItem(FONDO_KEY, 'lila');
      $('#toggle-fondo').text('Fondo normal');
    }
  });

});
