const caixa = document.querySelector('.caixa');
const loginLink = document.querySelector('.login-link');
const registrarLink = document.querySelector('.registrar-link');
const botão = document.querySelector('.botão');
const iconfechar = document.querySelector('.icon-fechar');

registrarLink.addEventListener('click', () => {
  caixa.classList.add('active');
});

loginLink.addEventListener('click', () => {
  caixa.classList.remove('active');
});

botão.addEventListener('click', () => {
  caixa.classList.add('active-popup');
});

botão.addEventListener('click', () => {
  caixa.classList.add('active-popup');
});

iconfechar.addEventListener('click', () => {
  caixa.classList.remove('active-popup');
});

const formularioContato = document.getElementById("formContato");

if (formularioContato) {

    formularioContato.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();

        const email = document.getElementById("email").value.trim();

        const assunto = document.getElementById("assunto").value;

        const mensagem = document.getElementById("mensagem").value.trim();

        const resultado = document.getElementById("resultadoContato");

        if (!nome || !email || !assunto || !mensagem) {

            resultado.className = "alert alert-danger mt-3";
            resultado.textContent = "Por favor, preencha todos os campos.";

            return;
        }

        resultado.className = "alert alert-success mt-3";

        resultado.textContent =
            "Olá, " + nome +
            "! Sua mensagem foi recebida com sucesso. " +
            "Obrigado por entrar em contato com a ViTurismo!";

        formularioContato.reset();

    });

}