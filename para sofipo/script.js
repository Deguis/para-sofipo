/* =========================
   TEXTO
========================= */

const text = `
Gracias por aparecer en mi vida.
De verdad.

No sabés lo bien que me hizo encontrarte.
Me cuesta mucho soltarme con las palabras, pero con vos es distinto.

Me la curaste cuando no estaba bien.
Y me la seguís mejorando cada día que estamos,
incluso en los días donde no digo nada
o me hago el boludo.

Con vos me siento tranquilo.
Con vos me siento yo.

Y encima…
sos bien pinche hermosa.
Pero hermosa de verdad,
de esas que no se explican,
que se sienten.

Me encanta todo tu ser.
Tu forma de hablar.
Tu forma de pensar.
Tu forma de sentir.

Me encanta cuando estás feliz.
Cuando estás enojada.
Cuando estás en modo peleona.
Todo de vos me encanta.
Todo de vos me enamora.

Aunque estemos lejos.
Aunque no pueda abrazarte como quisiera.
Aunque te extrañe más de lo que digo.

Aun así,
te elijo.

Quiero que seas mi 14.
Y todos los días que vengan.

Me da miedo decirte todo esto.
Pero lo siento de verdad.
---Boo---
`;

const typedText = document.getElementById("typedText");
const textContainer = document.getElementById("textContainer");

let i = 0;

function typeWriter() {
  if (i < text.length) {
    typedText.innerHTML += text[i] === "\n" ? "<br>" : text[i];
    i++;
    textContainer.scrollTop = textContainer.scrollHeight;
    setTimeout(typeWriter, text[i - 1] === "." ? 600 : 55);
  } else {
    document.getElementById("teAmo").style.display = "block";
    activarMomentoFinal();
    startCounter();
  }
}


/* =========================
   CONTADOR
========================= */

function startCounter() {
  const startDate = new Date("2025-11-02T00:00:00");

  setInterval(() => {
    const now = new Date();

    let months = (now.getFullYear() - startDate.getFullYear()) * 12;
    months += now.getMonth() - startDate.getMonth();

    let days = now.getDate() - startDate.getDate();
    if (days < 0) {
      months--;
      const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += lastMonth.getDate();
    }

    const diff = Math.floor((now - startDate) / 1000);
    const hours = Math.floor((diff / 3600) % 24);
    const minutes = Math.floor((diff / 60) % 60);
    const seconds = diff % 60;

    document.getElementById("counter").innerHTML =
      `💛 Te quiero mushoo desde hace ${months} meses, ${days} días, ${hours} horas, ${minutes} minutos y ${seconds} segundos`;
  }, 1000);
}


/* =========================
   MÚSICA
========================= */

const playlist = [
  "music/por_esos_ojos.mp3",
  "music/sabes.mp3",
  "music/morocha.mp3",
  "music/favela.mp3",
  "music/silueta.mp3",
  "music/cafune.mp3"
];

const music = document.getElementById("music");
let currentSong = Math.floor(Math.random() * playlist.length);

music.volume = 0.5;

function fadeIn() {
  music.volume = 0;
  let v = 0;

  const f = setInterval(() => {
    if (v < 0.5) {
      v += 0.04;
      music.volume = v;
    } else {
      clearInterval(f);
    }
  }, 100);
}

function fadeTo(val) {
  let f = setInterval(() => {
    if (Math.abs(music.volume - val) < 0.01) {
      music.volume = val;
      clearInterval(f);
    } else {
      music.volume += music.volume > val ? -0.01 : 0.01;
    }
  }, 20);
}

function nextRandomSong() {
  let next;
  do {
    next = Math.floor(Math.random() * playlist.length);
  } while (next === currentSong);

  currentSong = next;
}

music.addEventListener("ended", () => {
  nextRandomSong();
  music.src = playlist[currentSong];
  music.play();
  fadeIn();
});

function playCurrentSong() {
  music.src = playlist[currentSong];
  music.play();
  fadeIn();
}


/* =========================
   MOMENTO FINAL
========================= */

function activarMomentoFinal() {
  fadeTo(0.5);
  setTimeout(() => {
    fadeTo(0.5);
  }, 4000);
}


/* =========================
   BOTÓN INICIO
========================= */

const startBtn = document.getElementById("startBtn");
const mensajeBombon = document.getElementById("mensajeBombon");

startBtn.onclick = () => {
  startBtn.classList.remove("temblar");
  void startBtn.offsetWidth;
  startBtn.classList.add("temblar");

  mensajeBombon.classList.add("mostrar");

  playCurrentSong();

  setTimeout(() => {
    startBtn.style.display = "none";
  }, 800);

  setTimeout(() => {
    mensajeBombon.classList.remove("mostrar");
  }, 4000);

  setTimeout(() => {
    mensajeBombon.style.display = "none";
    textContainer.style.display = "block";

    document.getElementById("imagenHover").classList.add("visible");
    document.getElementById("imagenJuego").classList.add("visible");

    setTimeout(typeWriter, 2000);
  }, 4500);
};


/* =========================
   FLOTANTES
========================= */

const images = [
  "img/corazon.png",
  "img/girasol.png",
  "img/foto1.png",
  "img/foto2.png",
  "img/foto3.png"
];

const container = document.querySelector(".floating-container");

function createFloatingImage() {
  const img = document.createElement("img");
  img.src = images[Math.floor(Math.random() * images.length)];
  img.className = "floating-img";
  img.style.left = Math.random() * 100 + "vw";
  img.style.width = (35 + Math.random() * 30) + "px";
  img.style.animationDuration = (25 + Math.random() * 20) + "s";

  container.appendChild(img);

  setTimeout(() => img.remove(), 45000);
}

setInterval(createFloatingImage, 1500);
