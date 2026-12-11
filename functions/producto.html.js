export async function onRequest(context) {
    // Sitio pausado: servir directamente la página de aviso sin inyectar metadatos de productos
    return context.next();
}
