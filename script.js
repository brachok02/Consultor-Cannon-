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
let modoClasico = false;
let ultimoCodigo = "";
let reiniciando = false;
const informar = texto => { el("estadoEscaner").textContent = texto; };
const sigue = s => !!s && sesion === s && !s.cancelada && !s.leida;
const esActiva = s => sigue(s) && s.lista;
const instrucciones = () => modoCompleto
    ? "Apunta al código completo. La cámara analiza toda la imagen."
    : "Centra el código horizontalmente. Si se ve borroso, aléjalo un poco.";

function controles(s) {
    for (const id of ["zoomMas", "zoomMenos", "linterna", "modoEscaneo", "motorEscaneo"]) el(id).disabled = true;
    if (!esActiva(s)) return;
    el("modoEscaneo").disabled = false;
    el("motorEscaneo").disabled = false;
    el("motorEscaneo").textContent = modoClasico ? "Lector veloz" : "Lector clásico";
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
// Se carga de forma independiente: si la red o WebAssembly fallan,
// permanece disponible el lector clásico de la versión anterior.
const formatosRapidos = ["code_128","code_39","code_93","ean_13","ean_8","upc_a","upc_e","itf","codabar","qr_code"];
let cargaMotor = null;
function prepararMotorVeloz() {
    if (cargaMotor) return cargaMotor;
    cargaMotor = (async () => {
        if (!window.WebAssembly) return null;
        if (!window.BarcodeDetectionAPI?.BarcodeDetector) {
            await new Promise((resolve, reject) => {
                const tag = document.createElement("script");
                tag.src = "https://fastly.jsdelivr.net/npm/barcode-detector@3.2.6/dist/iife/ponyfill.min.js";
                tag.async = true;
                tag.onload = resolve;
                tag.onerror = () => reject(new Error("No se pudo cargar ZXing WASM"));
                document.head.appendChild(tag);
            });
        }
        const Motor = window.BarcodeDetectionAPI.BarcodeDetector;
        const disponibles = await Motor.getSupportedFormats();
        const formatos = formatosRapidos.filter(f => disponibles.includes(f));
        if (!formatos.length) return null;
        const detector = new Motor({formats:formatos});
        // Precalentar el módulo con una imagen vacía, sin usar la cámara.
        const blanco = document.createElement("canvas");
        blanco.width = 64; blanco.height = 64;
        const ctx = blanco.getContext("2d");
        ctx.fillStyle = "#fff"; ctx.fillRect(0,0,64,64);
        await detector.detect(blanco);
        return detector;
    })().catch(error => { console.info("Motor veloz no disponible",error); return null; });
    return cargaMotor;
}
function limitarEspera(promise, ms) {
    let timer;
    return Promise.race([promise, new Promise(resolve => { timer = setTimeout(() => resolve(null),ms); })]).finally(() => clearTimeout(timer));
}
class LectorVeloz {
    constructor(s, detector) {
        this.s = s;
        this.detector = detector;
        this.isScanning = false;
        this.stream = null;
        this.video = null;
        this.guia = null;
        this.timer = null;
        this.frame = 0;
        this.errores = 0;
        this.canvas = document.createElement("canvas");
        this.ctx = this.canvas.getContext("2d", {willReadFrequently:true});
        if (!this.ctx) throw new Error("Canvas no disponible");
    }
    getRunningTrackCapabilities() { return this.stream?.getVideoTracks()[0]?.getCapabilities?.() || {}; }
    getRunningTrackSettings() { return this.stream?.getVideoTracks()[0]?.getSettings?.() || {}; }
    applyVideoConstraints(c) { return this.stream.getVideoTracks()[0].applyConstraints(c); }
    actualizarGuia() { if (this.guia) this.guia.classList.toggle("completa", modoCompleto); }
    async start() {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error("La cámara requiere HTTPS y permisos.");
        this.stream = await navigator.mediaDevices.getUserMedia({
            audio:false, video:{facingMode:{ideal:"environment"},width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}}
        });
        if (!sigue(this.s)) { await this.stop(); return; }
        this.video = document.createElement("video");
        this.video.className = "video-veloz";
        this.video.autoplay = true;
        this.video.muted = true;
        this.video.playsInline = true;
        this.video.setAttribute("playsinline","");
        this.guia = document.createElement("div");
        this.guia.className = "guia-veloz";
        this.actualizarGuia();
        el("lector").replaceChildren(this.video,this.guia);
        this.video.srcObject = this.stream;
        await this.video.play();
        if (!sigue(this.s)) { await this.stop(); return; }
        this.isScanning = true;
        this.programar(0);
    }
    programar(ms) {
        if (this.isScanning && sigue(this.s)) this.timer = setTimeout(() => { void this.leer(); },ms);
    }
    async leer() {
        if (!this.isScanning || !sigue(this.s)) return;
        const v = this.video;
        if (!v || v.readyState < 2 || !v.videoWidth || !v.videoHeight) { this.programar(60); return; }
        const paso = this.frame++ % 4;
        const w = v.videoWidth, h = v.videoHeight;
        // Primero una banda estrecha: conserva píxeles por barra y reduce trabajo.
        // Periódicamente ampliar el área y probar la imagen completa para
        // códigos verticales/QR o etiquetas fuera del centro, sin reiniciar.
        const rw = modoCompleto || paso === 3 ? 1 : .94;
        const rh = modoCompleto || paso === 3 ? 1 : paso === 0 || paso === 2 ? .36 : .68;
        const sw = Math.max(1,Math.round(w*rw)), sh = Math.max(1,Math.round(h*rh));
        const sx = Math.floor((w-sw)/2), sy = Math.floor((h-sh)/2);
        // Mantener resolución de origen hasta 1920 px en el lado largo;
        // evita reducir la imagen al tamaño CSS del móvil.
        const escala = Math.min(1,1920/Math.max(sw,sh));
        const dw = Math.max(1,Math.round(sw*escala)), dh = Math.max(1,Math.round(sh*escala));
        try {
            if (this.canvas.width !== dw) this.canvas.width = dw;
            if (this.canvas.height !== dh) this.canvas.height = dh;
            this.ctx.drawImage(v,sx,sy,sw,sh,0,0,dw,dh);
            const resultados = await this.detector.detect(this.canvas);
            if (!this.isScanning || !sigue(this.s)) return;
            this.errores = 0;
            // Si hay varias etiquetas, primero elegir las que existen en catálogo.
            const conocidos = resultados.filter(r => catalogoSku.has(normalizar(r.rawValue)));
            const codigo = conocidos[0]?.rawValue || resultados[0]?.rawValue;
            if (codigo) codigoLeido(this.s,codigo);
        } catch (error) {
            if (!this.isScanning || !sigue(this.s)) return;
            if (++this.errores >= 3) { void usarRespaldo(this.s); return; }
        }
        // No se solapan frames ni se mantiene un intervalo fijo mientras decodifica.
        this.programar(45);
    }
    async stop() {
        this.isScanning = false;
        clearTimeout(this.timer);
        for (const track of this.stream?.getTracks() || []) track.stop();
        if (this.video) { this.video.pause(); this.video.srcObject = null; }
    }
    clear() { el("lector").replaceChildren(); }
}
async function usarRespaldo(s) {
    if (!sigue(s) || reiniciando) return;
    reiniciando = true;
    modoClasico = true;
    try {
        await cerrarEscaner();
        if (!document.hidden) await abrirEscaner(true);
    } finally { reiniciando = false; }
}
async function alternarMotor() {
    const s = sesion;
    if (!esActiva(s) || reiniciando) return;
    reiniciando = true;
    modoClasico = !modoClasico;
    try {
        await cerrarEscaner();
        if (!document.hidden) await abrirEscaner(true);
    } finally { reiniciando = false; }
}
async function iniciar(s) {
    if (!modoClasico) {
        const detector = await limitarEspera(prepararMotorVeloz(),3200);
        if (!sigue(s)) return;
        if (detector) {
            s.motor = "veloz";
            try {
                s.lector = new LectorVeloz(s,detector);
                await s.lector.start();
                return;
            } catch (error) {
                try { await s.lector?.stop(); s.lector?.clear(); } catch (_) {}
                if (!sigue(s)) return;
                // Si el usuario negó permiso, no insistir.
                if (error?.name === "NotAllowedError" || error?.name === "SecurityError") throw error;
                console.info("Cámara en modo veloz no disponible",error);
            }
        }
    }
    if (!sigue(s)) return;
    modoClasico = true;
    s.motor = "clasico";
    await iniciarClasico(s);
}
// Precalentar sin bloquear la búsqueda manual.
void prepararMotorVeloz();

async function iniciarClasico(s) {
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
        informar((s.motor === "veloz" ? "Lector veloz · " : "Lector clásico · ") + instrucciones());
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
    modoCompleto = !modoCompleto;
    if (sesion.motor === "veloz") {
        sesion.lector.actualizarGuia();
        el("modoEscaneo").textContent = modoCompleto ? "Modo rápido" : "Área completa";
        informar(instrucciones());
        return;
    }
    reiniciando = true;
    try {
        await cerrarEscaner();
        if (!document.hidden) await abrirEscaner(true);
    } finally { reiniciando = false; }
}
el("sku").addEventListener("keydown", event => {
    if (event.key === "Enter") buscarProducto();
});
document.addEventListener("visibilitychange", () => {
    if (document.hidden) void cerrarEscaner();
});
window.addEventListener("pagehide", () => { void cerrarEscaner(); });
