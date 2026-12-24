/* Presupuesta Estudios · aviso de cookies y Microsoft Clarity (solo con permiso). Sin dependencias. */
(function () {
  "use strict";
  var CLARITY_ID = "znuztlgpcz";
  var CLAVE = "estudios-cookies";
  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) { /* modo privado */ } }
  var cargada = false;
  function cargarClarity() {
    if (cargada) return;
    cargada = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
  }

  var aviso = document.createElement("div");
  aviso.className = "aviso-cookies";
  aviso.setAttribute("role", "dialog");
  aviso.setAttribute("aria-label", "Cookies");
  aviso.hidden = true;
  aviso.innerHTML = '<p>Usamos cookies de análisis para mejorar la web. <a href="/cookies/">Política de cookies</a></p>' +
    '<div><button type="button" class="boton claro pequeno" data-cookies="no">Rechazar</button>' +
    '<button type="button" class="boton pequeno" data-cookies="si">Aceptar</button></div>';
  document.body.appendChild(aviso);

  aviso.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cookies]");
    if (!b) return;
    var v = b.getAttribute("data-cookies");
    guardar(v);
    aviso.hidden = true;
    if (v === "si") cargarClarity();
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-abrir-cookies]");
    if (!a) return;
    e.preventDefault();
    aviso.hidden = false;
  });

  var decision = leer();
  if (decision === "si") cargarClarity();
  else if (decision !== "no") aviso.hidden = false;

  /* Clics en WhatsApp y teléfono como eventos de Clarity (si está cargada) */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || typeof window.clarity !== "function") return;
    if (a.href.indexOf("wa.me/") > -1) window.clarity("event", "clic_whatsapp");
    else if (a.href.indexOf("tel:") === 0) window.clarity("event", "clic_telefono");
  });
})();
