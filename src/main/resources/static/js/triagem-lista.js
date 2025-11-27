// Dados REAIS do sistema
function carregarTriagensReais() {
    const triagensSalvas = localStorage.getItem('triagensSistema');
    return triagensSalvas ? JSON.parse(triagensSalvas) : [];
}

let triagensData = carregarTriagensReais();

// Elementos DOM
const tableBody = document.getElementById('tableBody');
const totalCount = document.getElementById('totalCount');
const criticalCount = document.getElementById('criticalCount');
const waitingCount = document.getElementById('waitingCount');

// VERIFICAÇÃO DE LOGIN
function verificarLogin() {
    if (localStorage.getItem('profissionalLogado') !== 'true') {
        window.location.href = 'profissional-login.html';
        return false;
    }
    return true;
}

// FUNÇÃO SAIR
function sair() {
    localStorage.removeItem('profissionalLogado');
    localStorage.removeItem('profissionalNome');
    localStorage.removeItem('profissionalEspecialidade');
    window.location.href = 'profissional-login.html';
}

// ATUALIZAR DADOS REAIS
function atualizarDados() {
    triagensData = carregarTriagensReais();
    loadTableData();
    updateCounters();
    console.log('🔄 Dados atualizados. Total de triagens:', triagensData.length);
}

// ========== NOVAS FUNÇÕES ==========

// MARCAR COMO ATENDIDO
function marcarComoAtendido(id) {
    if (confirm('Deseja marcar esta triagem como atendida?')) {
        // Encontra a triagem pelo ID
        const triagemIndex = triagensData.findIndex(t => t.id === id);
        
        if (triagemIndex !== -1) {
            // Atualiza o status para "finalizado"
            triagensData[triagemIndex].status = 'finalizado';
            
            // Salva no localStorage
            localStorage.setItem('triagensSistema', JSON.stringify(triagensData));
            
            // Atualiza a tabela
            loadTableData();
            updateCounters();
            
            console.log(`✅ Triagem ${id} marcada como atendida`);
        }
    }
}

// EXCLUIR TRIAGEM
function excluirTriagem(id) {
    if (confirm('Tem certeza que deseja excluir esta triagem?\nEsta ação não pode ser desfeita.')) {
        // Filtra removendo a triagem com o ID
        triagensData = triagensData.filter(t => t.id !== id);
        
        // Salva no localStorage
        localStorage.setItem('triagensSistema', JSON.stringify(triagensData));
        
        // Atualiza a tabela
        loadTableData();
        updateCounters();
        
        console.log(`🗑️ Triagem ${id} excluída`);
    }
}

// ========== FIM DAS NOVAS FUNÇÕES ==========

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se está logado
    if (!verificarLogin()) return;
    
    // Mostra dados do profissional logado
    const nome = localStorage.getItem('profissionalNome') || 'Profissional';
    const especialidade = localStorage.getItem('profissionalEspecialidade') || '';
    document.getElementById('profissionalNome').textContent = `${nome}`;
    
    // Inicializa a página com dados REAIS
    atualizarDados();
    
    // Atualiza a cada 3 segundos para pegar novas triagens
    setInterval(atualizarDados, 3000);
});

function loadTableData() {
    tableBody.innerHTML = '';
    
    if (triagensData.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align: center; padding: 40px; color: #666;">
                    <div style="font-size: 48px; margin-bottom: 10px;">📋</div>
                    <h3>Nenhuma triagem encontrada</h3>
                    <p>Quando os pacientes fizerem triagens, elas aparecerão aqui automaticamente.</p>
                </td>
            </tr>
        `;
        return;
    }
    
    // Mostra todas as triagens (sem paginação)
    triagensData.forEach(triagem => {
        const row = document.createElement('tr');
        
        // Verificar se é uma triagem nova (menos de 2 minutos)
        const isNova = isTriagemNova(triagem.data);
        const novaBadge = isNova ? '<span class="badge-nova">NOVA</span>' : '';
        
        // Botões de ação (mostrar apenas se não estiver finalizado)
        const botoesAcao = triagem.status === 'finalizado' 
            ? '<span class="status-finalizado-text">✅ Atendido</span>'
            : `
                <div class="action-buttons-cell">
                    <button class="btn-atendido" onclick="marcarComoAtendido('${triagem.id}')" title="Marcar como atendido">
                        ✅ Atendido
                    </button>
                    <button class="btn-excluir" onclick="excluirTriagem('${triagem.id}')" title="Excluir triagem">
                        🗑️ Excluir
                    </button>
                </div>
            `;
        
        row.innerHTML = `
            <td>${triagem.id} ${novaBadge}</td>
            <td><strong>${triagem.paciente}</strong></td>
            <td>${triagem.idade} anos</td>
            <td>${triagem.sintomas}</td>
            <td><span class="nivel-${triagem.nivel}">${getNivelText(triagem.nivel)}</span></td>
            <td>${triagem.pontuacao.toFixed(1)}</td>
            <td><span class="status-${triagem.status}">${getStatusText(triagem.status)}</span></td>
            <td>${formatDateTime(triagem.data)}</td>
            <td>${botoesAcao}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Função para verificar se a triagem é nova (menos de 2 minutos)
function isTriagemNova(dataString) {
    const triagemDate = new Date(dataString);
    const agora = new Date();
    const diferenca = agora - triagemDate;
    return diferenca < 120000; // 2 minutos em milissegundos
}

function updateCounters() {
    const critical = triagensData.filter(t => t.nivel === 'vermelho').length;
    const waiting = triagensData.filter(t => t.status === 'pendente').length;
    
    totalCount.textContent = triagensData.length;
    criticalCount.textContent = critical;
    waitingCount.textContent = waiting;
}

// Funções auxiliares
function getNivelText(nivel) {
    const niveis = {
        'vermelho': 'Vermelho',
        'laranja': 'Laranja',
        'amarelo': 'Amarelo',
        'verde': 'Verde',
        'azul': 'Azul'
    };
    return niveis[nivel] || nivel;
}

function getStatusText(status) {
    const statusMap = {
        'pendente': 'Pendente',
        'em-atendimento': 'Em Atendimento',
        'finalizado': 'Finalizado'
    };
    return statusMap[status] || status;
}

function formatDateTime(dateTimeString) {
    const date = new Date(dateTimeString);
    return date.toLocaleString('pt-BR');
}