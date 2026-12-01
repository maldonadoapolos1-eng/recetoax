document.addEventListener("DOMContentLoaded", () => {
  const botonMenu = document.getElementById("boton-menu");
  const navegacion = document.getElementById("navegacion-principal");
  const anioActual = document.getElementById("anio-actual");

  if (anioActual) {
    anioActual.textContent = String(new Date().getFullYear());
  }

  if (botonMenu && navegacion) {
    const alternarMenu = (abrir) => {
      const estaAbierto = typeof abrir === "boolean"
        ? abrir
        : !navegacion.classList.contains("navegacion--abierta");

      navegacion.classList.toggle("navegacion--abierta", estaAbierto);
      botonMenu.setAttribute("aria-expanded", String(estaAbierto));
      botonMenu.setAttribute(
        "aria-label",
        estaAbierto ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      );
    };

    botonMenu.addEventListener("click", () => alternarMenu());

    navegacion.addEventListener("click", (evento) => {
      if (evento.target instanceof HTMLAnchorElement) {
        alternarMenu(false);
      }
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && navegacion.classList.contains("navegacion--abierta")) {
        alternarMenu(false);
        botonMenu.focus();
      }
    });
  }
});
