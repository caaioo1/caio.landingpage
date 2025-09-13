const form = document.getElementById('form-contato');
const topoBtn = document.getElementById('topo');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  let nome = document.getElementById('nome');
  let email = document.getElementById('email');
  let mensagem = document.getElementById('mensagem');

  let erroNome = document.getElementById('erro-nome');
  let erroEmail = document.getElementById('erro-email');
  let erroMensagem = document.getElementById('erro-mensagem');
  let sucesso = document.getElementById('mensagem-sucesso');

  let valido = true;

  erroNome.textContent = '';
  erroEmail.textContent = '';
  erroMensagem.textContent = '';
  sucesso.textContent = '';

  nome.style.borderColor = '';
  email.style.borderColor = '';
  mensagem.style.borderColor = '';

  if (nome.value.trim() === '') {
    erroNome.textContent = 'Nome é obrigatório.';
    nome.style.borderColor = 'red';
    valido = false;
  } else {
    nome.style.borderColor = 'green';
  }

  if (!email.value.includes('@') || !email.value.includes('.')) {
    erroEmail.textContent = 'E-mail inválido.';
    email.style.borderColor = 'red';
    valido = false;
  } else {
    email.style.borderColor = 'green';
  }

  if (mensagem.value.trim().length < 10) {
    erroMensagem.textContent = 'Mensagem deve ter no mínimo 10 caracteres.';
    mensagem.style.borderColor = 'red';
    valido = false;
  } else {
    mensagem.style.borderColor = 'green';
  }

  if (valido) {
    sucesso.textContent = `Obrigado pelo contato, ${nome.value}!`;
    form.reset();
  }
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    topoBtn.style.display = 'block';
  } else {
    topoBtn.style.display = 'none';
  }
});

topoBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});