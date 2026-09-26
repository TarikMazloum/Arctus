const API_BASE = 'http://localhost:3000/api';

const formRegistro = document.getElementById('form-registro');
const mensagemDiv = document.getElementById('mensagem-registro');

formRegistro.addEventListener('submit', async (event) => {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const usuario = document.getElementById('usuario').value.trim().toLowerCase();
  const senha = document.getElementById('senha').value;
  const confirmarSenha = document.getElementById('confirmar-senha').value;

  if (senha !== confirmarSenha) {
    mostrarMensagem('As senhas não coincidem.', 'erro');
    return;
  }

  if (senha.length < 4) {
    mostrarMensagem('A senha precisa ter pelo menos 4 caracteres.', 'erro');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/usuarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, usuario, senha })
    });

    const resultado = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(resultado.erro || 'Não foi possível criar a conta.');
    }

    mostrarMensagem('Conta criada com sucesso! Redirecionando para o login...', 'sucesso');
    formRegistro.reset();

    setTimeout(() => {
      window.location.href = 'cadastro.html';
    }, 1500);

  } catch (erro) {
    console.error(erro);
    mostrarMensagem(erro.message || 'Não foi possível criar a conta. Verifique se o servidor está rodando.', 'erro');
  }
});

function mostrarMensagem(texto, tipo) {
  mensagemDiv.textContent = texto;
  mensagemDiv.className = 'mensagem ' + tipo;
}
