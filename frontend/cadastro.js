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

// ================== LISTA DE PEDIDOS ENVIADOS (com ações) ==================

async function carregarPedidos() {
  try {
    const response = await fetch(`${API_BASE}/pedidos`);
    const pedidos = await response.json();

    tabelaPedidosBody.innerHTML = '';

    pedidos.forEach((pedido) => {
      pedido.itens.forEach((item, index) => {
        const tr = document.createElement('tr');

        let celulasIniciais = '';
        if (index === 0) {
          celulasIniciais = `
            <td rowspan="${pedido.itens.length}">#${pedido.id}</td>
            <td rowspan="${pedido.itens.length}">${pedido.auditor}</td>
          `;
        }

        tr.innerHTML = `
          ${celulasIniciais}
          <td>${item.remedio}</td>
          <td>${item.quantidade}</td>
          <td><span class="badge-status badge-${item.status}">${item.status}</span></td>
          ${index === 0 ? `<td rowspan="${pedido.itens.length}">${new Date(pedido.criado_em).toLocaleString('pt-BR')}</td>` : ''}
        `;

        // A coluna de ações também usa rowspan (só aparece uma vez por pedido)
        if (index === 0) {
          const tdAcoes = document.createElement('td');
          tdAcoes.rowSpan = pedido.itens.length;
          tdAcoes.className = 'celula-acoes';
          tdAcoes.appendChild(criarBotaoAcao(pedido));
          tr.appendChild(tdAcoes);
        }

        tabelaPedidosBody.appendChild(tr);
      });
    });
  } catch (erro) {
    console.error('Erro ao carregar pedidos:', erro);
  }
}

// Cria o botão certo para cada pedido: "Projeto finalizado" ou "Gerar relatório"
function criarBotaoAcao(pedido) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-tabela';

  if (pedido.finalizado_em) {
    btn.textContent = 'Gerar relatório';
    btn.classList.add('btn-relatorio');
    btn.addEventListener('click', () => gerarRelatorioPDF(pedido));
  } else {
    btn.textContent = 'Projeto finalizado';
    btn.classList.add('btn-finalizar');
    btn.addEventListener('click', () => finalizarPedido(pedido.id, btn));
  }

  return btn;
}

// Marca o pedido como finalizado no backend (simula o robô terminando o trabalho)
async function finalizarPedido(pedidoId, botao) {
  botao.disabled = true;
  botao.textContent = 'Finalizando...';

  try {
    const response = await fetch(`${API_BASE}/pedidos/${pedidoId}/finalizar`, {
      method: 'PATCH'
    });

    if (!response.ok) {
      const erro = await response.json().catch(() => ({}));
      throw new Error(erro.erro || 'Não foi possível finalizar o pedido.');
    }

    // Recarrega a tabela inteira para já trocar o botão para "Gerar relatório"
    carregarPedidos();

  } catch (erro) {
    console.error(erro);
    botao.disabled = false;
    botao.textContent = 'Projeto finalizado';
    mostrarMensagem(mensagemPedidoDiv, erro.message || 'Erro ao finalizar o pedido.', 'erro');
  }
}

// ================== GERAÇÃO DO RELATÓRIO EM PDF ==================

function formatarDataBR(dataISO) {
  return new Date(dataISO).toLocaleDateString('pt-BR');
}

// Calcula o tempo entre o pedido ser criado e ser finalizado, no formato HH:MM:SS
function formatarDuracao(inicioISO, fimISO) {
  const ms = new Date(fimISO) - new Date(inicioISO);
  const totalSegundos = Math.max(0, Math.floor(ms / 1000));
  const horas = Math.floor(totalSegundos / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(horas)}:${pad(minutos)}:${pad(segundos)}`;
}

function gerarRelatorioPDF(pedido) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });

  const roxo = [74, 63, 143];
  const laranja = [226, 98, 44];
  const cinzaEscuro = [30, 30, 30];
  const margemEsquerda = 40;
  const larguraPagina = doc.internal.pageSize.getWidth();

  const numeroPedido = String(pedido.id).padStart(9, '0');

  // Faixa roxa com o título do relatório
  let y = 50;
  doc.setFillColor(...roxo);
  doc.rect(0, y, larguraPagina, 55, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(`Relatório de processo nº ${numeroPedido}`, margemEsquerda, y + 35);

  y += 95;

  // Campos: Solicitante, Data da solicitação, Tempo de execução
  doc.setFontSize(13);

  const escreverCampo = (rotulo, valor) => {
    doc.setTextColor(...laranja);
    doc.setFont('helvetica', 'bold');
    doc.text(rotulo, margemEsquerda, y);
    const larguraRotulo = doc.getTextWidth(rotulo);

    doc.setTextColor(...cinzaEscuro);
    doc.setFont('helvetica', 'normal');
    doc.text(valor, margemEsquerda + larguraRotulo + 8, y);

    y += 26;
  };

  escreverCampo('Solicitante:', pedido.auditor);
  escreverCampo('Data da solicitação:', formatarDataBR(pedido.criado_em));
  escreverCampo(
    'Tempo de execução:',
    pedido.finalizado_em ? formatarDuracao(pedido.criado_em, pedido.finalizado_em) : 'Ainda não finalizado'
  );

  y += 4;
  doc.setTextColor(...laranja);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('Remédios solicitados:', margemEsquerda, y);

  y += 14;

  // Tabela de produtos e quantidades
  const linhasTabela = pedido.itens.map((item) => [item.remedio, String(item.quantidade)]);

  doc.autoTable({
    startY: y,
    head: [['Produto', 'Quantidade']],
    body: linhasTabela,
    margin: { left: margemEsquerda, right: margemEsquerda },
    styles: {
      font: 'helvetica',
      fontSize: 10,
      cellPadding: 8,
      lineColor: [30, 30, 30],
      lineWidth: 0.75
    },
    headStyles: {
      fillColor: roxo,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 12
    },
    bodyStyles: {
      textColor: cinzaEscuro
    },
    columnStyles: {
      1: { halign: 'center', cellWidth: 100 }
    },
    theme: 'grid'
  });

  // Robozinho decorativo no canto inferior direito da página
  const alturaPagina = doc.internal.pageSize.getHeight();
  desenharRobozinho(doc, larguraPagina - 95, alturaPagina - 90);

  doc.save(`relatorio-pedido-${numeroPedido}.pdf`);
}

// Desenha um pequeno robô de carrinho (estético), usando só formas vetoriais do jsPDF
// - nada de imagem externa, então continua funcionando 100% offline
function desenharRobozinho(doc, x, y) {
  const roxoClaro = [139, 127, 216];

  doc.setDrawColor(...roxoClaro);
  doc.setFillColor(...roxoClaro);
  doc.setLineWidth(1.3);

  // Corpo do carrinho
  doc.roundedRect(x, y, 42, 20, 3, 3, 'S');

  // Rodas
  doc.circle(x + 10, y + 23, 5, 'S');
  doc.circle(x + 32, y + 23, 5, 'S');
  doc.circle(x + 10, y + 23, 1.6, 'F');
  doc.circle(x + 32, y + 23, 1.6, 'F');

  // Painel/botão no corpo
  doc.circle(x + 21, y + 10, 2.2, 'S');

  // Braço robótico saindo do corpo
  doc.line(x + 21, y, x + 21, y - 14);
  doc.line(x + 21, y - 14, x + 36, y - 14);

  // Garra (pinça) na ponta do braço
  doc.line(x + 36, y - 14, x + 41, y - 9);
  doc.line(x + 36, y - 14, x + 41, y - 19);
}

// Inicializa a página verificando se já existe login ativo
verificarSessao();
