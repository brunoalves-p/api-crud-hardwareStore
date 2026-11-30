const URL_API = '/hardwares';

const form = document.getElementById('form-hardware');
const campoId = document.getElementById('id');
const campoNome = document.getElementById('nome');
const campoCategoria = document.getElementById('categoria');
const campoMarca = document.getElementById('marca');
const campoQuantidade = document.getElementById('quantidade');
const lista = document.getElementById('lista');
const mensagem = document.getElementById('mensagem');
const tituloForm = document.getElementById('titulo-form');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');

// Mostra uma mensagem visível na tela (tipo: 'erro' ou 'sucesso')
function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = 'mensagem ' + tipo;
  mensagem.hidden = false;
}

function limparMensagem() {
  mensagem.hidden = true;
}

// Busca os itens na API e monta a lista na tela
async function carregarHardwares() {
  try {
    const resposta = await fetch(URL_API);
    const dados = await resposta.json();

    if (!resposta.ok) {
      mostrarMensagem(dados.erro, 'erro');
      return;
    }

    lista.innerHTML = '';

    if (dados.length === 0) {
      const vazio = document.createElement('p');
      vazio.textContent = 'Nenhum hardware cadastrado.';
      lista.appendChild(vazio);
      return;
    }

    dados.forEach((hw) => lista.appendChild(criarItem(hw)));
  } catch (e) {
    mostrarMensagem('Não foi possível conectar ao servidor.', 'erro');
  }
}

// Cria o elemento HTML de um item, com os botões Editar e Excluir
function criarItem(hw) {
  const item = document.createElement('div');
  item.className = 'item';

  const info = document.createElement('div');

  const nome = document.createElement('h3');
  nome.textContent = hw.nome;

  const categoria = document.createElement('p');
  categoria.textContent = 'Categoria: ' + hw.categoria;

  const marca = document.createElement('p');
  marca.textContent = 'Marca: ' + hw.marca;

  const quantidade = document.createElement('p');
  quantidade.textContent = 'Quantidade: ' + hw.quantidade;

  info.append(nome, categoria, marca, quantidade);

  const acoes = document.createElement('div');
  acoes.className = 'acoes';

  const btnEditar = document.createElement('button');
  btnEditar.textContent = 'Editar';
  btnEditar.className = 'editar';
  btnEditar.addEventListener('click', () => iniciarEdicao(hw));

  const btnExcluir = document.createElement('button');
  btnExcluir.textContent = 'Excluir';
  btnExcluir.className = 'excluir';
  btnExcluir.addEventListener('click', () => excluirHardware(hw.id));

  acoes.append(btnEditar, btnExcluir);
  item.append(info, acoes);
  return item;
}

// Envia o formulário: POST se for novo, PUT se estiver editando
form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  limparMensagem();

  const dados = {
    nome: campoNome.value,
    categoria: campoCategoria.value,
    marca: campoMarca.value,
    quantidade: campoQuantidade.value,
  };

  const editando = campoId.value !== '';
  const url = editando ? URL_API + '/' + campoId.value : URL_API;
  const metodo = editando ? 'PUT' : 'POST';

  try {
    const resposta = await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
    const resultado = await resposta.json();

    if (!resposta.ok) {
      mostrarMensagem(resultado.erro, 'erro');
      return;
    }

    mostrarMensagem(editando ? 'Hardware atualizado com sucesso!' : 'Hardware cadastrado com sucesso!', 'sucesso');
    cancelarEdicao();
    carregarHardwares();
  } catch (e) {
    mostrarMensagem('Não foi possível conectar ao servidor.', 'erro');
  }
});

// Preenche o formulário com os dados do item para editar
function iniciarEdicao(hw) {
  limparMensagem();
  campoId.value = hw.id;
  campoNome.value = hw.nome;
  campoCategoria.value = hw.categoria;
  campoMarca.value = hw.marca;
  campoQuantidade.value = hw.quantidade;
  tituloForm.textContent = 'Editar hardware';
  btnSalvar.textContent = 'Salvar alterações';
  btnCancelar.hidden = false;
}

// Volta o formulário para o modo de cadastro
function cancelarEdicao() {
  form.reset();
  campoId.value = '';
  tituloForm.textContent = 'Novo hardware';
  btnSalvar.textContent = 'Cadastrar';
  btnCancelar.hidden = true;
}

btnCancelar.addEventListener('click', () => {
  limparMensagem();
  cancelarEdicao();
});

// Pede confirmação e envia o DELETE
async function excluirHardware(id) {
  if (!confirm('Deseja realmente excluir este hardware?')) return;
  limparMensagem();

  try {
    const resposta = await fetch(URL_API + '/' + id, { method: 'DELETE' });

    if (!resposta.ok) {
      const resultado = await resposta.json();
      mostrarMensagem(resultado.erro, 'erro');
      return;
    }

    mostrarMensagem('Hardware excluído com sucesso!', 'sucesso');
    carregarHardwares();
  } catch (e) {
    mostrarMensagem('Não foi possível conectar ao servidor.', 'erro');
  }
}

// Ao abrir a página, carrega a listagem
carregarHardwares();
