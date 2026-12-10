// ANIME QUIZ - DRAGON BALL 🐉

// Preguntas y respuestas del juego
const preguntas = [
  {
    pregunta: "¿Cómo se llama el protagonista de Dragon Ball?",
    respuesta: "goku"
  },
  {
    pregunta: "¿Cómo se llama el príncipe de los Saiyajin?",
    respuesta: "vegeta"
  }
];

let preguntaActual = 0;
let puntos = 0;

// Conectar JavaScript con los elementos HTML
const preguntaTexto = document.getElementById("pregunta");
const respuestaInput = document.getElementById("respuesta");
const resultado = document.getElementById("resultado");
const puntosTexto = document.getElementById("puntos");
const botonResponder = document.getElementById("responder");
const botonReiniciar = document.getElementById("reiniciar");
const contador = document.getElementById("counter");
const progreso = document.getElementById("progress");

// Mostrar la pregunta actual
function mostrarPregunta() {
  preguntaTexto.textContent = preguntas[preguntaActual].pregunta;
  contador.textContent = `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;
  progreso.style.width = `${((preguntaActual + 1) / preguntas.length) * 100}%`;
  respuestaInput.value = "";
  respuestaInput.focus();
}

// Comprobar la respuesta del jugador
function verificarRespuesta() {
  const respuestaJugador = respuestaInput.value.trim().toLowerCase();

  if (respuestaJugador === "") {
    resultado.textContent = "¡Escribe una respuesta primero!";
    resultado.style.color = "#ffca55";
    return;
  }

  if (respuestaJugador === preguntas[preguntaActual].respuesta) {
    puntos += 20;
    resultado.textContent = "¡Eres un maestro Saiyajin! ¡Ganaste 20 puntos.";
    resultado.style.color = "#72f0a2";
    document.body.style.background = "#b8e6ff";
    alert("¡Excelente! Ganaste 20 puntos.");
  } else {
    resultado.textContent = "¡Ups! Sigue entrenando, futuro Saiyajin.";
    resultado.style.color = "#ff9a9a";
    document.body.style.background = "#ffcaca";
    alert("Respuesta incorrecta. ¡Sigue intentando!");
  }

  puntosTexto.textContent = "⭐ Puntos: " + puntos;
  preguntaActual++;

  if (preguntaActual < preguntas.length) {
    botonResponder.disabled = true;

    setTimeout(() => {
      resultado.textContent = "";
      botonResponder.disabled = false;
      mostrarPregunta();
    }, 1000);
  } else {
    terminarJuego();
  }
}

// Mostrar el resultado final
function terminarJuego() {
  preguntaTexto.textContent = "¡Juego terminado! 🏆";
  contador.textContent = "¡Completaste el Anime Quiz!";
  progreso.style.width = "100%";
  respuestaInput.hidden = true;
  botonResponder.hidden = true;
  resultado.textContent = `Tu puntuación final es: ${puntos} de 40 puntos.`;
  resultado.style.color = "#ffca55";
  botonReiniciar.hidden = false;
}

// Volver a comenzar el juego
function reiniciarJuego() {
  preguntaActual = 0;
  puntos = 0;

  puntosTexto.textContent = "⭐ Puntos: 0";
  respuestaInput.hidden = false;
  botonResponder.hidden = false;
  botonReiniciar.hidden = true;
  botonResponder.disabled = false;
  resultado.textContent = "";

  document.body.style.background =
    "radial-gradient(circle at top, #284b9b, #10152f 65%)";

  mostrarPregunta();
}

// Acciones de los botones y teclado
botonResponder.addEventListener("click", verificarRespuesta);

respuestaInput.addEventListener("keydown", function(evento) {
  if (evento.key === "Enter") {
    verificarRespuesta();
  }
});

botonReiniciar.addEventListener("click", reiniciarJuego);

// Iniciar el juego
mostrarPregunta();
