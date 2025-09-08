// Ruta del archivo: src/lib/db.js

import { Pool } from 'pg';

let pool;

// Verificamos si ya existe una instancia del pool para evitar crear múltiples conexiones
// durante el desarrollo con hot-reloading.
if (!global._pgPool) {
    global._pgPool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false
        }
    });
}
pool = global._pgPool;

export default pool;