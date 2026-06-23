const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createPool({
    host: '***REMOVED***',
    port: 4000,
    user: '***REMOVED***',
    password: '***REMOVED***',
    database: 'unacedula',
    ssl: {rejectUnauthorized: true}
});

app.get('/candidatos', async(req, res) => {
    try {
        const [candidatos] = await db.query('SELECT * FROM candidato');
        res.json({ok:true, candidatos});
    } catch(e) {
        res.status(500).json({error: e.message});
    }
});

app.listen(8080, () => console.log('UP'));
