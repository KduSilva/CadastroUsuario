$(document).ready(function () {
  $('#cadastroForm').on('submit', function (e) {
    e.preventDefault(); // Impede envio automático

    let nome = $('#nome').val().trim();
    let cep = $('#cep').val().trim();

    if (nome === '' || cep === '') {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    // Redireciona para a página de sucesso
    window.location.href = "/sucesso.html";

    this.reset(); // Limpa o formulário
  });
});