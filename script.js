const plano = document.querySelector(".plano");
const parcelas = [...plano.querySelectorAll("a")];
const casos = parcelas.map(enlace => document.querySelector(enlace.getAttribute("href")));
const movil = matchMedia("(max-width: 850px)");

function mostrar(indice) {
  parcelas.forEach((enlace, i) => {
    casos[i].hidden = i !== indice;
    if (i === indice) enlace.setAttribute("aria-current", "true");
    else enlace.removeAttribute("aria-current");
  });
}

function elegir(indice) {
  const caso = casos[indice];
  const hash = "#" + caso.id;
  if (location.hash !== hash) history.pushState({ indice }, "", hash);
  plano.classList.add("trazar");
  mostrar(indice);
  if (movil.matches) caso.focus({ preventScroll: true });
  caso.scrollIntoView({ block: movil.matches ? "start" : "nearest" });
}

parcelas.forEach((enlace, indice) => {
  enlace.addEventListener("click", evento => {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    evento.preventDefault();
    elegir(indice);
  });
});

function restaurar(evento) {
  const destino = casos.findIndex(caso => "#" + caso.id === location.hash);
  // Las anclas de otras secciones conservan el caso de esa entrada del historial.
  const indice = destino >= 0 ? destino : history.state?.indice ?? casos.findIndex(c => !c.hidden);
  mostrar(indice);
  history.replaceState({ indice }, "");
  if (destino >= 0) {
    casos[indice].focus({ preventScroll: true });
    casos[indice].scrollIntoView({ block: movil.matches ? "start" : "nearest" });
  } else if (evento && !location.hash) {
    parcelas[indice].focus({ preventScroll: true });
  }
}

window.addEventListener("hashchange", restaurar);
restaurar();
