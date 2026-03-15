// Pega o formulário
const formulario = document.getElementById("formulario");

// Pega o campo de e-mail
const email = document.getElementById("email");

// Pega o lugar onde a resposta vai aparecer
const resposta = document.getElementById("resposta");

// Quando o formulário for enviado
formulario.addEventListener("submit", function(event) {
  // Impede que a página recarregue
  event.preventDefault();

  // Verifica se o e-mail tem arroba
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formatoEmail.test(email.value)) {
    resposta.textContent = "Digite um e-mail válido. Exemplo: usuario@dominio.com";
    return;
  }

  // Mostra a mensagem na tela
  resposta.textContent = "Mensagem enviada com sucesso.";

  // Limpa os campos
  formulario.reset();
});