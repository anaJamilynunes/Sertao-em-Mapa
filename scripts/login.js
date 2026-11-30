

const form = document.getElementById('form');
const msg = document.getElementById('msg');
const campos = ['email', 'senha'];

function mostrarErro(id, texto) {
  campos.forEach(c => document.getElementById(c).classList.remove('invalid'));
  msg.className = 'msg';
  msg.textContent = texto;
  if (id) {
    const campo = document.getElementById(id);
    campo.classList.add('invalid');
    campo.focus();
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const v = {};
  campos.forEach(c => v[c] = document.getElementById(c).value.trim());

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return mostrarErro('email', 'Digite um e-mail válido.');
  if (v.senha.length < 6) return mostrarErro('senha', 'A senha precisa ter pelo menos 6 caracteres.');


  mostrarErro(null, '');
  msg.className = 'msg ok';
  msg.textContent = 'Login feito';

});

document.getElementById('fechar').addEventListener('click', () => {
  document.querySelector('.card').style.display = 'none';
});

document.getElementById('tabEntrar').addEventListener('click', () => {
  window.location.href = 'login.html';
});
