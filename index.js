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

// Valida os campos obrigatórios. Retorna a mensagem de erro ou null se estiver tudo certo
function validar(corpo) {
  if (!corpo.nome || String(corpo.nome).trim() === '') return 'O campo nome é obrigatório';
  if (!corpo.categoria || String(corpo.categoria).trim() === '') return 'O campo categoria é obrigatório';
  if (!corpo.marca || String(corpo.marca).trim() === '') return 'O campo marca é obrigatório';
  if (corpo.quantidade === undefined || corpo.quantidade === null || corpo.quantidade === '' || isNaN(Number(corpo.quantidade)) || Number(corpo.quantidade) < 0) {
    return 'O campo quantidade é obrigatório e deve ser um número maior ou igual a 0';
  }
  return null;
}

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

// POST /hardwares -> cadastra
app.post('/hardwares', (req, res) => {
  const erro = validar(req.body);
  if (erro) return res.status(400).json({ erro });

  const novo = {
    id: proximoId++, // o id é gerado pela API
    nome: req.body.nome.trim(),
    categoria: req.body.categoria.trim(),
    marca: req.body.marca.trim(),
    quantidade: Number(req.body.quantidade),
  };
  hardwares.push(novo);
  res.status(201).json(novo);
});

// PUT /hardwares/:id -> atualiza
app.put('/hardwares/:id', (req, res) => {
  const item = hardwares.find((h) => h.id === Number(req.params.id));
  if (!item) return res.status(404).json({ erro: 'Hardware não encontrado' });

  const erro = validar(req.body);
  if (erro) return res.status(400).json({ erro });

  item.nome = req.body.nome.trim();
  item.categoria = req.body.categoria.trim();
  item.marca = req.body.marca.trim();
  item.quantidade = Number(req.body.quantidade);
  res.status(200).json(item);
});

// DELETE /hardwares/:id -> remove
app.delete('/hardwares/:id', (req, res) => {
  const indice = hardwares.findIndex((h) => h.id === Number(req.params.id));
  if (indice === -1) return res.status(404).json({ erro: 'Hardware não encontrado' });

  hardwares.splice(indice, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
