const express = require('express');
const mysql = require('mysql2');
const readline = require('readline');

const app = express();
const PORT = 3000;

// Pool de conexiones (LA CLAVE)
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Consola interactiva
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Web principal
app.get('/', (req, res) => {
    db.query('SELECT * FROM personas', (err, rows) => {
        if (err) {
            console.error('DB ERROR:', err);
            return res.status(500).send(err.message);
        }


        let html = `
            <h1>Personas registradas</h1>
            <ul>
        `;

        rows.forEach(p => {
            html += `<li><b>${p.nombre}</b> - ${p.cargo}</li>`;
        });

        html += `
            </ul>
            <p>Agrega personas desde la consola del contenedor</p>
        `;

        res.send(html);
    });
});

// Healthcheck REAL
app.get('/health', (req, res) => {
    db.query('SELECT 1', err => {
        if (err) return res.status(500).json({ status: 'DB_DOWN' });
        res.json({ status: 'UP' });
    });
});

// Servidor
app.listen(PORT, () => {
    console.log(`Web running on port ${PORT}`);
    consola();
});

// Consola para insertar datos
function consola() {
    rl.question('Nombre: ', nombre => {
        rl.question('Cargo: ', cargo => {
            db.query(
                'INSERT INTO personas (nombre, cargo) VALUES (?, ?)',
                [nombre, cargo],
                err => {
                    if (err) console.error(err);
                    else console.log('Persona agregada ✔️');
                    consola();
                }
            );
        });
    });
}
