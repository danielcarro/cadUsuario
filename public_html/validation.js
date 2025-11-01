$(document).ready(function() {

    $("#cadastroForm").submit(function(e) {
        e.preventDefault(); // impede o envio do formulário

        let nome = $("#nome").val();
        let sobrenome = $("#sobrenome").val();
        let email = $("#email").val();
        let senha = $("#senha").val();
        let cep = $("#cep").val();
        let numero = $("#numero").val();

        // Verifica se todos foram preenchidos
        if (nome === "" || sobrenome === "" || email === "" || senha === "" || cep === "" || numero === "") {
            alert("Preencha todos os campos obrigatórios!");
            return;
        }

        // Validação de e-mail com expressão regular
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Digite um e-mail válido!");
            return;
        }

        alert("Cadastro realizado com sucesso!");
        $("#cadastroForm")[0].reset(); // limpa o formulário
    });
});
