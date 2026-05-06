// JavaScript para interações de UI e validação de formulário
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const searchButton = document.getElementById('searchButton');
const orcamentoForm = document.getElementById('orcamentoForm');
const formFeedback = document.getElementById('formFeedback');

// Alterna o menu mobile
navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  siteNav.classList.toggle('open');
});

// Exemplo de ação para o botão de busca simulada
searchButton?.addEventListener('click', () => {
  alert('Digite o modelo do seu carro e a peça desejada no formulário de orçamento abaixo.');
});

// Validação simples do formulário
orcamentoForm?.addEventListener('submit', event => {
  event.preventDefault();
  const nome = orcamentoForm.nome.value.trim();
  const modelo = orcamentoForm.modelo.value.trim();
  const peca = orcamentoForm.peca.value.trim();
  const mensagem = orcamentoForm.mensagem.value.trim();

  if (!nome || !modelo || !peca || !mensagem) {
    formFeedback.textContent = 'Por favor, preencha todos os campos para solicitar o orçamento.';
    formFeedback.style.color = '#f44336';
    return;
  }

  formFeedback.textContent = 'Pedido enviado com sucesso! Aguarde nosso contato via WhatsApp ou e-mail.';
  formFeedback.style.color = '#4caf50';
  orcamentoForm.reset();
});

// Fecha o menu mobile ao clicar em um link de navegação
siteNav?.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});
