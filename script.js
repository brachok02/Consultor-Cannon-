// Consultor Cannon Home — revisión del escáner, diciembre de 2026.
// El catálogo productos.js y sus valores se mantienen sin modificaciones.
const el = id => document.getElementById(id);
const normalizar = codigo => String(codigo ?? "").trim().toUpperCase();
const catalogoSku = new Map();
if (typeof productos !== "undefined" && Array.isArray(productos)) {
    for (const p of productos) {
        const sku = normalizar(p.sku);
        if (!catalogoSku.has(sku)) catalogoSku.set(sku, p);
    }
}
function buscarProducto() {
    const campoSku = el("sku");
    const sku = normalizar(campoSku.value);
    const producto = catalogoSku.get(sku);
    el("mensaje").textContent = "";
    if (producto) {
        const resultado = el("resultado");
        resultado.classList.remove("animado");
        void resultado.offsetWidth;
        resultado.classList.add("animado");
        el("producto").textContent = producto.nombre;
        el("precioBase").textContent = "$" + producto.precioBase.toLocaleString("es-CL");
        el("descuento").textContent = producto.descuento > 0 ? producto.descuento + "%" : "Sin descuento";
        el("precioFinal").textContent = "$" + producto.precioFinal.toLocaleString("es-CL");
    } else {
        el("mensaje").textContent = "No encontramos un producto asociado al código: " + sku + ". Revisa si el código de barras coincide con el SKU de la base.";
        for (const id of ["producto", "precioBase", "descuento", "precioFinal"]) el(id).textContent = "-";
    }
    if (document.activeElement === campoSku) campoSku.select();
}

let sesion = null;
let modoCompleto = false;
let ultimoCodigo = "";
let reiniciando = false;
const informar = texto => { el("estadoEscaner").textContent = texto; };
const sigue = s => !!s && sesion === s && !s.cancelada && !s.leida;
const esActiva = s => sigue(s) && s.lista;
const instrucciones = () => modoCompleto
    ? "Apunta al código completo. La cámara analiza toda la imagen."
    : "Centra el código horizontalmente. Si se ve borroso, aléjalo un poco.";

function controles(s) {
    for (const id of ["zoomMas", "zoomMenos", "linterna", "modoEscaneo"]) el(id).disabled = true;
    if (!esActiva(s)) return;
    el("modoEscaneo").disabled = false;
    const z = s.capacidades.zoom;
    if (z && Number.isFinite(z.min) && Number.isFinite(z.max) && z.max > z.min) {
        el("zoomMas").disabled = s.zoom >= z.max;
        el("zoomMenos").disabled = s.zoom <= z.min;
    }
    el("linterna").disabled = !s.capacidades.torch;
}

// Las restricciones de cámara son opcionales: si no están disponibles,
// la lectura continúa utilizando el enfoque automático del navegador.
async function prepararCamara(s) {
    if (!esActiva(s)) return;
    const video = el("lector").querySelector("video");
    s.track = video?.srcObject?.getVideoTracks()?.[0] || null;
    try { s.capacidades = s.lector.getRunningTrackCapabilities() || {}; } catch (_) {}
    try {
        const caps = s.track?.getCapabilities?.() || {};
        s.capacidades = {...s.capacidades, ...caps};
    } catch (_) {}
    try { s.zoom = s.lector.getRunningTrackSettings().zoom || 1; } catch (_) {}
    controles(s);
    const ajustes = {};
    if (s.capacidades.focusMode?.includes("continuous")) ajustes.focusMode = "continuous";
    if (s.capacidades.exposureMode?.includes("continuous")) ajustes.exposureMode = "continuous";
    if (Object.keys(ajustes).length) {
        try { await s.lector.applyVideoConstraints({advanced:[ajustes]}); } catch (_) {}
    }
}

async function cambiarZoom(paso) {
    const s = sesion;
    if (!esActiva(s) || s.ajustando) return;
    const z = s.capacidades.zoom;
    if (!z) return;
    const step = z.step > 0 ? z.step : 0.1;
    let nuevo = z.min + Math.round((s.zoom + paso - z.min)/step)*step;
    nuevo = Math.min(z.max, Math.max(z.min, nuevo));
    s.ajustando = true;
    try {
        await s.lector.applyVideoConstraints({advanced:[{zoom:nuevo}]});
        if (!esActiva(s)) return;
        s.zoom = s.lector.getRunningTrackSettings().zoom ?? nuevo;
        informar("Zoom " + s.zoom.toFixed(1) + "× · " + instrucciones());
    } catch (_) { if (esActiva(s)) informar("Este teléfono no permite ajustar el zoom."); }
    finally { s.ajustando = false; if (esActiva(s)) controles(s); }
}
async function alternarLinterna() {
    const s = sesion;
    if (!esActiva(s) || s.ajustando || !s.capacidades.torch) return;
    s.ajustando = true;
    try {
        const nueva = !s.linterna;
        await s.lector.applyVideoConstraints({advanced:[{torch:nueva}]});
        if (!esActiva(s)) return;
        s.linterna = nueva;
        el("linterna").textContent = nueva ? "🔦 Apagar" : "🔦 Linterna";
    } catch (_) { if (esActiva(s)) informar("No se pudo activar la linterna."); }
    finally { s.ajustando = false; }
}

function confirmarCodigo(s, codigo) {
    if (!sigue(s)) return;
    s.leida = true;
    el("sku").value = codigo;
    try { navigator.vibrate?.(70); } catch (_) {}
    void cerrarEscaner();
    buscarProducto();
}
function codigoLeido(s, raw) {
    if (!sigue(s)) return;
    const codigo = normalizar(raw);
    if (!codigo) return;
    // Si hay otra etiqueta cerca, seguimos buscando un SKU válido.
    // El usuario puede consultar voluntariamente el código desconocido.
    if (catalogoSku.has(codigo)) {
        confirmarCodigo(s, codigo);
        return;
    }
    if (ultimoCodigo !== codigo) {
        ultimoCodigo = codigo;
        informar("Leído: " + codigo + " · no está en el catálogo. Prueba otro código de la etiqueta.");
        el("consultarNoEncontrado").hidden = false;
    }
}
function consultarUltimoCodigo() {
    if (sesion && ultimoCodigo) confirmarCodigo(sesion, ultimoCodigo);
}

function regionLectura(ancho, alto) {
    // Franja ancha para códigos de barras. Conserva margen para etiquetas largas.
    return {
        width: Math.max(1, Math.floor(ancho * 0.94)),
        height: Math.max(1, Math.floor(alto * 0.68))
    };
}
async function iniciar(s) {
    if (!window.Html5Qrcode || !window.Html5QrcodeSupportedFormats) {
        throw new Error("No se cargó el lector. Comprueba tu conexión a Internet.");
    }
    const F = Html5QrcodeSupportedFormats;
    s.lector = new Html5Qrcode("lector", {
        formatsToSupport: [F.CODE_128,F.CODE_39,F.CODE_93,F.EAN_13,F.EAN_8,F.UPC_A,F.UPC_E,F.ITF,F.CODABAR,F.QR_CODE],
        // La biblioteca 2.3.8 alterna nativo/ZXing cuando están disponibles;
        // no ejecutamos un segundo detector simultáneo.
        experimentalFeatures:{useBarCodeDetectorIfSupported:true},
        verbose:false
    });
    const config = {
        fps:15,
        disableFlip:true,
        videoConstraints:{
            facingMode:{ideal:"environment"},
            width:{ideal:1920},
            height:{ideal:1080}
        }
    };
    if (!modoCompleto) config.qrbox = regionLectura;
    await s.lector.start({facingMode:"environment"}, config, codigo => codigoLeido(s,codigo), () => {});
}
async function abrirEscaner(mantenerModo = false) {
    if (sesion || reiniciando && !mantenerModo) return;
    if (!mantenerModo) modoCompleto = false;
    const s = {lector:null, lista:false, cancelada:false, leida:false, capacidades:{}, zoom:1, linterna:false, ajustando:false, inicio:null, cierre:null, ayuda:null};
    sesion = s;
    ultimoCodigo = "";
    el("sku").blur();
    el("mensaje").textContent = "";
    el("modalEscaner").classList.add("activo");
    el("consultarNoEncontrado").hidden = true;
    el("linterna").textContent = "🔦 Linterna";
    el("modoEscaneo").textContent = modoCompleto ? "Modo rápido" : "Área completa";
    informar("Preparando cámara trasera…");
    controles(s);
    // Guardar la promesa desde el inicio para poder cerrar mientras se otorgan permisos.
    s.inicio = Promise.resolve().then(() => { if (!s.cancelada) return iniciar(s); });
    try {
        await s.inicio;
        if (!sigue(s)) return;
        s.lista = true;
        informar(instrucciones());
        void prepararCamara(s);
        s.ayuda = setTimeout(() => {
            if (esActiva(s) && !ultimoCodigo) informar(modoCompleto
                ? "Si está borroso, aléjalo un poco. Prueba la linterna si hay poca luz."
                : "¿No lo reconoce? Puedes probar Área completa o cambiar el zoom.");
        }, 6500);
    } catch (error) {
        if (sigue(s)) {
            const detalle = error?.message || String(error);
            el("mensaje").textContent = "No se pudo iniciar la cámara. Revisa los permisos o ingresa el SKU manualmente. (" + detalle + ")";
            await cerrarEscaner();
        }
    }
}
function cerrarEscaner() {
    const s = sesion;
    if (!s) return Promise.resolve();
    if (s.cierre) return s.cierre;
    s.cancelada = true;
    clearTimeout(s.ayuda);
    el("modalEscaner").classList.remove("activo");
    controles(s);
    s.cierre = (async () => {
        try { await s.inicio; } catch (_) {}
        const video = el("lector").querySelector("video");
        const tracks = video?.srcObject?.getTracks?.() || [];
        try { if (s.lector?.isScanning) await s.lector.stop(); } catch (_) {}
        for (const track of tracks) { try { track.stop(); } catch (_) {} }
        try { await s.lector?.clear(); } catch (_) { el("lector").textContent = ""; }
        if (sesion === s) sesion = null;
    })();
    return s.cierre;
}
async function alternarModo() {
    if (!esActiva(sesion) || reiniciando) return;
    reiniciando = true;
    modoCompleto = !modoCompleto;
    try {
        await cerrarEscaner();
        await abrirEscaner(true);
    } finally { reiniciando = false; }
}
el("sku").addEventListener("keydown", event => {
    if (event.key === "Enter") buscarProducto();
});
document.addEventListener("visibilitychange", () => {
    if (document.hidden) void cerrarEscaner();
});
window.addEventListener("pagehide", () => { void cerrarEscaner(); });
