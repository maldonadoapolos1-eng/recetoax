document.addEventListener("DOMContentLoaded", () => {
  const botonMenu = document.getElementById("boton-menu");
  const navegacion = document.getElementById("navegacion-principal");
  const anioActual = document.getElementById("anio-actual");

  const inputBuscador = document.getElementById("input-buscador");
  const botonLimpiarBusqueda = document.getElementById("boton-limpiar-busqueda");
  const chipsSugerencia = document.querySelectorAll(".chip-sugerencia");
  const contenedorFiltros = document.getElementById("filtros-regiones");
  const contenedorRegiones = document.getElementById("contenedor-regiones");
  const contadorResultados = document.getElementById("contador-resultados");

  const modal = document.getElementById("modal-receta");
  const modalImagen = document.getElementById("modal-imagen");
  const modalRegion = document.getElementById("modal-region");
  const modalCategoria = document.getElementById("modal-categoria");
  const modalTitulo = document.getElementById("modal-titulo");
  const modalDescripcion = document.getElementById("modal-descripcion");
  const modalTiempo = document.getElementById("modal-tiempo");
  const modalPorciones = document.getElementById("modal-porciones");
  const modalDificultad = document.getElementById("modal-dificultad");
  const modalIngredientes = document.getElementById("modal-ingredientes");
  const modalPasos = document.getElementById("modal-pasos");
  const botonCerrarModal = document.getElementById("boton-cerrar-modal");

  let regionActiva = "todas";
  let textoBusqueda = "";
  let ultimoElementoEnfocado = null;

  if (anioActual) {
    anioActual.textContent = String(new Date().getFullYear());
  }

  /* Menú móvil accesible */
  if (botonMenu && navegacion) {
    const alternarMenu = (abrir) => {
      const estaAbierto =
        typeof abrir === "boolean"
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

  /* Utilidades */
  const normalizar = (texto) =>
    String(texto)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const mapaRegiones = new Map(REGIONES_OAXACA.map((region) => [region.id, region]));

  const obtenerRecetasFiltradas = () => {
    const consulta = normalizar(textoBusqueda.trim());

    return RECETAS_OAXACA.filter((receta) => {
      if (regionActiva !== "todas" && receta.regionId !== regionActiva) {
        return false;
      }

      if (!consulta) {
        return true;
      }

      const region = mapaRegiones.get(receta.regionId);
      const textoBuscable = normalizar(
        [
          receta.nombre,
          receta.categoria,
          receta.descripcion,
          region ? region.nombre : "",
          receta.ingredientes.join(" ")
        ].join(" ")
      );

      return textoBuscable.includes(consulta);
    });
  };

  /* Renderizar botones de las 8 regiones */
  const renderizarFiltrosRegiones = () => {
    if (!contenedorFiltros) return;

    const fragmento = document.createDocumentFragment();

    const crearBotonFiltro = (id, etiqueta, cantidad, acento) => {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "filtro-region";
      if (acento) {
        boton.classList.add(`filtro-region--${acento}`);
      }
      if (regionActiva === id) {
        boton.classList.add("filtro-region--activo");
      }
      boton.setAttribute("role", "tab");
      boton.setAttribute("aria-selected", String(regionActiva === id));
      boton.dataset.regionId = id;

      const spanTexto = document.createElement("span");
      spanTexto.textContent = etiqueta;

      const spanCantidad = document.createElement("span");
      spanCantidad.className = "filtro-region__cantidad";
      spanCantidad.textContent = String(cantidad);

      boton.append(spanTexto, spanCantidad);
      return boton;
    };

    fragmento.appendChild(
      crearBotonFiltro("todas", "Todas las regiones", RECETAS_OAXACA.length, "")
    );

    REGIONES_OAXACA.forEach((region) => {
      const totalRegion = RECETAS_OAXACA.filter((r) => r.regionId === region.id).length;
      fragmento.appendChild(
        crearBotonFiltro(region.id, `${region.numero}. ${region.nombre}`, totalRegion, region.acento)
      );
    });

    contenedorFiltros.replaceChildren(fragmento);
  };

  /* Crear tarjeta de platillo */
  const crearTarjetaReceta = (receta, region) => {
    const articulo = document.createElement("article");
    articulo.className = `tarjeta-receta tarjeta-receta--${region.acento}`;

    const botonTarjeta = document.createElement("button");
    botonTarjeta.type = "button";
    botonTarjeta.className = "tarjeta-receta__boton";
    botonTarjeta.setAttribute("aria-label", `Ver receta completa de ${receta.nombre}`);
    botonTarjeta.addEventListener("click", () => abrirModalReceta(receta));

    const media = document.createElement("div");
    media.className = "tarjeta-receta__media";

    const imagen = document.createElement("img");
    imagen.className = "tarjeta-receta__imagen";
    imagen.src = receta.imagen;
    imagen.alt = receta.nombre;
    imagen.loading = "lazy";

    const etiquetaCategoria = document.createElement("span");
    etiquetaCategoria.className = "tarjeta-receta__categoria";
    etiquetaCategoria.textContent = receta.categoria;

    media.append(imagen, etiquetaCategoria);

    const cuerpo = document.createElement("div");
    cuerpo.className = "tarjeta-receta__cuerpo";

    const titulo = document.createElement("h3");
    titulo.className = "tarjeta-receta__titulo";
    titulo.textContent = receta.nombre;

    const descripcion = document.createElement("p");
    descripcion.className = "tarjeta-receta__descripcion";
    descripcion.textContent = receta.descripcion;

    const pieTarjeta = document.createElement("div");
    pieTarjeta.className = "tarjeta-receta__pie";

    const meta = document.createElement("span");
    meta.className = "tarjeta-receta__meta";
    meta.textContent = `${receta.tiempo} · ${receta.porciones}`;

    const cta = document.createElement("span");
    cta.className = "tarjeta-receta__cta";
    cta.textContent = "Ver receta →";

    pieTarjeta.append(meta, cta);
    cuerpo.append(titulo, descripcion, pieTarjeta);
    botonTarjeta.append(media, cuerpo);
    articulo.appendChild(botonTarjeta);

    return articulo;
  };

  /* Renderizar secciones por región */
  const renderizarCatalogo = () => {
    if (!contenedorRegiones) return;

    const recetasFiltradas = obtenerRecetasFiltradas();

    if (contadorResultados) {
      const total = recetasFiltradas.length;
      const textoBase = total === 1 ? "1 platillo encontrado" : `${total} platillos encontrados`;
      contadorResultados.textContent = textoBusqueda.trim()
        ? `${textoBase} para "${textoBusqueda.trim()}"`
        : textoBase;
    }

    if (recetasFiltradas.length === 0) {
      const estadoVacio = document.createElement("div");
      estadoVacio.className = "estado-vacio";

      const tituloVacio = document.createElement("h3");
      tituloVacio.className = "estado-vacio__titulo";
      tituloVacio.textContent = "No encontramos platillos con esa búsqueda";

      const textoVacio = document.createElement("p");
      textoVacio.className = "estado-vacio__texto";
      textoVacio.textContent =
        "Intenta con otro nombre, un ingrediente (como maíz, chile o acuyo) o vuelve a mostrar todas las regiones.";

      const botonRestablecer = document.createElement("button");
      botonRestablecer.type = "button";
      botonRestablecer.className = "boton boton--primario";
      botonRestablecer.textContent = "Mostrar todas las recetas";
      botonRestablecer.addEventListener("click", () => {
        textoBusqueda = "";
        regionActiva = "todas";
        if (inputBuscador) inputBuscador.value = "";
        if (botonLimpiarBusqueda) botonLimpiarBusqueda.hidden = true;
        renderizarFiltrosRegiones();
        renderizarCatalogo();
      });

      estadoVacio.append(tituloVacio, textoVacio, botonRestablecer);
      contenedorRegiones.replaceChildren(estadoVacio);
      return;
    }

    const fragmento = document.createDocumentFragment();

    REGIONES_OAXACA.forEach((region) => {
      const platillosRegion = recetasFiltradas.filter((r) => r.regionId === region.id);
      if (platillosRegion.length === 0) return;

      const seccion = document.createElement("section");
      seccion.className = `bloque-region bloque-region--${region.acento}`;
      seccion.id = `region-${region.id}`;
      seccion.setAttribute("aria-labelledby", `titulo-${region.id}`);

      const cabecera = document.createElement("header");
      cabecera.className = "bloque-region__cabecera";

      const insigniaNumero = document.createElement("span");
      insigniaNumero.className = "bloque-region__numero";
      insigniaNumero.textContent = `Región ${region.numero}`;

      const titulo = document.createElement("h2");
      titulo.id = `titulo-${region.id}`;
      titulo.className = "bloque-region__titulo";
      titulo.textContent = region.nombre;

      const subtitulo = document.createElement("p");
      subtitulo.className = "bloque-region__subtitulo";
      subtitulo.textContent = region.subtitulo;

      const descripcion = document.createElement("p");
      descripcion.className = "bloque-region__descripcion";
      descripcion.textContent = region.descripcion;

      cabecera.append(insigniaNumero, titulo, subtitulo, descripcion);

      const rejilla = document.createElement("div");
      rejilla.className = "rejilla-recetas";

      platillosRegion.forEach((receta) => {
        rejilla.appendChild(crearTarjetaReceta(receta, region));
      });

      seccion.append(cabecera, rejilla);
      fragmento.appendChild(seccion);
    });

    contenedorRegiones.replaceChildren(fragmento);
  };

  /* Modal de receta */
  const abrirModalReceta = (receta) => {
    if (!modal) return;

    const region = mapaRegiones.get(receta.regionId);
    ultimoElementoEnfocado = document.activeElement;

    modalImagen.src = receta.imagen;
    modalImagen.alt = receta.nombre;
    modalRegion.textContent = region ? region.nombre : "Oaxaca";
    modalCategoria.textContent = receta.categoria;
    modalTitulo.textContent = receta.nombre;
    modalDescripcion.textContent = receta.descripcion;
    modalTiempo.textContent = receta.tiempo;
    modalPorciones.textContent = receta.porciones;
    modalDificultad.textContent = receta.dificultad;

    const fragIngredientes = document.createDocumentFragment();
    receta.ingredientes.forEach((ingrediente, indice) => {
      const item = document.createElement("li");
      item.className = "lista-ingredientes__item";

      const label = document.createElement("label");
      label.className = "ingrediente-check";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = `ing-${receta.id}-${indice}`;

      const span = document.createElement("span");
      span.textContent = ingrediente;

      label.append(checkbox, span);
      item.appendChild(label);
      fragIngredientes.appendChild(item);
    });
    modalIngredientes.replaceChildren(fragIngredientes);

    const fragPasos = document.createDocumentFragment();
    receta.pasos.forEach((paso) => {
      const item = document.createElement("li");
      item.className = "lista-pasos__item";
      item.textContent = paso;
      fragPasos.appendChild(item);
    });
    modalPasos.replaceChildren(fragPasos);

    modal.hidden = false;
    document.body.classList.add("sin-scroll");
    if (botonCerrarModal) {
      botonCerrarModal.focus();
    }
  };

  const cerrarModalReceta = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("sin-scroll");
    if (ultimoElementoEnfocado instanceof HTMLElement) {
      ultimoElementoEnfocado.focus();
    }
  };

  if (modal) {
    modal.addEventListener("click", (evento) => {
      if (evento.target instanceof HTMLElement && evento.target.hasAttribute("data-cerrar-modal")) {
        cerrarModalReceta();
      }
    });
  }

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && modal && !modal.hidden) {
      cerrarModalReceta();
    }
  });

  /* Eventos del buscador y filtros */
  if (inputBuscador) {
    inputBuscador.addEventListener("input", () => {
      textoBusqueda = inputBuscador.value;
      if (botonLimpiarBusqueda) {
        botonLimpiarBusqueda.hidden = textoBusqueda.trim().length === 0;
      }
      renderizarCatalogo();
    });
  }

  if (botonLimpiarBusqueda && inputBuscador) {
    botonLimpiarBusqueda.addEventListener("click", () => {
      textoBusqueda = "";
      inputBuscador.value = "";
      botonLimpiarBusqueda.hidden = true;
      renderizarCatalogo();
      inputBuscador.focus();
    });
  }

  chipsSugerencia.forEach((chip) => {
    chip.addEventListener("click", () => {
      const valor = chip.dataset.busqueda || "";
      textoBusqueda = valor;
      regionActiva = "todas";
      if (inputBuscador) {
        inputBuscador.value = valor;
      }
      if (botonLimpiarBusqueda) {
        botonLimpiarBusqueda.hidden = false;
      }
      renderizarFiltrosRegiones();
      renderizarCatalogo();

      const catalogo = document.getElementById("catalogo-regiones");
      if (catalogo) {
        catalogo.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  if (contenedorFiltros) {
    contenedorFiltros.addEventListener("click", (evento) => {
      const boton = evento.target instanceof Element ? evento.target.closest(".filtro-region") : null;
      if (!boton) return;

      regionActiva = boton.dataset.regionId || "todas";
      renderizarFiltrosRegiones();
      renderizarCatalogo();
    });
  }

  /* Render inicial */
  renderizarFiltrosRegiones();
  renderizarCatalogo();
});
