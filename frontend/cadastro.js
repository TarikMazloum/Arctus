// URL base da API do backend (ajuste caso rode em outro endereço/porta)
const API_BASE = 'http://localhost:3000/api';

// --- Elementos da tela de login ---
const telaLogin = document.getElementById('tela-login');
const formLogin = document.getElementById('form-login');
const mensagemLoginDiv = document.getElementById('mensagem-login');

// --- Elementos da tela de pedido ---
const telaPedido = document.getElementById('tela-pedido');
const nomeAuditorSpan = document.getElementById('nome-auditor');
const especialidadeAuditorSpan = document.getElementById('especialidade-auditor');
const btnSair = document.getElementById('btn-sair');
const formPedido = document.getElementById('form-pedido');
const listaRemedios = document.getElementById('lista-remedios');
const templateLinhaRemedio = document.getElementById('template-linha-remedio');
const buscaRemedio = document.getElementById('busca-remedio');
const mensagemPedidoDiv = document.getElementById('mensagem-pedido');
const tabelaPedidosBody = document.querySelector('#tabela-pedidos tbody');

// ================== LOGIN ==================

// Ao abrir a página, verifica se já existe um auditor logado nesta aba
function verificarSessao() {
  const sessao = sessionStorage.getItem('arctus_sessao');
  if (sessao) {
    const { nome, especialidade } = JSON.parse(sessao);
    entrarNaTelaDePedido(nome, especialidade);
  }
}

formLogin.addEventListener('submit', async (event) => {
  event.preventDefault();

  const usuario = document.getElementById('usuario').value.trim().toLowerCase();
  const senha = document.getElementById('senha').value;

  try {
    const response = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario, senha })
    });

    const resultado = await response.json();

    if (!response.ok) {
      throw new Error(resultado.erro || 'Usuário ou senha inválidos.');
    }

    sessionStorage.setItem('arctus_sessao', JSON.stringify(resultado));
    entrarNaTelaDePedido(resultado.nome, resultado.especialidade);

  } catch (erro) {
    console.error(erro);
    mostrarMensagem(mensagemLoginDiv, erro.message || 'Não foi possível fazer login. Verifique se o servidor está rodando.', 'erro');
  }
});

btnSair.addEventListener('click', () => {
  sessionStorage.removeItem('arctus_sessao');
  telaPedido.classList.add('escondido');
  telaLogin.classList.remove('escondido');
  formLogin.reset();
});

function entrarNaTelaDePedido(nomeAuditor, especialidade) {
  nomeAuditorSpan.textContent = nomeAuditor;
  especialidadeAuditorSpan.textContent = especialidade || '';
  telaLogin.classList.add('escondido');
  telaPedido.classList.remove('escondido');
  carregarRemedios();
  carregarPedidos();
}

// ================== LISTA DE REMÉDIOS (com busca e +/- de quantidade) ==================

let catalogoRemedios = [];

// Busca no backend os remédios cadastrados e monta uma linha com stepper para cada um
async function carregarRemedios() {
  try {
    const response = await fetch(`${API_BASE}/remedios`);
    catalogoRemedios = await response.json();
    renderizarListaRemedios(catalogoRemedios);
  } catch (erro) {
    console.error('Erro ao carregar remédios:', erro);
    listaRemedios.innerHTML = '<p>Não foi possível carregar a lista de remédios.</p>';
  }
}

function renderizarListaRemedios(remedios) {
  // Guarda as quantidades já escolhidas antes de re-renderizar (ex: durante uma busca)
  const quantidadesAtuais = {};
  listaRemedios.querySelectorAll('.linha-remedio').forEach((linha) => {
    quantidadesAtuais[linha.dataset.remedioId] = linha.querySelector('.valor-qtd').textContent;
  });

  listaRemedios.innerHTML = '';

  remedios.forEach((remedio) => {
    const linha = templateLinhaRemedio.content.firstElementChild.cloneNode(true);
    linha.dataset.remedioId = remedio.id;
    linha.querySelector('.nome-remedio').textContent = remedio.nome;

    const valorQtd = linha.querySelector('.valor-qtd');
    valorQtd.textContent = quantidadesAtuais[remedio.id] || '0';

    linha.querySelector('.btn-mais').addEventListener('click', () => {
      valorQtd.textContent = parseInt(valorQtd.textContent, 10) + 1;
    });

    linha.querySelector('.btn-menos').addEventListener('click', () => {
      const atual = parseInt(valorQtd.textContent, 10);
      if (atual > 0) {
        valorQtd.textContent = atual - 1;
      }
    });

    listaRemedios.appendChild(linha);
  });
}

// Filtra a lista de remédios enquanto o usuário digita na busca
buscaRemedio.addEventListener('input', () => {
  const termo = buscaRemedio.value.trim().toLowerCase();
  const filtrados = catalogoRemedios.filter((r) => r.nome.toLowerCase().includes(termo));
  renderizarListaRemedios(filtrados);
});

// ================== ENVIO DO PEDIDO ==================

formPedido.addEventListener('submit', async (event) => {
  event.preventDefault();

  const sessao = JSON.parse(sessionStorage.getItem('arctus_sessao') || '{}');
  const auditor = sessao.nome;

  // Monta a lista de itens a partir das linhas com quantidade maior que zero
  const itens = [...listaRemedios.querySelectorAll('.linha-remedio')]
    .map((linha) => ({
      remedio_id: parseInt(linha.dataset.remedioId, 10),
      quantidade: parseInt(linha.querySelector('.valor-qtd').textContent, 10)
    }))
    .filter((item) => item.quantidade > 0);

  if (itens.length === 0) {
    mostrarMensagem(mensagemPedidoDiv, 'Selecione a quantidade de pelo menos um remédio.', 'erro');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/pedidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ auditor, itens })
    });

    if (!response.ok) {
      const erro = await response.json().catch(() => ({}));
      throw new Error(erro.erro || 'Erro ao enviar pedido para o servidor.');
    }

    const resultado = await response.json();

    mostrarMensagem(mensagemPedidoDiv, 'Pedido enviado com sucesso! Nº ' + resultado.id, 'sucesso');
    resetarQuantidades();
    carregarPedidos();

  } catch (erro) {
    console.error(erro);
    mostrarMensagem(mensagemPedidoDiv, erro.message || 'Não foi possível enviar o pedido.', 'erro');
  }
});

function resetarQuantidades() {
  listaRemedios.querySelectorAll('.valor-qtd').forEach((span) => {
    span.textContent = '0';
  });
}

function mostrarMensagem(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.className = 'mensagem ' + tipo;
  setTimeout(() => {
    elemento.className = 'mensagem';
  }, 5000);
}

// ================== LISTA DE PEDIDOS ENVIADOS ==================

async function carregarPedidos() {
  try {
    const response = await fetch(`${API_BASE}/pedidos`);
    const pedidos = await response.json();

    tabelaPedidosBody.innerHTML = '';

    // Cada pedido tem vários itens (remédios) - uma linha na tabela por item
    pedidos.forEach((pedido) => {
      pedido.itens.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${index === 0 ? '#' + pedido.id : ''}</td>
          <td>${index === 0 ? pedido.auditor : ''}</td>
          <td>${item.remedio}</td>
          <td>${item.quantidade}</td>
          <td><span class="badge-status badge-${item.status}">${item.status}</span></td>
          <td>${index === 0 ? new Date(pedido.criado_em).toLocaleString('pt-BR') : ''}</td>
        `;
        tabelaPedidosBody.appendChild(tr);
      });
    });
  } catch (erro) {
    console.error('Erro ao carregar pedidos:', erro);
  }
}

// Inicializa a página verificando se já existe login ativo
verificarSessao();
