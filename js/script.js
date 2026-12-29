/* =========================================================
   1. CARTAS  (para agregar una persona, copia un bloque { })
   Los saltos de línea dentro de las comillas ` ` se respetan.
   ========================================================= */
const CARTAS = [
  {
    id: 1,
    nombre: "Angel",
    mensaje: `Primeramente, darle gracias a Dios por permitirte cumplir un año más de vida. Espero que la pases súper en tu día rodeada de toda esa gente que te quiere. Solo me queda desearte lo mejor para tu vida, que sigas siendo esa persona tan echada para adelante, esa a la que nada le queda grande. Que mi Dios te bendiga hoy y siempre y que nunca te falten motivos para sonreír.

Mi gordi, quiero que sepas que te amo mucho y que deseo de corazón que la vida te regale muchas cosas bonitas. Sin más nada que decir.

¡FELIZ CUMPLEAÑOS, MI GORDITA LINDA! 💗`,
    firma: "con amor, Angel",
    fotoCumpleanera: "img/Angelcumpleanera.jpeg",
    fotoPersona: "img/Angelpersona.jpeg"
  },
]

/* =========================================================
   2. ÁLBUM DE RECUERDOS
   ========================================================= */
const RECUERDOS = [
  { foto: "img/otros/recuerdo1.jpeg" },
  { foto: "img/otros/recuerdo2.jpeg" },
  { foto: "img/otros/recuerdo3.jpeg" },
  { foto: "img/otros/recuerdo4.jpeg" },
  { foto: "img/otros/recuerdo5.jpeg" },
  { foto: "img/otros/recuerdo6.jpeg" },
  { foto: "img/otros/recuerdo7.jpeg" },

];

/* ===== Utilidades ===== */
function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto;
  return el;
}

// Foto tipo Polaroid; si el archivo no existe, muestra dónde colocarlo
function polaroid(ruta, descripcion, pie) {
  const figura = crear("figure", "polaroid");
  const imagen = crear("img");
  imagen.alt = descripcion;
  imagen.addEventListener("error", () => {
    imagen.replaceWith(crear("div", "hueco", "Coloca tu foto en " + ruta));
  });
  imagen.src = ruta;
  figura.append(imagen);
  if (pie) figura.append(crear("figcaption", "", pie));
  return figura;
}

/* ===== 3. Portada y música (solo index.html) ===== */
function iniciarPortada() {
  const abrir = document.getElementById("abrir");
  if (!abrir) return;
  const portada = document.getElementById("portada");
  const marco = document.getElementById("marco");
  const audio = document.getElementById("musica");
  const control = document.getElementById("control-musica");

  function actualizar() {
    const sonando = !audio.paused;
    control.textContent = sonando ? "❚❚ Pausar" : "♪ Música";
    control.setAttribute("aria-label", sonando ? "Pausar música" : "Reproducir música");
    control.classList.toggle("sonando", sonando);
  }
  function reproducir() {
    audio.play().catch(() => {
      const falta = audio.error || audio.networkState === audio.NETWORK_NO_SOURCE;
      control.textContent = falta ? "♪ Falta la canción" : "♪ Música";
    });
  }

  audio.addEventListener("play", actualizar);
  audio.addEventListener("pause", actualizar);
  control.addEventListener("click", () => (audio.paused ? reproducir() : audio.pause()));

  // El enlace carga regalo.html dentro del marco; esta página no se recarga
  abrir.addEventListener("click", () => {
    portada.classList.add("oculto");
    marco.classList.remove("oculto");
    control.classList.remove("oculto");
    document.body.classList.add("abierto");
    reproducir();
    marco.focus();
  });
}

/* ===== 4. Sobres y cartas (solo cartas.html) ===== */
function iniciarCartas() {
  const contenedor = document.getElementById("sobres");
  if (!contenedor) return;
  const dialogo = document.getElementById("carta");
  const fotos = document.getElementById("carta-fotos");
  let abriendo = false;

  function mostrar(carta) {
    document.getElementById("carta-nombre").textContent = "De " + carta.nombre;
    document.getElementById("carta-mensaje").textContent = carta.mensaje;
    document.getElementById("carta-firma").textContent = carta.firma;
    fotos.replaceChildren(
      polaroid(carta.fotoCumpleanera, "" + carta.nombre, ""),
      polaroid(carta.fotoPersona, "" + carta.nombre, carta.nombre)
    );
    dialogo.showModal();
    dialogo.scrollTop = 0;
  }

  CARTAS.forEach((carta) => {
    const sobre = crear("button", "sobre");
    sobre.type = "button";
    sobre.setAttribute("aria-label", "Abrir la carta de " + carta.nombre);
    const papel = crear("span", "papel");
    papel.append(crear("span", "solapa"), crear("span", "sello", "♡"));
    sobre.append(papel, crear("span", "", carta.nombre));

    sobre.addEventListener("click", () => {
      if (abriendo) return;
      abriendo = true;
      sobre.classList.add("abriendo");
      setTimeout(() => {
        mostrar(carta);
        sobre.classList.remove("abriendo");
        abriendo = false;
      }, 750);
    });
    contenedor.append(sobre);
  });

  document.getElementById("cerrar-carta").addEventListener("click", () => dialogo.close());
}

/* ===== 5. Galería (solo recuerdos.html) ===== */
function iniciarAlbum() {
  const album = document.getElementById("album");
  if (!album) return;
  RECUERDOS.forEach((r) => album.append(polaroid(r.foto, r.texto, r.texto)));
}

iniciarPortada();
iniciarCartas();
iniciarAlbum();

/* ===== Corazones y flores flotando ===== */
function iniciarFlotantes() {
  if (!document.body.classList.contains("interior")) return;
  const capa = crear("div", "flotantes");
  capa.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 12; i++) {
    capa.append(crear("span", "", i % 2 ? "✿" : "♡"));
  }
  document.body.append(capa);
}
iniciarFlotantes();