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

<<<<<<< HEAD
// GET /hardwares -> lista todos
app.get('/hardwares', (req, res) => {
  res.status(200).json(hardwares);
});

// GET /hardwares/:id -> busca um
app.get('/hardwares/:id', (req, res) => {
  const item = hardwares.find((h) => h.id === Number(req.params.id));
  if (!item) return res.status(404).json({ erro: 'Hardware não encontrado' });
  res.status(200).json(item);
});

=======
>>>>>>> f4bfeb2a11c94413b56c518dd58773376869a8a9
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
