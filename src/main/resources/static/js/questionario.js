document.addEventListener('DOMContentLoaded', function() {
    const totalQuestions = 5;
    let currentQuestion = 1;
    const answers = {};
    
    // Atualizar barra de progresso
    function updateProgress() {
        const progress = document.getElementById('progress');
        const percentage = ((currentQuestion - 1) / totalQuestions) * 100;
        progress.style.width = `${percentage}%`;
    }
    
    // Ir para próxima pergunta
    function nextQuestion() {
        if (currentQuestion < totalQuestions) {
            document.getElementById(`question-${currentQuestion}`).classList.remove('active');
            currentQuestion++;
            document.getElementById(`question-${currentQuestion}`).classList.add('active');
            updateProgress();
        } else if (currentQuestion === totalQuestions) {
            document.getElementById(`question-${currentQuestion}`).classList.remove('active');
            const priority = calculatePriority();
            showPriorityAlert(priority);
            document.getElementById('result').classList.add('active');
            updateProgress();
        }
    }
    
    // Voltar para pergunta anterior
    function prevQuestion() {
        if (currentQuestion > 1) {
            document.getElementById(`question-${currentQuestion}`).classList.remove('active');
            currentQuestion--;
            document.getElementById(`question-${currentQuestion}`).classList.add('active');
            updateProgress();
        }
    }
    
    // Selecionar opção
    function selectOption(option) {
        // Remover seleção de todas as opções nesta pergunta
        const options = option.parentElement.querySelectorAll('.option');
        options.forEach(opt => opt.classList.remove('selected'));
        
        // Selecionar a opção clicada
        option.classList.add('selected');
        
        // Salvar resposta
        answers[`question-${currentQuestion}`] = option.getAttribute('data-value');
    }
    
    // ========== FUNÇÃO PARA SALVAR NO LOCALSTORAGE COMPARTILHADO ==========
    function salvarTriagemNoSistema(priority, score) {
        const usuarioLogado = JSON.parse(sessionStorage.getItem("currentUser"));
        
        // Pegar os sintomas das respostas
        const sintomas = obterSintomasDasRespostas();
        
        // Criar dados da triagem
        const dadosTriagem = {
            id: 'TR' + Date.now(), // ID único baseado no timestamp
            paciente: usuarioLogado ? usuarioLogado.nome : 'Paciente Anônimo',
            idade: usuarioLogado ? (usuarioLogado.idade || 0) : 0,
            sintomas: sintomas,
            nivel: determinarNivelEmergencia(score),
            pontuacao: score,
            status: 'pendente',
            data: new Date().toISOString(),
            usuario: usuarioLogado ? usuarioLogado.nome : 'Anônimo',
            origem: 'questionario_paciente'
        };

        console.log('💾 Salvando triagem no sistema:', dadosTriagem);
        
        // Salvar no localStorage compartilhado
        salvarTriagemNoLocalStorage(dadosTriagem);
        
        // Também salvar no banco (se quiser manter essa funcionalidade)
        salvarTriagemNoBanco(priority, score);
    }
    
    // Função para salvar no localStorage compartilhado
    function salvarTriagemNoLocalStorage(triagem) {
        try {
            // Pega as triagens existentes ou cria array vazio
            let triagens = JSON.parse(localStorage.getItem('triagensSistema')) || [];
            
            // Adiciona a nova triagem no início
            triagens.unshift(triagem);
            
            // Salva de volta no localStorage
            localStorage.setItem('triagensSistema', JSON.stringify(triagens));
            
            console.log('✅ Triagem salva no localStorage. Total:', triagens.length);
            
        } catch (error) {
            console.error('❌ Erro ao salvar no localStorage:', error);
        }
    }
    
    // Função para determinar nível baseado na pontuação
    function determinarNivelEmergencia(pontuacao) {
        if (pontuacao >= 8) return 'vermelho';
        if (pontuacao >= 5) return 'laranja';
        if (pontuacao >= 3) return 'amarelo';
        if (pontuacao >= 1) return 'verde';
        return 'azul';
    }
    
    // Calcular prioridade com base nas respostas
    function calculatePriority() {
        let score = 0;
        
        // Pontuação baseada nas respostas
        for (let key in answers) {
            const value = parseInt(answers[key]);
            score += value;
            console.log(`Pergunta ${key}: ${value} pontos`);
        }
        
        console.log(`Pontuação total: ${score}`);
        
        const priorityResult = document.getElementById('priority-result');
        const emergencyWarning = document.getElementById('emergency-warning');
        
        let priority = '';
        
        if (score >= 8) {
            priorityResult.innerHTML = '<div class="priority-high">PRIORIDADE ALTA - Atendimento Imediato</div>';
            priorityResult.innerHTML += '<p>Baseado em suas respostas, você será atendido com prioridade.</p>';
            emergencyWarning.style.display = 'block';
            priority = 'alta';
        } else if (score >= 4) {
            priorityResult.innerHTML = '<div class="priority-medium">PRIORIDADE MÉDIA</div>';
            priorityResult.innerHTML += '<p>Seu atendimento será realizado em até 1 hora.</p>';
            priority = 'media';
        } else {
            priorityResult.innerHTML = '<div class="priority-low">PRIORIDADE BAIXA</div>';
            priorityResult.innerHTML += '<p>Seu atendimento será realizado em até 2 horas.</p>';
            priority = 'baixa';
        }
        
        // SALVAR NO SISTEMA COMPARTILHADO
        salvarTriagemNoSistema(priority, score);
        
        return priority;
    }
    
    // ========== FUNÇÃO PARA SALVAR NO BANCO (MANTIDA) ==========
    function salvarTriagemNoBanco(priority, score) {
        const usuarioLogado = JSON.parse(sessionStorage.getItem("currentUser"));
        
        if (!usuarioLogado || !usuarioLogado.id) {
            console.log('Usuário não está logado');
            return;
        }

        // Pegar os sintomas das respostas
        const sintomas = obterSintomasDasRespostas();

        const dadosTriagem = {
            usuarioId: usuarioLogado.id,
            usuarioNome: usuarioLogado.nome,
            nivelEmergencia: priority,
            pontuacao: score,
            sintomas: sintomas
        };

        console.log('Enviando triagem para o banco:', dadosTriagem);

        fetch('http://localhost:8080/triagem', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dadosTriagem)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro HTTP: ' + response.status);
            }
            return response.json();
        })
        .then(triagemSalva => {
            console.log('✅ Triagem salva no banco:', triagemSalva);
        })
        .catch(error => {
            console.error('❌ Erro ao salvar triagem:', error);
        });
    }

    // Função para obter os sintomas baseados nas respostas
    function obterSintomasDasRespostas() {
        const sintomas = [];
        
        // Mapear as respostas para sintomas
        for (let key in answers) {
            const perguntaNum = key.split('-')[1];
            const valor = answers[key];
            
            switch(perguntaNum) {
                case '1':
                    sintomas.push(getTextoOpcao(perguntaNum, valor));
                    break;
                case '2':
                    if (valor > 0) sintomas.push('Dor nível ' + valor);
                    break;
                case '3':
                    if (valor > 0) sintomas.push('Febre nível ' + valor);
                    break;
                case '4':
                    if (valor > 0) sintomas.push('Problemas respiratórios nível ' + valor);
                    break;
                case '5':
                    sintomas.push('Sintomas há ' + getTextoOpcao(perguntaNum, valor));
                    break;
            }
        }
        
        return sintomas.join(', ');
    }

    // Função auxiliar para pegar o texto da opção selecionada
    function getTextoOpcao(perguntaNum, valor) {
        const opcoes = {
            '1': ['Consulta de rotina', 'Febre ou sintomas gripais', 'Dor ou desconforto', 'Problemas respiratórios', 'Ferimento ou trauma'],
            '5': ['Mais de 1 semana', '4 a 7 dias', '2 a 3 dias', 'Menos de 24 horas']
        };
        
        return opcoes[perguntaNum] ? opcoes[perguntaNum][valor] : 'Opção ' + valor;
    }
    
    // Mostrar alerta customizado com a prioridade
    function showPriorityAlert(priority) {
        let message = '';
        let title = '';
        let icon = '';
        let bgColor = '';
        
        switch(priority) {
            case 'alta':
                title = '⚠️ PRIORIDADE ALTA';
                message = 'Você será atendido imediatamente! Procure a recepção de emergência.';
                icon = '🚨';
                bgColor = '#e74c3c';
                break;
            case 'media':
                title = '🟡 PRIORIDADE MÉDIA';
                message = 'Seu atendimento será em até 1 hora. Aguarde na sala de espera.';
                icon = '⏳';
                bgColor = '#f39c12';
                break;
            case 'baixa':
                title = '🟢 PRIORIDADE BAIXA';
                message = 'Seu atendimento será em até 2 horas. Aguarde com tranquilidade.';
                icon = '✅';
                bgColor = '#27ae60';
                break;
        }
        
        // MOSTRAR O ALERTA ORIGINAL DO SISTEMA
        mostrarAlertaOriginal(priority, title, message);
        
        // E TAMBÉM o alerta customizado
        createCustomAlert(title, message, icon, bgColor);
    }
    
    // Mostrar o alerta original do sistema
    function mostrarAlertaOriginal(priority, title, message) {
        const priorityResult = document.getElementById('priority-result');
        const emergencyWarning = document.getElementById('emergency-warning');
        
        // Garantir que o resultado está visível
        if (priority === 'alta') {
            priorityResult.innerHTML = '<div class="priority-high">PRIORIDADE ALTA - Atendimento Imediato</div>';

            emergencyWarning.style.display = 'block';
        } else if (priority === 'media') {
            priorityResult.innerHTML = '<div class="priority-medium">PRIORIDADE MÉDIA</div>';
            priorityResult.innerHTML += '<p>Seu atendimento será realizado em até 1 hora.</p>';
            emergencyWarning.style.display = 'none';
        } else {
            priorityResult.innerHTML = '<div class="priority-low">PRIORIDADE BAIXA</div>';
            priorityResult.innerHTML += '<p>Seu atendimento será realizado em até 2 horas.</p>';
            emergencyWarning.style.display = 'none';
        }
        
        // Garantir que a tela de resultado está visível
        document.getElementById('result').classList.add('active');
        document.getElementById('result').style.display = 'block';
    }
    
    // Criar alerta customizado
    function createCustomAlert(title, message, icon, bgColor) {
        // Remove alerta anterior se existir
        const existingAlert = document.querySelector('.custom-alert-overlay');
        if (existingAlert) {
            existingAlert.remove();
        }
        
        // Criar overlay
        const overlay = document.createElement('div');
        overlay.className = 'custom-alert-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.6);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease-out;
        `;
        
        // Criar card do alerta
        const alertCard = document.createElement('div');
        alertCard.className = 'custom-alert-card';
        alertCard.style.cssText = `
            background: white;
            border-radius: 12px;
            padding: 30px;
            max-width: 400px;
            width: 90%;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            animation: slideUp 0.4s ease-out;
            border-top: 6px solid ${bgColor};
        `;
        
        // Conteúdo do alerta
        alertCard.innerHTML = `
            <div class="alert-icon" style="font-size: 48px; margin-bottom: 15px;">
                ${icon}
            </div>
            <h2 class="alert-title" style="color: ${bgColor}; margin-bottom: 15px; font-size: 24px;">
                ${title}
            </h2>
            <p class="alert-message" style="color: #555; margin-bottom: 25px; font-size: 16px; line-height: 1.5;">
                ${message}
            </p>
            <button class="alert-close-btn" style="
                background: ${bgColor};
                color: white;
                border: none;
                padding: 12px 30px;
                border-radius: 6px;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s;
            " onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">
                Entendi
            </button>
        `;
        
        // Adicionar ao DOM
        overlay.appendChild(alertCard);
        document.body.appendChild(overlay);
        
        // Fechar alerta ao clicar no botão
        const closeBtn = alertCard.querySelector('.alert-close-btn');
        closeBtn.addEventListener('click', function() {
            overlay.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (overlay.parentElement) {
                    overlay.remove();
                }
            }, 300);
        });
        
        // Fechar alerta ao clicar no overlay
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                overlay.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => {
                    if (overlay.parentElement) {
                        overlay.remove();
                    }
                }, 300);
            }
        });
        
        // Focar no botão
        closeBtn.focus();
    }
    
    // Adicionar estilos CSS para as animações
    const alertStyles = document.createElement('style');
    alertStyles.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
        
        @keyframes slideUp {
            from { 
                opacity: 0;
                transform: translateY(30px) scale(0.9);
            }
            to { 
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        .custom-alert-card {
            transition: all 0.3s ease;
        }
        
        .alert-close-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
    `;
    document.head.appendChild(alertStyles);
    
    // Reiniciar questionário
    function restartQuestionnaire() {
        currentQuestion = 1;
        document.getElementById('result').classList.remove('active');
        document.getElementById(`question-${totalQuestions}`).classList.remove('active');
        document.getElementById('question-1').classList.add('active');
        
        // Limpar seleções
        const allOptions = document.querySelectorAll('.option');
        allOptions.forEach(option => option.classList.remove('selected'));
        
        // Limpar respostas
        for (let key in answers) {
            delete answers[key];
        }
        
        updateProgress();
    }
    
    // Event listeners
    document.querySelectorAll('.next-btn').forEach(button => {
        button.addEventListener('click', nextQuestion);
    });
    
    document.querySelectorAll('.prev-btn').forEach(button => {
        button.addEventListener('click', prevQuestion);
    });
    
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            selectOption(this);
        });
    });
    
    document.querySelector('.submit-btn').addEventListener('click', nextQuestion);
    document.querySelector('.restart-btn').addEventListener('click', restartQuestionnaire);
    
    // Inicializar barra de progresso
    updateProgress();
});