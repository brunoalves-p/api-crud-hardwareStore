# API CRUD - Estoque de Hardwares

**Estudante:** Bruno Alves Peres
**Tema:** Estoque de Hardwares

## Descrição do recurso

Cada item (hardware) do estoque possui os campos:

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | número | Gerado automaticamente pela API |
| nome | texto | Nome do hardware (ex.: SSD 480GB) |
| categoria | texto | Tipo do hardware (ex.: Armazenamento) |
| marca | texto | Fabricante (ex.: Crucial) |
| quantidade | número | Quantidade em estoque |

Os dados ficam em um array em memória, ou seja, voltam ao estado inicial (3 itens de exemplo) toda vez que o servidor é reiniciado.

## Como executar

```bash
npm install
node index.js
```

Depois, acesse no navegador: http://localhost:3000

## Testando a API pelo terminal (curl)

**GET /hardwares** - lista todos (200)
```bash
curl -i -X GET http://localhost:3000/hardwares
```

**GET /hardwares/:id** - busca um item (200 ou 404)
```bash
curl -i -X GET http://localhost:3000/hardwares/1
```

**POST /hardwares** - cadastra um item (201 ou 400)
```bash
curl -i -X POST http://localhost:3000/hardwares \
  -H "Content-Type: application/json" \
  -d '{"nome":"Processador Ryzen 5 5600","categoria":"Processador","marca":"AMD","quantidade":5}'
```

**PUT /hardwares/:id** - atualiza um item (200, 400 ou 404)
```bash
curl -i -X PUT http://localhost:3000/hardwares/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Memória RAM DDR4 16GB","categoria":"Memória","marca":"Kingston","quantidade":10}'
```

**DELETE /hardwares/:id** - remove um item (204 ou 404)
```bash
curl -i -X DELETE http://localhost:3000/hardwares/1
```
