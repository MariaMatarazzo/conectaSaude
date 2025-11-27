// js/home.js - VERSÃO COMPLETA COM ESCRITA SIMPLES

// VERIFICAÇÃO DE AUTENTICAÇÃO
const currentUser = sessionStorage.getItem("currentUser");
if (!currentUser) {
    window.location.href = "../index.html";
}

const userData = JSON.parse(currentUser);

// FUNÇÃO LOGOUT
function logout() {
    if (confirm("Deseja realmente sair?")) {
        sessionStorage.removeItem("currentUser");
        window.location.href = "../index.html";
    }
}

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona link "Sair" na navbar
    addLogoutTextToNavbar();
    
    // Inicializa funcionalidades
    initializeNavigation();
    initializeForms();
});

// APENAS ESCRITA "SAIR" - SIMPLES E CLEAN
function addLogoutTextToNavbar() {
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
        // Remove logout existente se houver
        const existingLogout = document.querySelector('.logout-item');
        if (existingLogout) {
            existingLogout.remove();
        }

        const logoutItem = document.createElement('li');
        logoutItem.className = 'nav__item logout-item';
        
        const logoutLink = document.createElement('a');
        logoutLink.href = '#';
        logoutLink.className = 'nav__link';
        logoutLink.innerHTML = `
            <i class='bx bx-log-out' style="margin-right: 5px;"></i>
            Sair
        `;
        
        // Estilos simples de texto
        logoutLink.style.cssText = `
            color: #e74c3c !important;
            padding: 8px 15px;
            margin: 2px 5px;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            font-weight: 500;
            text-decoration: none;
            border-radius: 4px;
        `;
        
        // Efeitos hover simples
        logoutLink.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(231, 76, 60, 0.1)';
            this.style.color = '#c0392b !important';
        });
        
        logoutLink.addEventListener('mouseleave', function() {
            this.style.background = 'transparent';
            this.style.color = '#e74c3c !important';
        });
        
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
        
        logoutItem.appendChild(logoutLink);
        navMenu.appendChild(logoutItem);
    }
}

// NAVEGAÇÃO
function initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
        });
    }

    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('show-menu');
        });
    });
}

// FORMULÁRIOS
function initializeForms() {
    // Formulário de agendamento
    const examForm = document.querySelector('.appointment__form');
    if (examForm) {
        examForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const examType = document.getElementById('exam-type').value;
            const examDate = document.getElementById('exam-date').value;
            const examTime = document.getElementById('exam-time').value;
            
            if (!examType || !examDate || !examTime) {
                showNotification('Preencha todos os campos!', 'error');
                return;
            }
            
            showNotification('Agendamento enviado com sucesso!', 'success');
            examForm.reset();
        });
    }
    
    // Formulário de contato
    const contactForm = document.querySelector('.contact__form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            if (!name || !email || !message) {
                showNotification('Preencha todos os campos!', 'error');
                return;
            }
            
            showNotification('Mensagem enviada com sucesso!', 'success');
            contactForm.reset();
        });
    }
}

// NOTIFICAÇÕES
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" style="
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            margin-left: 10px;
            font-size: 18px;
        ">&times;</button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        z-index: 1000;
        min-width: 300px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    notification.style.background = type === 'success' ? '#27ae60' : '#e74c3c';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 4000);
}

// EFEITO SCROLL NO HEADER
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 100);
    }
});

// ANO ATUAL NO FOOTER
const currentYearElement = document.getElementById('current-year');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}