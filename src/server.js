import dotenv from 'dotenv'; //pacote que instalou
dotenv.config();

import app from './app.js'; // pasta do arquivo
import conectarBanco from './config/database.js';
await conectarBanco();

const port = process.env.PORT;

app.listen(port, () => {
    console.log(`API-ESTOQUE-LIONS iniciada na porta ${port}`);
});