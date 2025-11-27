// Credenciais válidas
const CREDENCIAIS_VALIDAS = {
    email: "adriano@endocrino.com",
    senha: "endocrino123"
};

// Elementos
const loginForm = document.getElementById('loginForm');
const mensagem = document.getElementById('mensagem');

// Login
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    
    if (email === CREDENCIAIS_VALIDAS.email && senha === CREDENCIAIS_VALIDAS.senha) {
        // Login bem-sucedido
        localStorage.setItem('profissionalLogado', 'true');
        localStorage.setItem('profissionalNome', 'Dr. Adriano');
        localStorage.setItem('profissionalEspecialidade', 'Endócrino');
        
        // Redireciona para a página de lista de triagens
        window.location.href = 'triagem-lista.html';
        
    } else {
        mensagem.innerHTML = '<p style="color: red; margin-top: 15px;">Email ou senha incorretos!</p>';
    }
});