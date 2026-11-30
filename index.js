const express = require('express');

const app = express();
const PORT = 3000;

// Permite ler o corpo das requisições em JSON
app.use(express.json());

// Serve o front-end da pasta public
app.use(express.static('public'));

// Dados em memória (começam com 3 itens de exemplo)
let hardwares = [
  { id: 1, nome: 'Memória RAM DDR4 8GB', categoria: 'Memória', marca: 'Kingston', quantidade: 15 },
  { id: 2, nome: 'SSD 480GB', categoria: 'Armazenamento', marca: 'Crucial', quantidade: 8 },
  { id: 3, nome: 'Placa de vídeo GTX 1650', categoria: 'Placa de vídeo', marca: 'Nvidia', quantidade: 3 },
];
let proximoId = 4;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
