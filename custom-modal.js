/**
 * Custom Modal System - Sistema de Diálogos Personalizados
 * Substitui alert(), confirm() e prompt() por versões mais atrativas
 */

class CustomModal {
    constructor() {
        this.currentModal = null;
        this.init();
    }

    // Inicializar o sistema de modal
    init() {
        // Criar o HTML do modal se não existir
        if (!document.getElementById('customModalOverlay')) {
            this.createModalHTML();
        }
        
        // Configurar event listeners
        this.setupEventListeners();
    }

    // Criar a estrutura HTML do modal
    createModalHTML() {
        const modalHTML = `
            <div id="customModalOverlay" class="modal-overlay">
                <div id="customModalContainer" class="modal-container">
                    <div id="customModalHeader" class="modal-header">
                        <button class="modal-close" onclick="customModal.close()">&times;</button>
                        <div id="customModalIcon" class="modal-icon"></div>
                        <h2 id="customModalTitle" class="modal-title"></h2>
                    </div>
                    <div class="modal-body">
                        <div id="customModalMessage" class="modal-message"></div>
                        <div id="customModalButtons" class="modal-buttons"></div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    // Configurar event listeners
    setupEventListeners() {
        // Fechar com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.currentModal) {
                this.close();
            }
        });

        // Fechar clicando fora do modal
        const overlay = document.getElementById('customModalOverlay');
        if (overlay) {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.close();
                }
            });
        }
    }

    // Função principal para mostrar modal
    show(options) {
        const overlay = document.getElementById('customModalOverlay');
        const container = document.getElementById('customModalContainer');
        const icon = document.getElementById('customModalIcon');
        const title = document.getElementById('customModalTitle');
        const message = document.getElementById('customModalMessage');
        const buttonsContainer = document.getElementById('customModalButtons');

        if (!overlay) {
            console.error('Modal overlay not found. Make sure to include the CSS file.');
            return;
        }

        // Limpar classes anteriores
        container.className = 'modal-container';
        if (options.className) {
            container.classList.add(options.className);
        }

        // Configurar conteúdo
        icon.innerHTML = options.icon || '⚠️';
        title.textContent = options.title || 'Aviso';
        message.innerHTML = options.message || '';

        // Limpar botões anteriores
        buttonsContainer.innerHTML = '';

        // Criar botões
        options.buttons.forEach(button => {
            const btn = document.createElement('button');
            btn.className = `modal-btn ${button.className || 'modal-btn-secondary'}`;
            btn.textContent = button.text;
            btn.onclick = () => {
                if (button.callback) {
                    button.callback();
                }
                this.close();
            };
            buttonsContainer.appendChild(btn);
        });

        // Mostrar modal
        overlay.classList.add('active');
        this.currentModal = options;

        return this;
    }

    // Fechar modal
    close() {
        const overlay = document.getElementById('customModalOverlay');
        if (overlay) {
            overlay.classList.remove('active');
        }
        this.currentModal = null;
        return this;
    }

    // Métodos de conveniência para diferentes tipos de modal

    // Alerta simples
    alert(message, title = 'Aviso', icon = '💡') {
        return this.show({
            icon: icon,
            title: title,
            message: message,
            buttons: [
                {
                    text: 'OK',
                    className: 'modal-btn-primary'
                }
            ]
        });
    }

    // Confirmação
    confirm(message, title = 'Confirmação', onConfirm = null, onCancel = null) {
        return this.show({
            icon: '❓',
            title: title,
            message: message,
            buttons: [
                {
                    text: 'Cancelar',
                    className: 'modal-btn-secondary',
                    callback: onCancel
                },
                {
                    text: 'Confirmar',
                    className: 'modal-btn-primary',
                    callback: onConfirm
                }
            ]
        });
    }

    // Aviso de erro
    error(message, title = 'Erro') {
        return this.show({
            className: 'error-modal',
            icon: '❌',
            title: title,
            message: message,
            buttons: [
                {
                    text: 'Entendi',
                    className: 'modal-btn-danger'
                }
            ]
        });
    }

    // Aviso de sucesso
    success(message, title = 'Sucesso') {
        return this.show({
            className: 'success-modal',
            icon: '✅',
            title: title,
            message: message,
            buttons: [
                {
                    text: 'Ótimo!',
                    className: 'modal-btn-success'
                }
            ]
        });
    }

    // Aviso específico para PIX
    pixWarning(onAccept = null, onDecline = null, redirectUrl = null) {
        return this.show({
            className: 'pix-modal',
            icon: '<div class="pix-icon">PIX</div>',
            title: 'Pergunta 3 cartas Paga',
            message: 'Você será redirecionado para uma página de resposta com <strong> Tarôloga Mater </strong>Custo R$10 pagamento via PIX.<br><br>HOJE, exepcionalmente será <strong>COMPLETAMENTE GRÁTIS</strong>. Deseja continuar?',
            buttons: [
                {
                    text: 'Não, obrigado',
                    className: 'modal-btn-secondary',
                    callback: onDecline || (() => console.log('Usuário recusou pagamento PIX'))
                },
                {
                    text: 'Sim, continuar',
                    className: 'modal-btn-success',
                    callback: () => {
                        if (onAccept) {
                            onAccept();
                        }
                        if (redirectUrl) {
                            window.location.href = redirectUrl;
                        } else {
                            console.log('Usuário aceitou pagamento PIX');
                        }
                    }
                }
            ]
        });
    }

    // Aviso de shuffle (baseado no código original do usuário)
    shuffleWarning(onConfirm = null) {
        return this.show({
            className: 'warning-modal',
            icon: '🔄',
            title: 'AVISO',
            message: 'Esta ação desmarcará <strong>TODAS</strong> as cartas escolhidas.<br><br>Deseja continuar?',
            buttons: [
                {
                    text: 'Cancelar',
                    className: 'modal-btn-secondary'
                },
                {
                    text: 'Continuar',
                    className: 'modal-btn-danger',
                    callback: onConfirm || (() => window.location.reload())
                }
            ]
        });
    }
}

// Criar instância global
const customModal = new CustomModal();

// Funções globais para compatibilidade com código existente
function showCustomAlert(message, title, icon) {
    return customModal.alert(message, title, icon);
}

function showCustomConfirm(message, title, onConfirm, onCancel) {
    return customModal.confirm(message, title, onConfirm, onCancel);
}

function showPixDialog(onAccept, onDecline, redirectUrl) {
    return customModal.pixWarning(onAccept, onDecline, redirectUrl);
}

function showShuffleDialog(onConfirm) {
    return customModal.shuffleWarning(onConfirm);
}

// Substituir as funções nativas (opcional)
function replaceNativeDialogs() {
    // Backup das funções originais
    window._originalAlert = window.alert;
    window._originalConfirm = window.confirm;
    
    // Substituir alert
    window.alert = function(message) {
        customModal.alert(message);
    };
    
    // Substituir confirm
    window.confirm = function(message) {
        let result = false;
        customModal.confirm(
            message,
            'Confirmação',
            () => { result = true; },
            () => { result = false; }
        );
        return result;
    };
}

// Restaurar funções nativas
function restoreNativeDialogs() {
    if (window._originalAlert) {
        window.alert = window._originalAlert;
    }
    if (window._originalConfirm) {
        window.confirm = window._originalConfirm;
    }
}

// Exportar para uso em módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CustomModal;
}

