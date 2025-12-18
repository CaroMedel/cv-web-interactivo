// Espera a que el documento cargue completamente
$(document).ready(function(){

  // EVENTO 1: Cambiar entre modo claro y oscuro
  $("#btnTema").click(function(){
    $("body").toggleClass("dark");
  });

  // EVENTO 2: Cambiar color de la sección de habilidades
  $("#btnColor").click(function(){
    $("#habilidades").toggleClass("bg-warning");
  });

  // EVENTO 3: Validación del email en tiempo real
  $("#email").on("input", function(){
    let email = $(this).val();

    if(email.includes("@") && email.includes(".")){
      $("#mensajeError").text("");
    } else {
      $("#mensajeError").text("Por favor ingresa un email válido");
    }
  });

  // EVENTO 4: Animación al hacer scroll
  $(window).on("scroll", function(){
    $(".seccion").each(function(){
      let posicion = $(this).offset().top - $(window).scrollTop();

      if(posicion < 450){
        $(this).addClass("visible");
      }
    });
  });

});

