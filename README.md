# 🧑‍💻 Cadastro de Usuário (Atividade Prática 4)

Projeto desenvolvido como parte da **Atividade Prática 4** da disciplina
de *Projeto de Software*, utilizando **HTML5**, **CSS3**,
**JavaScript**, **jQuery** e o **framework Bootstrap 5**.

------------------------------------------------------------------------

## 🎯 Objetivo da Atividade

Desenvolver uma aplicação web para **cadastro de usuários**, com
validação de campos e preenchimento automático de endereço via **API
ViaCEP**.

------------------------------------------------------------------------

## 🧰 Tecnologias Utilizadas

-   **HTML5** → Estrutura da página
-   **CSS3** → Estilização básica (via Bootstrap)
-   **Bootstrap 5** → Framework CSS para layout responsivo
-   **JavaScript** → Interação e lógica da aplicação
-   **jQuery** → Biblioteca JavaScript para manipulação e validação
-   **API ViaCEP** → Preenchimento automático de endereço pelo CEP

------------------------------------------------------------------------

## ⚙️ Estrutura do Projeto

    cadUsuario/
     ├── public_html/
     │   ├── index.html        # Página principal com o formulário
     │   ├── main.js           # Código para consumo da API ViaCEP
     │   └── validation.js     # Código para validação dos campos
     ├── nbproject/            # Configurações do NetBeans
     └── README.md             # Este arquivo

------------------------------------------------------------------------

## 🧩 Passo a Passo para Execução

### 1️⃣ Criar o Projeto

1.  Abra o **NetBeans**.
2.  Vá em **File \> New Project**.
3.  Escolha **HTML5/JavaScript \> HTML5/JS Application**.
4.  Nomeie o projeto como **cadUsuario**.
5.  Desmarque todas as opções (Cordova, Node.js, etc).
6.  Clique em **Finish**.

------------------------------------------------------------------------

### 2️⃣ Criar o Arquivo `index.html`

Copie o conteúdo abaixo:

``` html
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro de Usuário</title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/1.7.1/jquery.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"></script>

    <script src="main.js"></script>
    <script src="validation.js"></script>
</head>
<body class="bg-light">
    <div class="container mt-5">
        <div class="card shadow p-4">
            <h2 class="text-center mb-4">Cadastro de Usuário</h2>

            <form id="cadastroForm">
                <div class="row mb-3">
                    <div class="col-md-6">
                        <label for="nome" class="form-label">Nome</label>
                        <input type="text" id="nome" class="form-control" placeholder="Digite seu nome">
                    </div>
                    <div class="col-md-6">
                        <label for="sobrenome" class="form-label">Sobrenome</label>
                        <input type="text" id="sobrenome" class="form-control" placeholder="Digite seu sobrenome">
                    </div>
                </div>

                <div class="row mb-3">
                    <div class="col-md-6">
                        <label for="email" class="form-label">E-mail</label>
                        <input type="email" id="email" class="form-control" placeholder="exemplo@email.com">
                    </div>
                    <div class="col-md-6">
                        <label for="senha" class="form-label">Senha</label>
                        <input type="password" id="senha" class="form-control" placeholder="Digite sua senha">
                    </div>
                </div>

                <h5 class="mt-4">Endereço</h5>

                <div class="row mb-3">
                    <div class="col-md-4">
                        <label for="cep" class="form-label">CEP</label>
                        <input type="text" id="cep" class="form-control" placeholder="Ex: 01310-930">
                    </div>
                    <div class="col-md-8">
                        <label for="rua" class="form-label">Rua</label>
                        <input type="text" id="rua" class="form-control" readonly>
                    </div>
                </div>

                <div class="row mb-3">
                    <div class="col-md-6">
                        <label for="bairro" class="form-label">Bairro</label>
                        <input type="text" id="bairro" class="form-control" readonly>
                    </div>
                    <div class="col-md-6">
                        <label for="cidade" class="form-label">Cidade</label>
                        <input type="text" id="cidade" class="form-control" readonly>
                    </div>
                </div>

                <div class="row mb-3">
                    <div class="col-md-6">
                        <label for="estado" class="form-label">Estado</label>
                        <input type="text" id="estado" class="form-control" readonly>
                    </div>
                    <div class="col-md-3">
                        <label for="numero" class="form-label">Número</label>
                        <input type="text" id="numero" class="form-control">
                    </div>
                    <div class="col-md-3">
                        <label for="complemento" class="form-label">Complemento</label>
                        <input type="text" id="complemento" class="form-control">
                    </div>
                </div>

                <button type="submit" class="btn btn-primary w-100">Cadastrar</button>
            </form>
        </div>
    </div>
</body>
</html>
```

------------------------------------------------------------------------

### 3️⃣ Criar o Arquivo `main.js` (Consumo da API ViaCEP)

``` javascript
$(document).ready(function() {
    $("#cep").blur(function() {
        const cep = $(this).val().replace(/\D/g, '');

        if (cep !== "") {
            const validacep = /^[0-9]{8}$/;

            if(validacep.test(cep)) {
                $.getJSON("https://viacep.com.br/ws/" + cep + "/json/?callback=?", function(dados) {
                    if (!("erro" in dados)) {
                        $("#rua").val(dados.logradouro);
                        $("#bairro").val(dados.bairro);
                        $("#cidade").val(dados.localidade);
                        $("#estado").val(dados.uf);
                    } else {
                        alert("CEP não encontrado.");
                    }
                });
            } else {
                alert("Formato de CEP inválido.");
            }
        }
    });
});
```

------------------------------------------------------------------------

### 4️⃣ Criar o Arquivo `validation.js` (Validação dos Campos)

``` javascript
$(document).ready(function() {

    $("#cadastroForm").submit(function(e) {
        e.preventDefault();

        let nome = $("#nome").val();
        let sobrenome = $("#sobrenome").val();
        let email = $("#email").val();
        let senha = $("#senha").val();
        let cep = $("#cep").val();
        let numero = $("#numero").val();

        if (nome === "" || sobrenome === "" || email === "" || senha === "" || cep === "" || numero === "") {
            alert("Preencha todos os campos obrigatórios!");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Digite um e-mail válido!");
            return;
        }

        alert("Cadastro realizado com sucesso!");
        $("#cadastroForm")[0].reset();
    });
});
```

------------------------------------------------------------------------

## ✅ Resultado Esperado

Um formulário completo e estilizado com Bootstrap, que:

-   Preenche automaticamente o endereço via **ViaCEP**;
-   Valida todos os campos obrigatórios;
-   Verifica formato de **e-mail**;
-   Exibe alertas personalizados com **jQuery**.

------------------------------------------------------------------------

## 📚 Créditos

Desenvolvido como parte da disciplina **Projeto de Software** ---
*Atividade Prática 4*.\
Ambiente de desenvolvimento: **NetBeans + Tomcat + JDK**.
