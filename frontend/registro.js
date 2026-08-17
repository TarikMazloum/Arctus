const API_BASE = 'http://localhost:3000/api';

const formRegistro = document.getElementById('form-registro');
const mensagemDiv = document.getElementById('mensagem-registro');
const selectEspecialidade = document.getElementById('especialidade');
const inputEspecialidadeOutra = document.getElementById('especialidade-outra');

// Mostra o campo de texto livre quando a pessoa escolhe "Outra"
selectEspecialidade.addEventListener('change', () => {
  if (selectEspecialidade.value === 'outro') {
    inputEspecialidadeOutra.classList.remove('escondido');
    inputEspecialidadeOutra.setAttribute('required', 'required');
  } else {
    inputEspecialidadeOutra.classList.add('escondido');
    inputEspecialidadeOutra.removeAttribute('required');
  }
});

formRegistro.addEventListener('submit', async (event) => {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const usuario = document.getElementById('usuario').value.trim().toLowerCase();
  const senha = document.getElementById('senha').value;
  const confirmarSenha = document.getElementById('confirmar-senha').value;

  const especialidade = selectEspecialidade.value === 'outro'
    ? inputEspecialidadeOutra.value.trim()
    : selectEspecialidade.value;

  if (!especialidade) {
    mostrarMensagem('Selecione ou digite a especialidade.', 'erro');
    return;
  }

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
      body: JSON.stringify({ nome, usuario, senha, especialidade })
    });

    const resultado = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(resultado.erro || 'Não foi possível criar a conta.');
    }

    mostrarMensagem('Conta criada com sucesso! Redirecionando para o login...', 'sucesso');
    formRegistro.reset();
    inputEspecialidadeOutra.classList.add('escondido');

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
