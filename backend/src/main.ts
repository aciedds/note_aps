
import Hapi from "@hapi/hapi";
import { registerNoteRoutes } from './notes'; // Import rute baru
import { createTable } from './db';

const init = async () => {
  await createTable();

  console.log('Memulai server...');
  
    const server = Hapi.server({
        port: 3000,
        host: '0.0.0.0',
        routes: {
            cors: {
                origin: ['*'],
            },
        },
    });

    // Daftarkan rute notes
    registerNoteRoutes(server);

    await server.start();
    console.log('Server berjalan di %s', server.info.uri);
};

process.on('unhandledRejection', (err) => {
    console.log(err);
    process.exit(1);
});

init();