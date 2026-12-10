// ANIME QUIZ - DRAGON BALL 🐉
const preguntas = [
  { pregunta: "¿Cómo se llama el protagonista de Dragon Ball?", respuestas: ["goku", "son goku", "kakaroto", "kakarot"] },
  { pregunta: "¿Cómo se llama el príncipe de los Saiyajin?", respuestas: ["vegeta"] },
  { pregunta: "¿Cómo se llama el hijo mayor de Goku?", respuestas: ["gohan", "son gohan"] },
  { pregunta: "¿Cómo se llama el guerrero namekiano de color verde que entrena a Gohan?", respuestas: ["piccolo"] },
  { pregunta: "¿Cómo se llaman las esferas mágicas que conceden deseos?", respuestas: ["esferas del dragon", "dragon balls", "las esferas del dragon"] },
  { pregunta: "¿Cómo se llama el dragón que aparece al reunir las siete esferas?", respuestas: ["shenlong", "shenron"] },
  { pregunta: "¿Cuál es el nombre de la esposa de Goku?", respuestas: ["milk", "chi chi", "chichi"] },
  { pregunta: "¿Cómo se llama el hermano de Goku?", respuestas: ["raditz"] },
  { pregunta: "¿Qué transformación tiene el cabello dorado?", respuestas: ["super saiyajin", "super saiyan", "saiyajin", "saiyan"] },
  { pregunta: "¿Cómo se llama el enemigo rosado que puede cambiar de forma?", respuestas: ["majin buu", "buu"] }
];

let preguntaActual = 0;
let puntos = 0;
const puntosPorPregunta = 20;

const preguntaTexto = document.getElementById("pregunta");
const respuestaInput = document.getElementById("respuesta");
const resultado = document.getElementById("resultado");
const puntosTexto = document.getElementById("puntos");
const botonResponder = document.getElementById("responder");
const botonReiniciar = document.getElementById("reiniciar");
const contador = document.getElementById("counter");
const progreso = document.getElementById("progress");

function normalizar(texto) {
  return texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function mostrarPregunta() {
  preguntaTexto.textContent = preguntas[preguntaActual].pregunta;
  contador.textContent = `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;
  progreso.style.width = `${((preguntaActual + 1) / preguntas.length) * 100}%`;
  respuestaInput.value = "";
  respuestaInput.focus();
}

function verificarRespuesta() {
  const respuestaJugador = normalizar(respuestaInput.value);
  if (respuestaJugador === "") {
    resultado.textContent = "¡Escribe una respuesta primero!";
    resultado.style.color = "#ffca55";
    return;
  }

  const respuestasAceptadas = preguntas[preguntaActual].respuestas.map(normalizar);
  if (respuestasAceptadas.includes(respuestaJugador)) {
    puntos += puntosPorPregunta;
    resultado.textContent = `¡Correcto! Ganaste ${puntosPorPregunta} puntos. ¡Eres un maestro Saiyajin!`;
    resultado.style.color = "#72f0a2";
    document.body.style.background = "#244d42";
    alert(`¡Excelente! Ganaste ${puntosPorPregunta} puntos.`);
  } else {
    resultado.textContent = "¡Ups! Sigue entrenando, futuro Saiyajin.";
    resultado.style.color = "#ff9a9a";
    document.body.style.background = "#633b45";
    alert("Respuesta incorrecta. ¡Sigue intentando!");
  }

  puntosTexto.textContent = `⭐ Puntos: ${puntos}`;
  preguntaActual++;

  if (preguntaActual < preguntas.length) {
    botonResponder.disabled = true;
    setTimeout(() => {
      resultado.textContent = "";
      botonResponder.disabled = false;
      document.body.style.background = "radial-gradient(circle at top, #284b9b, #10152f 65%)";
      mostrarPregunta();
    }, 1100);
  } else {
    terminarJuego();
  }
}

function terminarJuego() {
  preguntaTexto.textContent = "¡Juego terminado! 🏆";
  contador.textContent = "¡Completaste el Anime Quiz!";
  progreso.style.width = "100%";
  respuestaInput.hidden = true;
  botonResponder.hidden = true;
  resultado.textContent = `Tu puntuación final es: ${puntos} de ${preguntas.length * puntosPorPregunta} puntos.`;
  resultado.style.color = "#ffca55";
  botonReiniciar.hidden = false;
}

function reiniciarJuego() {
  preguntaActual = 0;
  puntos = 0;
  puntosTexto.textContent = "⭐ Puntos: 0";
  respuestaInput.hidden = false;
  botonResponder.hidden = false;
  botonResponder.disabled = false;
  botonReiniciar.hidden = true;
  resultado.textContent = "";
  document.body.style.background = "radial-gradient(circle at top, #284b9b, #10152f 65%)";
  mostrarPregunta();
}

botonResponder.addEventListener("click", verificarRespuesta);
respuestaInput.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") verificarRespuesta();
});
botonReiniciar.addEventListener("click", reiniciarJuego);
mostrarPregunta();
