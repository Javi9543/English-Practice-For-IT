/* ======================================================
   LÓGICA DE LA APP
   Usa los arrays 'estructuras' y 'glosario' de preguntas.js
   (por eso preguntas.js se carga ANTES en el index.html)
====================================================== */

let estructuraActual = null;

/* ---------- INICIO ---------- */

// Pinta la lista de temas agrupados por 'grupo' + el glosario
function pintarInicio() {
  const lista = document.getElementById("listaEstructuras");
  lista.innerHTML = "";
  let grupoActual = "";

  estructuras.forEach((e, i) => {
    if (e.grupo !== grupoActual) {
      grupoActual = e.grupo;
      const titulo = document.createElement("div");
      titulo.className = "grupo-titulo";
      titulo.textContent = e.grupo;
      lista.appendChild(titulo);
    }
    const boton = document.createElement("button");
    boton.className = "tema";
    boton.textContent = e.nombre;
    boton.onclick = () => abrirEstructura(i);
    lista.appendChild(boton);
  });

  // Apartado extra: glosario
  const tituloRef = document.createElement("div");
  tituloRef.className = "grupo-titulo";
  tituloRef.textContent = "Reference";
  lista.appendChild(tituloRef);

  const botonGlos = document.createElement("button");
  botonGlos.className = "tema";
  botonGlos.textContent = "English for IT Glossary";
  botonGlos.onclick = abrirGlosario;
  lista.appendChild(botonGlos);
}

function abrirEstructura(i) {
  estructuraActual = estructuras[i];
  document.getElementById("tituloEstructura").textContent = estructuraActual.nombre;
  renderTeoria();
  fcIndice = 0;
  fcVolteada = false;
  renderFlashcard();
  iniciarQuiz();
  mostrarSeccion("estructura");
  mostrarTab("teoria");
}

function volverInicio() {
  mostrarSeccion("inicio");
}

// Enseña una sección y oculta las demás
function mostrarSeccion(id) {
  ["inicio", "estructura", "glosario"].forEach(s => {
    document.getElementById(s).className = (s === id) ? "" : "hidden";
  });
}

/* ---------- PESTAÑAS ---------- */

function mostrarTab(id) {
  const paneles = { teoria: "panelTeoria", flashcards: "panelFlashcards", quiz: "panelQuiz" };
  const tabs    = { teoria: "tabTeoria",   flashcards: "tabFlashcards",   quiz: "tabQuiz" };
  for (const clave in paneles) {
    document.getElementById(paneles[clave]).className = (clave === id) ? "" : "hidden";
    document.getElementById(tabs[clave]).className    = (clave === id) ? "tab active" : "tab";
  }
}

/* ---------- TEORÍA ---------- */

// Pinta la teoría: uso + cómo se forma + ejemplos
function renderTeoria() {
  const t = estructuraActual.teoria;
  let html = "<div class='teoria'>";
  html += "<h3>Use</h3><p>" + t.uso + "</p>";
  html += "<h3>How to form it</h3><ul>";
  t.formacion.forEach(linea => { html += "<li>" + linea + "</li>"; });
  html += "</ul>";
  html += "<h3>Examples</h3><ul>";
  t.ejemplos.forEach(ej => { html += "<li>" + ej + "</li>"; });
  html += "</ul></div>";
  document.getElementById("panelTeoria").innerHTML = html;
}

/* ---------- FLASHCARDS ---------- */

let fcIndice = 0;
let fcVolteada = false;

function renderFlashcard() {
  const fc = estructuraActual.flashcards[fcIndice];
  document.getElementById("flashcard").textContent = fcVolteada ? fc.back : fc.front;
}

function voltear() {
  fcVolteada = !fcVolteada;
  renderFlashcard();
}

function fcSiguiente() {
  fcIndice = (fcIndice + 1) % estructuraActual.flashcards.length;
  fcVolteada = false;
  renderFlashcard();
}

function fcAnterior() {
  const total = estructuraActual.flashcards.length;
  fcIndice = (fcIndice - 1 + total) % total;
  fcVolteada = false;
  renderFlashcard();
}

/* ---------- QUIZ ---------- */

let indice = 0;
let aciertos = 0;
let fallos = [];

function iniciarQuiz() {
  indice = 0;
  aciertos = 0;
  fallos = [];
  document.getElementById("resultado").className = "hidden";
  document.getElementById("progreso").className = "meta";
  document.getElementById("enunciado").style.display = "";
  document.getElementById("opciones").style.display = "";
  mostrarPregunta();
}

function mostrarPregunta() {
  const p = estructuraActual.quiz[indice];
  document.getElementById("progreso").textContent =
    "Question " + (indice + 1) + " / " + estructuraActual.quiz.length;
  document.getElementById("enunciado").textContent = p.pregunta;

  // Un botón por cada opción
  const caja = document.getElementById("opciones");
  caja.innerHTML = "";
  p.opciones.forEach(opcion => {
    const boton = document.createElement("button");
    boton.className = "btn";
    boton.textContent = opcion;
    boton.onclick = () => comprobar(opcion);
    caja.appendChild(boton);
  });

  document.getElementById("feedback").className = "feedback hidden";
  document.getElementById("btnSiguiente").className = "btn-primary hidden";
}

// Feedback inmediato con la explicación
function comprobar(opcionElegida) {
  const p = estructuraActual.quiz[indice];
  const botones = document.querySelectorAll("#opciones .btn");
  const feedback = document.getElementById("feedback");

  botones.forEach(boton => {
    boton.disabled = true;
    if (boton.textContent === p.correcta) boton.classList.add("correct");
    else if (boton.textContent === opcionElegida) boton.classList.add("incorrect");
  });

  if (opcionElegida === p.correcta) {
    aciertos++;
    feedback.className = "feedback ok";
    feedback.textContent = "Correct! " + p.explicacion;
  } else {
    fallos.push(p);
    feedback.className = "feedback bad";
    feedback.textContent = "Incorrect. " + p.explicacion;
  }
  document.getElementById("btnSiguiente").className = "btn-primary";
}

function siguiente() {
  indice++;
  if (indice < estructuraActual.quiz.length) mostrarPregunta();
  else verResultado();
}

// Puntuación final + repaso de errores
function verResultado() {
  document.getElementById("progreso").className = "hidden";
  document.getElementById("enunciado").style.display = "none";
  document.getElementById("opciones").style.display = "none";
  document.getElementById("feedback").className = "feedback hidden";
  document.getElementById("btnSiguiente").className = "btn-primary hidden";

  const res = document.getElementById("resultado");
  res.className = "";
  let html = "<div class='score'>" + aciertos + " / " + estructuraActual.quiz.length + "</div>";
  if (fallos.length === 0) {
    html += "<p>Perfect! No mistakes</p>";
  } else {
    html += "<p>Review your mistakes:</p>";
    fallos.forEach(p => {
      html += "<div class='mistake'>" + p.pregunta +
              "<br><b>Correct answer:</b> " + p.correcta + "</div>";
    });
  }
  html += "<button class='btn-primary' onclick='iniciarQuiz()'>Try again</button>";
  res.innerHTML = html;
}

/* ---------- GLOSARIO ---------- */

function abrirGlosario() {
  document.getElementById("buscador").value = "";
  pintarGlosario("");
  mostrarSeccion("glosario");
}

// Pinta los términos en orden alfabético, agrupados por letra
function pintarGlosario(filtro) {
  const caja = document.getElementById("listaGlosario");
  const f = filtro.toLowerCase();

  const terminos = glosario
    .filter(g => g.term.toLowerCase().includes(f) || g.es.toLowerCase().includes(f))
    .sort((a, b) => a.term.localeCompare(b.term));

  if (terminos.length === 0) {
    caja.innerHTML = "<p>No terms found.</p>";
    return;
  }

  let html = "";
  let letra = "";
  terminos.forEach(g => {
    const inicial = g.term[0].toUpperCase();
    if (inicial !== letra) {
      letra = inicial;
      html += "<div class='glos-letra'>" + letra + "</div>";
    }
    html += "<div class='glos-item'>" +
              "<div class='glos-term'>" + g.term + " <span class='glos-es'>— " + g.es + "</span></div>" +
              "<div class='glos-def'>" + g.def + "</div>" +
            "</div>";
  });
  caja.innerHTML = html;
}

/* ---------- ARRANQUE ---------- */
pintarInicio();
