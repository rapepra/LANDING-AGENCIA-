/* WebMCP: herramientas para asistentes de IA que navegan con el usuario (si el navegador lo admite) */
(function () {
  "use strict";
  var mc = navigator.modelContext;
  if (!mc || typeof mc.registerTool !== "function") return;
  function texto(t) { return { content: [{ type: "text", text: t }] }; }
  var herramientas = [
    { name: "informacion_estudio",
      description: "Devuelve la información de Presupuesta Estudios (servicios, precios, zonas, casos y contacto) en texto.",
      inputSchema: { type: "object", properties: {} },
      execute: function () { return fetch("/llms-full.txt").then(function (r) { return r.text(); }).then(texto); } },
    { name: "ver_precios",
      description: "Lleva al usuario a los precios de Presupuesta Estudios (web, ficha de Google y varias zonas).",
      inputSchema: { type: "object", properties: {} },
      execute: function () { location.href = "/#precios"; return texto("Mostrando los precios."); } },
    { name: "ver_casos",
      description: "Muestra casos reales de clientes recomendados por Gemini, la IA de Google.",
      inputSchema: { type: "object", properties: {} },
      execute: function () { location.href = "/casos/"; return texto("Mostrando los casos reales."); } },
    { name: "pedir_revision_gratis",
      description: "Abre WhatsApp para pedir a Presupuesta Estudios una revisión gratis de cómo sale un negocio en Google y en la IA.",
      inputSchema: { type: "object", properties: { negocio: { type: "string", description: "Nombre del negocio, oficio y localidad" } } },
      execute: function (args) {
        var m = "Hola, quiero que reviséis cómo sale mi negocio en Google. Mi negocio es: " + ((args && args.negocio) || "");
        window.open("https://wa.me/34623810968?text=" + encodeURIComponent(m), "_blank", "noopener");
        return texto("Abriendo WhatsApp con Presupuesta Estudios.");
      } }
  ];
  herramientas.forEach(function (h) { try { mc.registerTool(h); } catch (e) { /* ya registrada o no admitida */ } });
})();
