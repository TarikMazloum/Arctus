const express = require('express');
const cors = require('cors');
const {
  inserirPedido,
  listarPedidos,
  listarItensPendentes,
  buscarPedidoPorId,
  atualizarStatusItem,
  finalizarPedido,
  listarRemedios,
  buscarRemedioPorId,
  listarAuditores,
  buscarAuditorPorId,
  validarLogin,
  criarUsuario
} = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// (Opcional) serve os arquivos do frontend direto pelo backend
// app.use(express.static('../frontend'));

// POST /api/login -> confere usuário/senha do SOLICITANTE (funcionário) e retorna o nome
app.post('/api/login', (req, res) => {
  const { usuario, senha } = req.body;

  if (!usuario || !senha) {
    return res.status(400).json({ erro: 'Informe usuário e senha.' });
  }

  const solicitante = validarLogin(usuario, senha);

  if (!solicitante) {
    return res.status(401).json({ erro: 'Usuário ou senha inválidos.' });
  }

  res.json(solicitante);
});

// POST /api/usuarios -> cria um novo solicitante (funcionário que vai logar no sistema)
app.post('/api/usuarios', (req, res) => {
  const { nome, usuario, senha } = req.body;

  if (!nome || typeof nome !== 'string' || nome.trim().length === 0) {
    return res.status(400).json({ erro: 'Campo "nome" é obrigatório.' });
  }
  if (!usuario || typeof usuario !== 'string' || usuario.trim().length === 0) {
    return res.status(400).json({ erro: 'Campo "usuario" é obrigatório.' });
  }
  if (!senha || typeof senha !== 'string' || senha.length < 4) {
    return res.status(400).json({ erro: 'A senha precisa ter pelo menos 4 caracteres.' });
  }

  const usuarioCriado = criarUsuario({
    nome: nome.trim(),
    usuario: usuario.trim().toLowerCase(),
    senha
  });

  if (!usuarioCriado) {
    return res.status(409).json({ erro: 'Esse nome de usuário já está em uso.' });
  }

  res.status(201).json({ nome: usuarioCriado.nome, usuario: usuarioCriado.usuario });
});

// GET /api/remedios -> lista o catálogo de remédios disponíveis para pedido
app.get('/api/remedios', (req, res) => {
  res.json(listarRemedios());
});

// GET /api/auditores -> lista os auditores disponíveis (para escolher "para quem é o pedido")
app.get('/api/auditores', (req, res) => {
  res.json(listarAuditores());
});

// POST /api/pedidos -> cria um pedido: quem solicitou (funcionário logado),
// para qual auditor (auditor_id) e a lista de remédios/quantidades
app.post('/api/pedidos', (req, res) => {
  const { solicitante, auditor_id, itens } = req.body;

  if (!solicitante || typeof solicitante !== 'string' || solicitante.trim().length === 0) {
    return res.status(400).json({ erro: 'Campo "solicitante" é obrigatório e deve ser texto.' });
  }

  if (!Number.isInteger(auditor_id)) {
    return res.status(400).json({ erro: 'Campo "auditor_id" é obrigatório (escolha um auditor da lista).' });
  }
  if (!buscarAuditorPorId(auditor_id)) {
    return res.status(400).json({ erro: `Auditor com id ${auditor_id} não existe no catálogo.` });
  }

  if (!Array.isArray(itens) || itens.length === 0) {
    return res.status(400).json({ erro: 'É necessário informar ao menos um item em "itens".' });
  }

  for (const item of itens) {
    if (!Number.isInteger(item.remedio_id)) {
      return res.status(400).json({ erro: 'Cada item precisa ter "remedio_id" (número inteiro).' });
    }
    if (!item.quantidade || !Number.isInteger(item.quantidade) || item.quantidade <= 0) {
      return res.status(400).json({ erro: 'Cada item precisa ter "quantidade" como número inteiro maior que zero.' });
    }
    if (!buscarRemedioPorId(item.remedio_id)) {
      return res.status(400).json({ erro: `Remédio com id ${item.remedio_id} não existe no catálogo.` });
    }
  }

  const pedidoCriado = inserirPedido({ solicitante: solicitante.trim(), auditor_id, itens });

  console.log('Novo pedido recebido:', pedidoCriado.id, '- solicitante:', pedidoCriado.solicitante, '- auditor:', pedidoCriado.auditor);

  res.status(201).json(pedidoCriado);
});

// GET /api/pedidos -> lista todos os pedidos, cada um com sua lista de itens
app.get('/api/pedidos', (req, res) => {
  res.json(listarPedidos());
});

// GET /api/pedidos/:id -> busca um pedido específico
app.get('/api/pedidos/:id', (req, res) => {
  const pedido = buscarPedidoPorId(req.params.id);
  if (!pedido) {
    return res.status(404).json({ erro: 'Pedido não encontrado.' });
  }
  res.json(pedido);
});

// PATCH /api/pedidos/:id/finalizar -> marca o pedido inteiro como finalizado
app.patch('/api/pedidos/:id/finalizar', (req, res) => {
  const pedido = finalizarPedido(req.params.id);

  if (!pedido) {
    return res.status(404).json({ erro: 'Pedido não encontrado.' });
  }

  res.json(pedido);
});

// GET /api/itens/pendentes -> lista achatada dos remédios ainda não processados pelo robô
app.get('/api/itens/pendentes', (req, res) => {
  res.json(listarItensPendentes());
});

// PATCH /api/pedidos/:pedidoId/itens/:itemId -> o braço robótico atualiza
// o status de UM remédio específico dentro de um pedido
app.patch('/api/pedidos/:pedidoId/itens/:itemId', (req, res) => {
  const { status } = req.body;
  const statusValidos = ['pendente', 'em_execucao', 'concluido'];

  if (!status || !statusValidos.includes(status)) {
    return res.status(400).json({ erro: `Status deve ser um dos valores: ${statusValidos.join(', ')}.` });
  }

  const itemAtualizado = atualizarStatusItem(req.params.pedidoId, req.params.itemId, status);

  if (!itemAtualizado) {
    return res.status(404).json({ erro: 'Pedido ou item não encontrado.' });
  }

  res.json(itemAtualizado);
});

app.listen(PORT, () => {
  console.log(`Servidor Arctus rodando em http://localhost:${PORT}`);
});
