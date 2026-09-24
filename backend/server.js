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
  validarLogin,
  criarUsuario
} = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// (Opcional) serve os arquivos do frontend direto pelo backend
// app.use(express.static('../frontend'));

// POST /api/login -> confere usuário/senha e retorna os dados do auditor
app.post('/api/login', (req, res) => {
  const { usuario, senha } = req.body;

  if (!usuario || !senha) {
    return res.status(400).json({ erro: 'Informe usuário e senha.' });
  }

  const auditor = validarLogin(usuario, senha);

  if (!auditor) {
    return res.status(401).json({ erro: 'Usuário ou senha inválidos.' });
  }

  res.json(auditor);
});

// POST /api/usuarios -> cria um novo usuário (cadastro de auditor)
app.post('/api/usuarios', (req, res) => {
  const { nome, usuario, senha, especialidade } = req.body;

  if (!nome || typeof nome !== 'string' || nome.trim().length === 0) {
    return res.status(400).json({ erro: 'Campo "nome" é obrigatório.' });
  }
  if (!usuario || typeof usuario !== 'string' || usuario.trim().length === 0) {
    return res.status(400).json({ erro: 'Campo "usuario" é obrigatório.' });
  }
  if (!senha || typeof senha !== 'string' || senha.length < 4) {
    return res.status(400).json({ erro: 'A senha precisa ter pelo menos 4 caracteres.' });
  }
  if (!especialidade || typeof especialidade !== 'string' || especialidade.trim().length === 0) {
    return res.status(400).json({ erro: 'Campo "especialidade" é obrigatório.' });
  }

  const usuarioCriado = criarUsuario({
    nome: nome.trim(),
    usuario: usuario.trim().toLowerCase(),
    senha,
    especialidade: especialidade.trim()
  });

  if (!usuarioCriado) {
    return res.status(409).json({ erro: 'Esse nome de usuário já está em uso.' });
  }

  res.status(201).json({
    nome: usuarioCriado.nome,
    usuario: usuarioCriado.usuario,
    especialidade: usuarioCriado.especialidade
  });
});

// GET /api/remedios -> lista o catálogo de remédios disponíveis para pedido
app.get('/api/remedios', (req, res) => {
  res.json(listarRemedios());
});

// POST /api/pedidos -> recebe um novo pedido em JSON (auditor + lista de remedio_id/quantidade)
app.post('/api/pedidos', (req, res) => {
  const { auditor, itens } = req.body;

  if (!auditor || typeof auditor !== 'string' || auditor.trim().length === 0) {
    return res.status(400).json({ erro: 'Campo "auditor" é obrigatório e deve ser texto.' });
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

  const pedidoCriado = inserirPedido({ auditor: auditor.trim(), itens });

  console.log('Novo pedido recebido:', pedidoCriado.id, '-', pedidoCriado.auditor);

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
// (simula o braço robótico concluindo o processo; usado para liberar o botão "Gerar relatório")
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
