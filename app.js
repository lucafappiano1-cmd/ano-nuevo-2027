{
  const ANIO = window.ANIO;
  const PAISES = window.PAISES;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const H = 3600e3;
  const params = (() => { try { return new URLSearchParams(location.search); } catch (e) { return new Map(); } })();

  // ---------- Textos en los dos idiomas ----------
  const T = {
    es: {
      title: "Año Nuevo {y} en el mundo", brand: "Año Nuevo {y}", other: "English", copy: "Copiar link",
      kicker: "El Año Nuevo, país por país", h1: "El <em>{y}</em> da la vuelta al mundo",
      sub: "Empieza en una isla del Pacífico y termina 25 horas después, del otro lado de la línea de cambio de fecha. Mirá cuánto le falta a cada país.",
      mineLeft: "Para tu Año Nuevo faltan", mineDone: "¡Feliz {y}! Tu zona ya lo recibió.", mineNone: "No pudimos leer tu zona horaria.",
      days: "días", hours: "horas", minutes: "minutos", seconds: "segundos", day: "día", hour: "hora", minute: "minuto", second: "segundo",
      pick: "Elegí un país", pickPh: "Buscá un país", pickAria: "Elegir el país de la cuenta regresiva",
      already: "¡Ya es {y}!", whenAt: "{d} h, en tu hora", whenThere: "Allá ya son las {h} del 1 de enero",
      nextup: "Después llega a {n}, en {c}", nextupFirst: "Primero en recibir el año: {n}, en {c}", allDone: "Todo el mundo ya está en {y}.",
      progNone: "Ningún país llegó todavía. Son {t} países y territorios.", progSome: "{n} de {t} países y territorios ya están en {y}.",
      mapTitle: "La medianoche avanza",
      mapLead: "Cada punto es un país, ubicado según su huso horario (de izquierda a derecha) y su latitud. La línea marca dónde son las 12 en este momento: lo que queda a su izquierda ya está en el año nuevo.",
      mapNote: "El eje horizontal es la diferencia con la hora universal (UTC), no la posición geográfica.",
      mapAria: "Mapa de países por huso horario con la línea de la medianoche", equator: "Ecuador",
      listTitle: "Cuánto falta en cada país",
      listLead: "Todos los países del mundo (y algunos territorios), agrupados por el momento en que reciben el año. La hora de cada grupo está en tu hora local. En países con varios husos se toma la ciudad que figura.",
      search: "Buscá un país o ciudad", fAll: "Todos", fLeft: "Les falta", fDone: "Ya festejaron",
      yourTime: "{d} h, tu hora", empty: "No hay países que coincidan.", flagOf: "Bandera de {n}",
      fesTitle: "Cómo se festeja en el mundo", fesLead: "Una costumbre por región, cada una con la fuente de donde sale el dato.",
      curTitle: "Datos para la sobremesa", curLead: "Cosas raras que pasan cuando el mundo se pone de acuerdo en la fecha, pero no en la hora.",
      source: "Fuente: {s}", photo: "Foto: {a} ({l})", madeBy: "Hecha por", rights: "Todos los derechos reservados",
      footTz: "Las horas se calculan en tu navegador con las zonas horarias oficiales (IANA).",
      footCredits: "Banderas: flag-icons (licencia MIT). Lista de países: mledoze/countries (licencia ODbL).",
      happy: "¡Feliz {y}, {n}!", copied: "Link copiado. ¡Compartilo!", copyFail: "Copiá el link desde la barra del navegador.",
      and: " y ", more: " y {n} más"
    },
    en: {
      title: "New Year {y} around the world", brand: "New Year {y}", other: "Español", copy: "Copy link",
      kicker: "New Year, country by country", h1: "<em>{y}</em> travels around the world",
      sub: "It starts on a Pacific island and ends 25 hours later, on the other side of the International Date Line. See how long each country has left.",
      mineLeft: "Time left until your New Year", mineDone: "Happy {y}! Your time zone is already there.", mineNone: "We couldn't read your time zone.",
      days: "days", hours: "hours", minutes: "minutes", seconds: "seconds", day: "day", hour: "hour", minute: "minute", second: "second",
      pick: "Pick a country", pickPh: "Search for a country", pickAria: "Choose the country for the countdown",
      already: "It's {y}!", whenAt: "{d}, your time", whenThere: "It's already {h} on January 1 there",
      nextup: "Next up: {n}, in {c}", nextupFirst: "First to ring in the year: {n}, in {c}", allDone: "The whole world is in {y} now.",
      progNone: "No country is there yet. There are {t} countries and territories.", progSome: "{n} of {t} countries and territories are already in {y}.",
      mapTitle: "Midnight on the move",
      mapLead: "Each dot is a country, placed by its time zone (left to right) and its latitude. The line marks where it is midnight right now: everything to its left is already in the new year.",
      mapNote: "The horizontal axis is the offset from Coordinated Universal Time (UTC), not geographic position.",
      mapAria: "Map of countries by time zone with the midnight line", equator: "Equator",
      listTitle: "Time left in every country",
      listLead: "Every country in the world (plus a few territories), grouped by the moment they ring in the year. Each group's time is shown in your local time. For countries with several time zones, the listed city is used.",
      search: "Search for a country or city", fAll: "All", fLeft: "Still waiting", fDone: "Already celebrating",
      yourTime: "{d}, your time", empty: "No countries match.", flagOf: "Flag of {n}",
      fesTitle: "How the world celebrates", fesLead: "One custom per region, each with the source it comes from.",
      curTitle: "Fun facts for the party", curLead: "Odd things that happen when the world agrees on the date, but not on the time.",
      source: "Source: {s}", photo: "Photo: {a} ({l})", madeBy: "Made by", rights: "All rights reserved",
      footTz: "Times are calculated in your browser using the official time zones (IANA).",
      footCredits: "Flags: flag-icons (MIT license). Country list: mledoze/countries (ODbL license).",
      happy: "Happy {y}, {n}!", copied: "Link copied. Share it!", copyFail: "Copy the link from your browser's address bar.",
      and: " and ", more: " and {n} more"
    }
  };
  const guardado = (() => { try { return localStorage.getItem("idioma"); } catch (e) { return null; } })();
  let lang = params.get("lang") === "en" || params.get("lang") === "es" ? params.get("lang")
    : guardado === "en" || guardado === "es" ? guardado
    : (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
  const t = (k, v = {}) => T[lang][k].replace(/\{(\w)\}/g, (_, x) => v[x] ?? "");
  const loc = () => lang === "es" ? "es-AR" : "en-US";

  // ---------- Reloj ----------
  // Con ?ahora=2026-12-31T09:59:50Z se puede simular otro momento (para probar o grabar).
  let desfase = 0;
  { const q = params.get("ahora"), x = q ? Date.parse(q) : NaN; if (!isNaN(x)) desfase = x - Date.now(); }
  const ahora = () => Date.now() + desfase;

  // Diferencia de una zona con UTC, en milisegundos, en un instante dado.
  const fmts = {};
  const offset = (tz, ms) => {
    const f = fmts[tz] || (fmts[tz] = new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
      hour: "numeric", minute: "numeric", second: "numeric"
    }));
    const p = {};
    for (const x of f.formatToParts(new Date(ms))) p[x.type] = x.value;
    const local = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return Math.round((local - Math.floor(ms / 1000) * 1000) / 60000) * 60000;
  };
  // Instante (UTC) en que empieza el 1 de enero en esa zona.
  const medianoche = tz => {
    const base = Date.UTC(ANIO, 0, 1);
    let x = base - offset(tz, base - 12 * H);
    const o2 = offset(tz, x);
    if (base - o2 !== x) x = base - o2;
    return x;
  };

  const tzLocal = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return null; } })();
  let fDia, fHM, fHora = {};
  const prepararFormatos = () => {
    fDia = new Intl.DateTimeFormat(loc(), { weekday: "short", day: "numeric", month: "short" });
    fHM = new Intl.DateTimeFormat(loc(), { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    fHora = {};
  };
  const cuando = ms => fDia.format(new Date(ms)).replace(/,/g, "") + ", " + fHM.format(new Date(ms));
  const horaDe = tz => fHora[tz] || (fHora[tz] = new Intl.DateTimeFormat(loc(), { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }));
  const pad = n => String(n).padStart(2, "0");
  const hs = () => lang === "es" ? " h" : "";
  const fmtOff = ms => {
    const m = Math.round(ms / 60000), s = m < 0 ? "−" : "+", a = Math.abs(m);
    return "UTC" + s + Math.floor(a / 60) + (a % 60 ? ":" + pad(a % 60) : "");
  };
  const partes = ms => {
    const s = Math.max(0, Math.floor(ms / 1000));
    return { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  };
  // Hasta 99 horas se muestra HH:MM:SS; más lejos (el resto del año) se agregan los días: "245 d 10:20:05".
  const reloj = ms => {
    const p = partes(ms), hh = p.d * 24 + p.h;
    if (hh < 100) return pad(hh) + ":" + pad(p.m) + ":" + pad(p.s);
    return p.d + " d " + pad(p.h) + ":" + pad(p.m) + ":" + pad(p.s);
  };

  // ---------- Datos calculados ----------
  const lista = PAISES.map((p, i) => ({ ...p, i, t: medianoche(p.tz), off: offset(p.tz, Date.UTC(ANIO, 0, 1)) }));
  const grupos = [];
  for (const p of [...lista].sort((a, b) => a.t - b.t || a.i - b.i)) {
    const g = grupos[grupos.length - 1];
    if (g && g.t === p.t) g.paises.push(p); else grupos.push({ t: p.t, paises: [p] });
  }
  const nombre = p => lang === "es" ? p.nombre : p.en;
  const ciudad = p => !p.ciudad ? "" : lang === "es" ? p.ciudad : (window.CIUDADES_EN[p.ciudad] || p.ciudad);
  const nota = p => !p.nota ? "" : lang === "es" ? p.nota : (window.NOTAS_EN[p.code] || "");
  const etiqueta = p => nombre(p) + (p.code === "us" && p.ciudad ? " (" + ciudad(p) + ")" : "");
  const paisesN = new Set(lista.map(p => p.code)).size;
  const hechosN = now => { const n = new Set(); for (const p of lista) if (now >= p.t) n.add(p.code); return n.size; };
  const unir = ns => ns.length > 3 ? ns.slice(0, 2).join(", ") + t("more", { n: ns.length - 2 })
    : ns.length === 3 ? ns[0] + ", " + ns[1] + t("and") + ns[2] : ns.join(t("and"));
  const miT = tzLocal ? medianoche(tzLocal) : null;
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  // ---------- País elegido en la portada (Kiribati de entrada) ----------
  let elegido = lista.find(p => p.code === "ki");
  { const q = (params.get("pais") || "").toLowerCase(); const f = lista.find(p => p.code === q); if (f) elegido = f; }
  const inputPais = $("pais-hero");
  const llenarOpciones = () => {
    $("lista-paises").innerHTML = [...lista].sort((a, b) => etiqueta(a).localeCompare(etiqueta(b), loc()))
      .map(p => `<option value="${esc(etiqueta(p))}"></option>`).join("");
    inputPais.value = etiqueta(elegido);
  };
  const buscarPais = (v, exacto) => {
    const q = norm(v.trim());
    if (!q) return null;
    const exactoP = lista.find(p => norm(etiqueta(p)) === q || norm(p.nombre) === q || norm(p.en) === q);
    if (exactoP || exacto) return exactoP || null;
    return lista.find(p => norm(etiqueta(p)).startsWith(q) || norm(p.nombre).startsWith(q) || norm(p.en).startsWith(q))
      || lista.find(p => norm(etiqueta(p)).includes(q) || norm(p.nombre).includes(q) || norm(p.en).includes(q)) || null;
  };
  const elegir = p => { elegido = p; inputPais.value = etiqueta(p); pintarElegido(true); };
  inputPais.addEventListener("focus", () => inputPais.select());
  inputPais.addEventListener("input", () => { const p = buscarPais(inputPais.value, true); if (p) { elegir(p); inputPais.blur(); } });
  inputPais.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); const p = buscarPais(inputPais.value, false); if (p) { elegir(p); inputPais.blur(); } }
    if (e.key === "Escape") { inputPais.value = etiqueta(elegido); inputPais.blur(); }
  });
  inputPais.addEventListener("blur", () => { inputPais.value = etiqueta(elegido); });

  const pintarElegido = completo => {
    const now = ahora(), p = elegido;
    if (completo) {
      $("sel-flag").src = "banderas/" + p.code + ".svg";
      $("sel-flag").alt = t("flagOf", { n: nombre(p) });
      $("sel-name").textContent = nombre(p);
      $("sel-place").textContent = [ciudad(p), fmtOff(p.off), nota(p)].filter(Boolean).join(" · ");
    }
    if (now < p.t) {
      $("sel-count").textContent = reloj(p.t - now);
      $("sel-when").textContent = t("whenAt", { d: cuando(p.t) });
    } else {
      $("sel-count").textContent = t("already", { y: ANIO });
      $("sel-when").textContent = now - p.t < 24 * H ? t("whenThere", { h: horaDe(p.tz).format(new Date(now)) }) : "";
    }
  };

  // ---------- Portada ----------
  const pintarPortada = () => {
    const now = ahora();
    const mc = $("mine-clock");
    if (miT !== null && miT > now) {
      const p = partes(miT - now);
      const nombres = { d: ["day", "days"], h: ["hour", "hours"], m: ["minute", "minutes"], s: ["second", "seconds"] };
      for (const k of ["d", "h", "m", "s"]) {
        const el = mc.querySelector(`[data-k="${k}"]`);
        el.textContent = k === "d" ? p[k] : pad(p[k]);
        // "1 día" en singular, el resto en plural.
        if (el.nextElementSibling) el.nextElementSibling.textContent = t(nombres[k][p[k] === 1 ? 0 : 1]);
      }
      $("mine-lbl").textContent = t("mineLeft");
      mc.style.display = "";
    } else {
      $("mine-lbl").textContent = miT === null ? t("mineNone") : t("mineDone", { y: ANIO });
      mc.style.display = "none";
    }
    pintarElegido(false);
    const gi = grupos.findIndex(g => g.t > now);
    if (gi === -1) $("nextup").textContent = t("allDone", { y: ANIO });
    else {
      const ns = [...new Set(grupos[gi].paises.map(nombre))];
      $("nextup").textContent = t(gi === 0 ? "nextupFirst" : "nextup", { n: unir(ns), c: reloj(grupos[gi].t - now) });
    }
    const hechos = hechosN(now);
    $("prog").style.width = (hechos / paisesN * 100) + "%";
    $("prog-txt").textContent = hechos === 0 ? t("progNone", { t: paisesN }) : t("progSome", { n: hechos, t: paisesN, y: ANIO });
  };

  // ---------- Lista de países ----------
  let filtro = "todos", texto = "";
  const pintarLista = () => {
    const now = ahora();
    const q = norm(texto.trim());
    const html = grupos.map((g, gi) => {
      const ya = now >= g.t;
      if (filtro === "faltan" && ya) return "";
      if (filtro === "ya" && !ya) return "";
      const ps = g.paises.filter(p => !q || norm(p.nombre + " " + p.en + " " + p.ciudad + " " + ciudad(p)).includes(q));
      if (!ps.length) return "";
      return `<div class="group${ya ? " done" : ""}">
        <div class="t"><b data-c="${gi}">${ya ? esc(t("already", { y: ANIO })) : reloj(g.t - now)}</b>
          <span>${esc(t("yourTime", { d: cuando(g.t) }))}</span>
          <span class="off">${esc(fmtOff(g.paises[0].off))}</span></div>
        <div class="cards">${ps.map(p => `<div class="pais">
          <img src="banderas/${esc(p.code)}.svg" alt="${esc(t("flagOf", { n: nombre(p) }))}" loading="lazy" width="42" height="31">
          <div><strong>${esc(nombre(p))}</strong>
          <small>${ciudad(p) ? esc(ciudad(p)) + " · " : ""}<span class="hora" data-tz="${esc(p.tz)}">${esc(horaDe(p.tz).format(new Date(now)) + hs())}</span></small>
          ${nota(p) ? `<small>${esc(nota(p))}</small>` : ""}</div></div>`).join("")}</div>
      </div>`;
    }).join("");
    $("lista").innerHTML = html || `<p class="empty">${esc(t("empty"))}</p>`;
  };
  $("buscar").addEventListener("input", e => { texto = e.target.value; pintarLista(); });
  for (const [id, f] of [["f-todos", "todos"], ["f-faltan", "faltan"], ["f-ya", "ya"]]) {
    $(id).addEventListener("click", () => {
      filtro = f;
      for (const b of ["f-todos", "f-faltan", "f-ya"]) $(b).setAttribute("aria-pressed", b === id ? "true" : "false");
      pintarLista();
    });
  }

  // ---------- Velocidad del carrusel ----------
  // Normalmente va al doble de velocidad; con el mouse encima (o el foco del teclado) baja
  // de a poco a la velocidad base. Se cambia el ritmo de la animación sin cortarla, así no salta.
  const RAPIDO = 2, LENTO = 1;
  let objetivo = RAPIDO, ritmo = RAPIDO, rafVel = 0;
  const aplicarRitmo = () => {
    for (const a of document.getAnimations ? document.getAnimations() : []) {
      if (a.animationName === "desliza") a.playbackRate = ritmo;
    }
  };
  const velocidadCarrusel = (inmediato) => {
    if (inmediato) { ritmo = objetivo; aplicarRitmo(); return; }
    cancelAnimationFrame(rafVel);
    const paso = () => {
      ritmo += (objetivo - ritmo) * 0.12;
      if (Math.abs(objetivo - ritmo) < 0.01) ritmo = objetivo;
      aplicarRitmo();
      if (ritmo !== objetivo) rafVel = requestAnimationFrame(paso);
    };
    rafVel = requestAnimationFrame(paso);
  };
  {
    const car = $("fgrid");
    const lento = () => { objetivo = LENTO; velocidadCarrusel(); };
    let encima = false;
    const rapido = () => { if (!encima && !car.contains(document.activeElement)) { objetivo = RAPIDO; velocidadCarrusel(); } };
    car.addEventListener("mouseenter", () => { encima = true; lento(); });
    car.addEventListener("mouseleave", () => { encima = false; rapido(); });
    car.addEventListener("focusin", lento);
    car.addEventListener("focusout", () => setTimeout(rapido, 0));
  }

  // ---------- Festejos y curiosidades ----------
  const pintarTextos = () => {
    const fe = (lang === "es" ? window.FESTEJOS : window.FESTEJOS.map((f, i) => ({ ...f, ...window.FESTEJOS_EN[i] })))
      .map((f, i) => ({ ...f, foto: (window.FOTOS_FESTEJOS || [])[i] }));
    // Foto arriba de la tarjeta con su crédito (autor y licencia) enlazado a la página de Commons.
    const foto = (ph, copia) => {
      if (!ph) return `<div class="foto vacia" aria-hidden="true"></div>`;
      const lic = lang === "en" && ph.lic === "Dominio público" ? "Public domain" : ph.lic;
      const lugar = ph.lugar ? ph.lugar[lang] + " · " : "";
      return `<figure class="foto"><img src="${esc(ph.src)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">
        <figcaption><a href="${esc(ph.pagina)}" target="_blank" rel="noopener"${copia ? ' tabindex="-1"' : ""}>${esc(lugar + t("photo", { a: ph.autor, l: lic }))}</a></figcaption></figure>`;
    };
    // Carrusel en dos filas que se mueven en sentidos opuestos. Cada fila va duplicada para que el loop no tenga cortes;
    // la copia queda oculta para lectores de pantalla y fuera del orden de tabulación.
    const tarjeta = (f, copia) => `<article class="fcard"${copia ? ' aria-hidden="true"' : ""}>${foto(f.foto, copia)}
      <p class="reg">${esc(f.region)}</p><h3>${esc(f.titulo)}</h3><p>${esc(f.texto)}</p>
      <a href="${esc(f.url)}" target="_blank" rel="noopener"${copia ? ' tabindex="-1"' : ""}>${esc(t("source", { s: f.fuente }))}</a></article>`;
    const mitad = Math.ceil(fe.length / 2);
    const fila = (items, inv) => `<div class="fila${inv ? " inv" : ""}">${items.map(f => tarjeta(f, false)).join("")}${quieto ? "" : items.map(f => tarjeta(f, true)).join("")}</div>`;
    $("fgrid").innerHTML = fila(fe.slice(0, mitad), false) + fila(fe.slice(mitad), true);
    velocidadCarrusel(true);
    const cu = lang === "es" ? window.CURIOSIDADES : window.CURIOSIDADES.map((c, i) => ({ ...c, ...window.CURIOSIDADES_EN[i] }));
    $("cgrid").innerHTML = cu.map((c, i) => `<article class="ccard">${foto((window.FOTOS_CURIOSIDADES || [])[i], false)}
      <h3>${esc(c.titulo)}</h3><p>${esc(c.texto)}</p>
      ${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(t("source", { s: c.fuente }))}</a>` : ""}</article>`).join("");
  };

  // ---------- Mapa de husos ----------
  const svg = $("mapa");
  let mapaW = 0;
  const actualizarMapa = () => {
    if (!mapaW) return;
    const W = mapaW, Hh = svg.clientHeight, padX = 28, padT = 26, padB = 34;
    const now = ahora();
    const oMid = (Date.UTC(ANIO, 0, 1) - now) / H; // huso donde ahora son las 00:00
    const xm = padX + (14 - Math.max(-11.5, Math.min(14.5, oMid))) / 25 * (W - 2 * padX);
    const n = svg.querySelector("#noche");
    if (n) {
      n.innerHTML = oMid <= 14.5 && oMid >= -11.5
        ? `<rect x="${padX - 10}" y="${padT - 12}" width="${Math.max(0, xm - padX + 10)}" height="${Hh - padT - padB + 18}" fill="#e9c46a" opacity=".07"/>
           <line x1="${xm}" x2="${xm}" y1="${padT - 14}" y2="${Hh - padB + 6}" stroke="#e9c46a" stroke-width="2"/>
           <text x="${xm}" y="12" text-anchor="middle" font-size="12" fill="#e9c46a">00:00</text>`
        : "";
    }
    for (const g of svg.querySelectorAll(".pt")) {
      const ya = now >= +g.dataset.m;
      const c = g.querySelectorAll("circle");
      c[0].setAttribute("fill", ya ? "#e9c46a" : "#5b4a26");
      c[1].setAttribute("fill", ya ? "#fff1c9" : "#8a8094");
    }
  };
  const dibujarMapa = () => {
    const W = svg.clientWidth, Hh = svg.clientHeight;
    if (!W) return;
    mapaW = W;
    const padX = 28, padT = 26, padB = 34;
    const x = o => padX + (14 - o) / 25 * (W - 2 * padX);
    const y = lat => padT + (60 - lat) / 100 * (Hh - padT - padB);
    let s = "";
    for (let o = 14; o >= -11; o--) {
      const xx = x(o);
      s += `<line x1="${xx}" x2="${xx}" y1="${padT - 8}" y2="${Hh - padB + 4}" stroke="#221c33" stroke-width="1"/>`;
      if (o % 2 === 0 || W > 760) s += `<text x="${xx}" y="${Hh - 12}" text-anchor="middle" font-size="11" fill="#9a907e">${o > 0 ? "+" + o : o === 0 ? "0" : "−" + -o}</text>`;
    }
    s += `<line x1="${padX}" x2="${W - padX}" y1="${y(0)}" y2="${y(0)}" stroke="#2c2540" stroke-dasharray="3 5"/>`;
    s += `<text x="${W - padX}" y="${y(0) - 6}" font-size="11" fill="#9a907e" text-anchor="end">${esc(t("equator"))}</text>`;
    s += `<g id="noche"></g><g id="puntos"></g>`;
    svg.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
    svg.innerHTML = s;
    puntosMapa = [];
    tipIdx = -1;
    ocultarTip();
    const usados = [];
    let pts = "";
    for (const p of lista) {
      const px = x(p.off / H) + ((p.i * 37) % 9 - 4) * 0.6, py = y(p.lat ?? 0);
      const et = p.code === "us" ? ciudad(p) : nombre(p);
      pts += `<g class="pt" data-m="${p.t}"><circle cx="${px}" cy="${py}" r="6" fill="#5b4a26" opacity=".35"/><circle cx="${px}" cy="${py}" r="2.6" fill="#cfc6b4"/></g>`;
      puntosMapa.push({ x: px, y: py, p });
      if (!p.mapa) continue;
      const lw = et.length * 6.4 + 8;
      const lx = px + 8 + lw > W - 4 ? px - 8 - lw : px + 8;
      const box = [lx, py - 7, lw, 14];
      if (W > 520 && !usados.some(b => box[0] < b[0] + b[2] && b[0] < box[0] + box[2] && box[1] < b[1] + b[3] && b[1] < box[1] + box[3])) {
        usados.push(box);
        pts += `<text x="${lx + (lx < px ? lw - 4 : 0)}" y="${py + 4}" font-size="11.5" fill="#d3cab8" text-anchor="${lx < px ? "end" : "start"}">${esc(et)}</text>`;
      }
    }
    svg.querySelector("#puntos").innerHTML = pts;
    actualizarMapa();
  };

  // Nombre del país al pasar el mouse (o tocar) un punto del mapa
  let puntosMapa = [], tipIdx = -1;
  const tip = document.createElement("div");
  tip.className = "mtip";
  tip.setAttribute("aria-hidden", "true");
  svg.parentNode.appendChild(tip);
  const marcar = (i, on) => {
    const g = svg.querySelectorAll("#puntos .pt")[i];
    if (!g) return;
    const c = g.querySelectorAll("circle");
    c[0].setAttribute("r", on ? 10 : 6);
    c[0].setAttribute("opacity", on ? ".6" : ".35");
    c[1].setAttribute("r", on ? 4 : 2.6);
  };
  const ocultarTip = () => {
    tip.classList.remove("on");
    svg.classList.remove("sobre");
    if (tipIdx >= 0) marcar(tipIdx, false);
    tipIdx = -1;
  };
  const mostrarTip = i => {
    const { x, y, p } = puntosMapa[i];
    if (i !== tipIdx) {
      if (tipIdx >= 0) marcar(tipIdx, false);
      tipIdx = i;
      marcar(i, true);
      const ya = ahora() >= p.t;
      tip.innerHTML = `<img src="banderas/${esc(p.code)}.svg" alt=""><div><b>${esc(etiqueta(p))}</b><span>${esc(ya ? t("already", { y: ANIO }) : t("yourTime", { d: cuando(p.t) }))}</span></div>`;
    }
    svg.classList.add("sobre");
    tip.classList.add("on");
    const box = svg.parentNode, bw = box.clientWidth, tw = tip.offsetWidth, th = tip.offsetHeight;
    const sr = svg.getBoundingClientRect(), br = box.getBoundingClientRect();
    const cx = sr.left - br.left - box.clientLeft + x, cy = sr.top - br.top - box.clientTop + y;
    tip.style.left = Math.max(6, Math.min(bw - tw - 6, cx - tw / 2)) + "px";
    tip.style.top = (cy - th - 14 < 0 ? cy + 16 : cy - th - 14) + "px";
  };
  const buscarPunto = e => {
    const r = svg.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    let best = -1, bd = 14 * 14;
    puntosMapa.forEach((q, i) => { const d = (q.x - mx) ** 2 + (q.y - my) ** 2; if (d < bd) { bd = d; best = i; } });
    if (best >= 0) mostrarTip(best); else ocultarTip();
  };
  svg.addEventListener("pointermove", buscarPunto);
  svg.addEventListener("pointerdown", buscarPunto);
  svg.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") ocultarTip(); });
  document.addEventListener("pointerdown", e => { if (!svg.contains(e.target)) ocultarTip(); });
  const mapaObs = new ResizeObserver(dibujarMapa);

  // ---------- Idioma ----------
  const aplicarIdioma = () => {
    document.documentElement.lang = lang;
    prepararFormatos();
    document.title = t("title", { y: ANIO });
    $("marca").textContent = t("brand", { y: ANIO });
    $("titulo").innerHTML = t("h1", { y: ANIO });
    for (const el of document.querySelectorAll("[data-t]")) el.textContent = t(el.dataset.t);
    $("idioma").textContent = t("other");
    $("idioma").lang = lang === "es" ? "en" : "es";
    $("buscar").placeholder = t("search");
    $("buscar").setAttribute("aria-label", t("search"));
    inputPais.placeholder = t("pickPh");
    inputPais.setAttribute("aria-label", t("pickAria"));
    $("tarjeta").setAttribute("aria-label", t("pick"));
    svg.setAttribute("aria-label", t("mapAria"));
    llenarOpciones();
    pintarTextos();
    pintarLista();
    pintarElegido(true);
    pintarPortada();
    if (mapaW) dibujarMapa();
  };
  $("idioma").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    try { localStorage.setItem("idioma", lang); } catch (e) {}
    aplicarIdioma();
  });

  // ---------- Fuegos al llegar la medianoche ----------
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fc = $("fuegos"), fx = fc.getContext("2d");
  let chispas = [], animando = false;
  const tamFuegos = () => { fc.width = innerWidth * devicePixelRatio; fc.height = innerHeight * devicePixelRatio; };
  addEventListener("resize", tamFuegos); tamFuegos();
  const colores = ["#e9c46a", "#fff1c9", "#ff4f8b", "#ffffff", "#7fe0d0", "#f4a259"];
  const cuadro = () => {
    fx.clearRect(0, 0, fc.width, fc.height);
    chispas = chispas.filter(c => c.vida > 0);
    for (const c of chispas) {
      if (c.delay > 0) { c.delay--; continue; }
      c.x += c.vx; c.y += c.vy; c.vy += 0.05 * devicePixelRatio; c.vx *= 0.985; c.vida--;
      fx.globalAlpha = Math.max(0, c.vida / 100);
      fx.fillStyle = c.col;
      fx.fillRect(c.x, c.y, 2.4 * devicePixelRatio, 2.4 * devicePixelRatio);
    }
    fx.globalAlpha = 1;
    if (chispas.length) requestAnimationFrame(cuadro); else { animando = false; fx.clearRect(0, 0, fc.width, fc.height); }
  };
  const estallido = () => {
    if (quieto) return;
    for (let k = 0; k < 4; k++) {
      const cx = (0.15 + Math.random() * 0.7) * fc.width, cy = (0.15 + Math.random() * 0.35) * fc.height;
      const col = colores[k % colores.length];
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * Math.PI * 2, v = (1 + Math.random() * 4) * devicePixelRatio;
        chispas.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 60 + Math.random() * 40, col, delay: k * 18 });
      }
    }
    if (!animando) { animando = true; requestAnimationFrame(cuadro); }
  };
  let toastT;
  const avisar = txt => {
    const el = $("toast");
    el.textContent = txt;
    el.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove("show"), 6000);
  };

  // ---------- Videos de fondo ----------
  const video = $("video-fondo");
  video.src = innerWidth < 900 ? "media/fuegos-720.mp4" : "media/fuegos-1080.mp4";
  const resto = $("video-resto");
  resto.src = innerWidth < 700 ? "media/chispas-360.mp4" : "media/chispas-540.mp4";
  if (!quieto) {
    video.autoplay = true; resto.autoplay = true;
    video.play().catch(() => {}); resto.play().catch(() => {});
    // El de la portada se pausa cuando no se ve, para no gastar batería.
    new IntersectionObserver(es => { if (es[0].isIntersecting) video.play().catch(() => {}); else video.pause(); }).observe(video);
    document.addEventListener("visibilitychange", () => { if (document.hidden) resto.pause(); else resto.play().catch(() => {}); });
  }

  // ---------- Compartir ----------
  $("compartir").addEventListener("click", async () => {
    const url = location.href.split("?")[0].split("#")[0];
    try { await navigator.clipboard.writeText(url); avisar(t("copied")); }
    catch (e) { avisar(t("copyFail")); }
  });

  // ---------- Ciclo ----------
  const pasados = new Set(grupos.filter(g => ahora() >= g.t).map(g => g.t));
  const tick = () => {
    const now = ahora();
    pintarPortada();
    let cambio = false;
    for (const g of grupos) {
      if (now >= g.t && !pasados.has(g.t)) {
        pasados.add(g.t);
        cambio = true;
        const ns = [...new Set(g.paises.map(nombre))];
        avisar(t("happy", { y: ANIO, n: unir(ns) }));
        estallido();
      }
    }
    if (miT !== null && now >= miT && now - miT < 1500) estallido();
    if (cambio) pintarLista();
    else {
      for (const b of document.querySelectorAll("[data-c]")) {
        const g = grupos[+b.dataset.c];
        b.textContent = now >= g.t ? t("already", { y: ANIO }) : reloj(g.t - now);
      }
      if (new Date(now).getSeconds() === 0) for (const s of document.querySelectorAll(".hora[data-tz]")) s.textContent = horaDe(s.dataset.tz).format(new Date(now)) + hs();
    }
    actualizarMapa();
  };
  aplicarIdioma();
  mapaObs.observe(svg);
  setInterval(tick, 1000);
}
