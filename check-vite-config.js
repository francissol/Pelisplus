const { createServer } = require('vite');

(async () => {
  try {
    const server = await createServer({
      configFile: './vite.config.js', // Cambia si tu config es TS
    });
    console.log('✅ vite.config se está cargando correctamente');
    await server.close();
  } catch (err) {
    console.error('❌ Error al cargar vite.config:', err);
  }
})();