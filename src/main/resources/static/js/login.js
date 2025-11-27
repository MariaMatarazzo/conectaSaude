// js/login.js - VERSÃO SIMPLES
const API_BASE_URL = 'http://localhost:8080';

// LOGIN
$("#login").submit(function (e) {
    e.preventDefault();

    const email = $("#loginEmail").val().trim();
    const senha = $("#loginPassword").val();

    if (!email || !senha) {
        showMessage("Por favor, preencha todos os campos!", "error");
        return;
    }

    $.ajax({
        url: `${API_BASE_URL}/Usuario/login`,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({ 
            email: email, 
            senha: senha 
        }),
        success: function (usuario) {
            showMessage("Login realizado com sucesso!", "success");
            sessionStorage.setItem("currentUser", JSON.stringify(usuario));
            
            setTimeout(() => {
                window.location.href = "pages/home.html";
            }, 1000);
        },
        error: function (xhr, status, error) {
            if (xhr.status === 401 || xhr.status === 404) {
                showMessage("Usuário não encontrado ou senha incorreta!", "error");
            } else if (xhr.status === 500) {
                showMessage("Erro no servidor. Tente novamente.", "error");
            } else {
                showMessage("Erro de conexão!", "error");
            }
        }
    });
});

// CADASTRO
$("#register").submit(function (e) {
    e.preventDefault();

    const nome = $("#registerName").val().trim();
    const email = $("#registerEmail").val().trim();
    const senha = $("#registerPassword").val();

    if (!nome || !email || !senha) {
        showMessage("Por favor, preencha todos os campos!", "error");
        return;
    }

    $.ajax({
        url: `${API_BASE_URL}/Usuario/register`,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({ 
            nome: nome, 
            email: email, 
            senha: senha 
        }),
        success: function (response) {
            showMessage("Cadastro realizado com sucesso!", "success");
            $("#register")[0].reset();
            
            setTimeout(() => {
                $("#registerForm").removeClass("active");
                $("#loginForm").addClass("active");
            }, 1500);
        },
        error: function (xhr, status, error) {
            if (xhr.status === 409) {
                showMessage("E-mail já cadastrado!", "error");
            } else {
                showMessage("Erro ao cadastrar!", "error");
            }
        }
    });
});

// FUNÇÃO PARA MENSAGENS
function showMessage(message, type) {
    const messageDiv = $("#message");
    messageDiv.removeClass("success error").addClass(type).text(message).show();
    
    setTimeout(() => {
        messageDiv.fadeOut();
    }, 4000);
}

// TOGGLES ENTRE LOGIN E CADASTRO
$('#showRegister').click(function(e) {
    e.preventDefault();
    $('#loginForm').removeClass('active');
    $('#registerForm').addClass('active');
});

$('#showLogin').click(function(e) {
    e.preventDefault();
    $('#registerForm').removeClass('active');
    $('#loginForm').addClass('active');
});

// VERIFICA SE JÁ ESTÁ LOGADO
$(document).ready(function() {
    const currentUser = sessionStorage.getItem("currentUser");
    if (currentUser) {
        window.location.href = "pages/home.html";
    }
});