// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Te quiero con el alma, como nadie te ha querido", time: 23 },
  { text: "Te quiero cada vez que me hablas", time: 30 },
  { text: "Te quiero cuando alteras mis sentidos", time: 35 },
  { text: "Y me invitas de la mano a tu rincón", time: 37 },
  { text: "Te quiero como nunca había querido mi razón", time: 43 },
  { text: "Te quiero porque quiero ser castillo de tu arena", time: 50 },
  { text: "Te quiero porque ya no existen amores que valen la pena", time: 57 },
  { text: "Vida de mi vida", time: 62 },
  { text: "Gota de agua tibia", time: 69 },
  { text: "Que derrite el hielo en una noche fría", time: 70 },
  { text: "Tú eres la constancia de mi inspiración", time: 75 },
  { text: "Vida de mi vida", time: 77 },
  { text: "Siembra tus semillas", time: 79 },
  { text: "Tu canción es mía, tú eres la armonía", time: 85 },
  { text: "Tú eres el acorde de...", time: 90 },
  { text: "De mi corazón", time: 95 },
  { text: "Te quiero porque siempre imaginé que te amaría", time: 103 },
  { text: "Te quiero en tu mejor momento", time: 108 },
  { text: "Te quiero en las historias de mi vida", time: 112 },
  { text: "Y te quiero porque quiero ser mejor", time: 115 },
  { text: "Te quiero con paciencia cuando hacemos el amor", time: 120 },
  { text: "Te quiero porque quiero ser castillo de tu arena", time: 129 },
  { text: "Te quiero porque ya no existen amores que valen la pena", time: 135 },
  { text: "Vida de mi vida", time: 144 },
  { text: "Gota de agua tibia", time: 150 },
  { text: "Que derrite el hielo en una noche fría", time: 151 },
  { text: "Tú eres la constancia de mi inspiración", time: 156 },
  { text: "Vida de mi vida", time: 160 },
  { text: "Siembra tus semillas", time: 162 },
  { text: "Tu canción es mía, tú eres la armonía", time: 163 },
  { text: "Tú eres el acorde de...", time: 169 },
  { text: "De mi corazón", time: 179 },
  { text: "Vida de mi vida", time: 190 },
  { text: "Gota de agua tibia", time: 192 },
  { text: "Que derrite el hielo en una noche fría", time: 195 },
  { text: "Tú eres la constancia de mi inspiración", time: 200 },
  { text: "Vida de mi vida", time: 205 },
  { text: "Siembra tus semillas", time: 210 },
  { text: "Tu canción es mía, tú eres la armonía", time: 216 },
  { text: "Tú eres el acorde de...", time: 220 },
  { text: "De mi corazón", time: 229 },
  { text: "De mi corazón.", time: 237 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 9
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 316 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);