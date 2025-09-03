const { ipcRenderer } = require('electron');

// Estado da aplicação
let currentView = 'playback-list';
let playbackItems = [];
let currentPlaybackIndex = 0;
let isPlaying = false;
let currentTime = 0;
let totalTime = 123; // 2:03 em segundos

// Elementos DOM serão inicializados após o DOM estar carregado
let elements = {};

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM carregado, inicializando aplicação...');
    initializeApp();
    setupEventListeners();
    loadSampleData();
    updateTimeDisplay();
    updateProgressBar();
});

// Inicializar a aplicação
function initializeApp() {
    console.log('Inicializando aplicação...');
    // Inicializar elementos DOM
    initializeElements();
    
    // Configurar view inicial
    showView('playback-list');
    
    // Configurar controles de título da janela
    setupTitleBarControls();
}

// Inicializar elementos DOM
function initializeElements() {
    console.log('Inicializando elementos DOM...');
    elements = {
        // Navegação
        navItems: document.querySelectorAll('.nav-item'),
        viewContents: document.querySelectorAll('.view-content'),
        
        // Controles de playback
        playBtn: document.getElementById('playBtn'),
        prevBtn: document.getElementById('prevBtn'),
        nextBtn: document.getElementById('nextBtn'),
        progressFill: document.getElementById('progressFill'),
        currentTimeDisplay: document.getElementById('currentTime'),
        totalTimeDisplay: document.getElementById('totalTime'),
        
        // Lista de playback
        playbackItems: document.getElementById('playbackItems'),
        addPlaybackBtn: document.getElementById('addPlaybackBtn'),
        
        // Modal
        modal: document.getElementById('addPlaybackModal'),
        closeModalBtn: document.getElementById('closeModalBtn'),
        cancelBtn: document.getElementById('cancelBtn'),
        saveBtn: document.getElementById('saveBtn'),
        
        // Formulário
        titleInput: document.getElementById('playbackTitle'),
        urlInput: document.getElementById('playbackUrl'),
        userInput: document.getElementById('playbackUser')
    };
    
    console.log('Elementos DOM inicializados:', elements);
    console.log('Nav items encontrados:', elements.navItems.length);
    console.log('View contents encontrados:', elements.viewContents.length);
}

// Configurar event listeners
function setupEventListeners() {
    console.log('Configurando event listeners...');
    
    if (!elements.navItems || elements.navItems.length === 0) {
        console.error('Nenhum nav-item encontrado!');
        return;
    }
    
    console.log('Elementos navItems encontrados:', elements.navItems.length);
    
    // Navegação
    elements.navItems.forEach((item, index) => {
        console.log(`Configurando nav-item ${index}:`, item.dataset.view);
        
        // Remover event listeners existentes
        item.removeEventListener('click', handleNavClick);
        
        // Adicionar novo event listener
        item.addEventListener('click', handleNavClick);
    });
    
    // Controles de playback
    if (elements.playBtn) elements.playBtn.addEventListener('click', togglePlay);
    if (elements.prevBtn) elements.prevBtn.addEventListener('click', previousTrack);
    if (elements.nextBtn) elements.nextBtn.addEventListener('click', nextTrack);
    
    // Modal
    if (elements.addPlaybackBtn) elements.addPlaybackBtn.addEventListener('click', openModal);
    if (elements.closeModalBtn) elements.closeModalBtn.addEventListener('click', closeModal);
    if (elements.cancelBtn) elements.cancelBtn.addEventListener('click', closeModal);
    if (elements.saveBtn) elements.saveBtn.addEventListener('click', savePlayback);
    
    // Fechar modal ao clicar fora
    if (elements.modal) {
        elements.modal.addEventListener('click', (e) => {
            if (e.target === elements.modal) {
                closeModal();
            }
        });
    }
    
    // Atalhos de teclado
    document.addEventListener('keydown', handleKeyboardShortcuts);
    
    // Novas funcionalidades das telas
    setupNewViewEventListeners();
}

// Handler para clique na navegação
function handleNavClick(event) {
    const item = event.currentTarget;
    const view = item.dataset.view;
    console.log('Clicou no item de navegação:', view);
    
    if (view) {
        showView(view);
        updateNavigation(item);
    } else {
        console.error('Item não tem data-view definido:', item);
    }
}

// Configurar controles da barra de título
function setupTitleBarControls() {
    try {
        const { remote } = require('electron');
        
        if (elements.closeBtn) {
            elements.closeBtn.addEventListener('click', () => {
                window.close();
            });
        }
        
        if (elements.minimizeBtn) {
            elements.minimizeBtn.addEventListener('click', () => {
                remote.getCurrentWindow().minimize();
            });
        }
    } catch (error) {
        console.log('Controles de título não disponíveis:', error.message);
    }
}

// Mostrar view específica
function showView(viewName) {
    console.log('Tentando mostrar view:', viewName);
    
    if (!elements.viewContents || elements.viewContents.length === 0) {
        console.error('Nenhum view-content encontrado!');
        return;
    }
    
    // Esconder todas as views
    elements.viewContents.forEach(view => {
        view.classList.remove('active');
        console.log('Removendo active de:', view.id);
    });
    
    // Mostrar view selecionada
    const targetView = document.getElementById(`${viewName}-view`);
    console.log('Target view encontrada:', targetView);
    
    if (targetView) {
        targetView.classList.add('active');
        currentView = viewName;
        console.log('View ativada com sucesso:', viewName);
    } else {
        console.error('View não encontrada:', viewName);
    }
}

// Atualizar navegação
function updateNavigation(activeItem) {
    if (!elements.navItems) return;
    
    elements.navItems.forEach(item => {
        item.classList.remove('active');
    });
    activeItem.classList.add('active');
}

// Controles de playback
function togglePlay() {
    isPlaying = !isPlaying;
    
    if (isPlaying) {
        elements.playBtn.innerHTML = '<i class="fas fa-play"></i>';
        startPlayback();
    } else {
        elements.playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        pausePlayback();
    }
}

function startPlayback() {
    // Simular progresso do playback
    playbackInterval = setInterval(() => {
        if (currentTime < totalTime) {
            currentTime++;
            updateTimeDisplay();
            updateProgressBar();
        } else {
            nextTrack();
        }
    }, 1000);
}

function pausePlayback() {
    if (playbackInterval) {
        clearInterval(playbackInterval);
        playbackInterval = null;
    }
}

function previousTrack() {
    if (currentPlaybackIndex > 0) {
        currentPlaybackIndex--;
        loadTrack(currentPlaybackIndex);
    }
}

function nextTrack() {
    if (currentPlaybackIndex < playbackItems.length - 1) {
        currentPlaybackIndex++;
        loadTrack(currentPlaybackIndex);
    } else {
        // Voltar ao início
        currentPlaybackIndex = 0;
        loadTrack(currentPlaybackIndex);
    }
}

function loadTrack(index) {
    if (playbackItems[index]) {
        const item = playbackItems[index];
        
        // Atualizar título
        const titleElement = document.querySelector('.playback-header h2');
        if (titleElement) {
            titleElement.textContent = item.title;
        }
        
        // Resetar tempo
        currentTime = 0;
        totalTime = item.duration || 123;
        
        // Atualizar displays
        updateTimeDisplay();
        updateProgressBar();
        
        // Pausar se estiver tocando
        if (isPlaying) {
            pausePlayback();
            togglePlay();
        }
    }
}

// Atualizar displays de tempo
function updateTimeDisplay() {
    if (elements.currentTimeDisplay) {
        elements.currentTimeDisplay.textContent = formatTime(currentTime);
    }
    if (elements.totalTimeDisplay) {
        elements.totalTimeDisplay.textContent = formatTime(totalTime);
    }
}

function updateProgressBar() {
    if (elements.progressFill) {
        const progress = (currentTime / totalTime) * 100;
        elements.progressFill.style.width = `${progress}%`;
    }
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Modal
function openModal() {
    if (elements.modal) {
        elements.modal.classList.add('active');
        if (elements.titleInput) elements.titleInput.focus();
    }
}

function closeModal() {
    if (elements.modal) {
        elements.modal.classList.remove('active');
        clearForm();
    }
}

function clearForm() {
    if (elements.titleInput) elements.titleInput.value = '';
    if (elements.urlInput) elements.urlInput.value = '';
    if (elements.userInput) elements.userInput.value = '';
}

function savePlayback() {
    const title = elements.titleInput ? elements.titleInput.value.trim() : '';
    const url = elements.urlInput ? elements.urlInput.value.trim() : '';
    const user = elements.userInput ? elements.userInput.value.trim() : '';
    
    if (!title || !url || !user) {
        alert('Por favor, preencha todos os campos.');
        return;
    }
    
    // Validar URL do YouTube
    if (!url.includes('youtube.com/watch?v=')) {
        alert('Por favor, insira uma URL válida do YouTube.');
        return;
    }
    
    // Criar novo item
    const newItem = {
        id: Date.now(),
        title: title,
        url: url,
        user: user,
        duration: 123, // Duração padrão
        addedAt: new Date()
    };
    
    // Adicionar à lista
    playbackItems.push(newItem);
    
    // Atualizar interface
    renderPlaybackItems();
    
    // Fechar modal
    closeModal();
    
    // Mostrar confirmação
    showNotification('Playback adicionado com sucesso!');
}

// Renderizar lista de playback
function renderPlaybackItems() {
    if (elements.playbackItems) {
        elements.playbackItems.innerHTML = '';
        
        playbackItems.forEach((item, index) => {
            const itemElement = createPlaybackItemElement(item, index);
            elements.playbackItems.appendChild(itemElement);
        });
    }
}

function createPlaybackItemElement(item, index) {
    const div = document.createElement('div');
    div.className = 'playback-item';
    div.dataset.index = index;
    
    div.innerHTML = `
        <div class="item-drag">
            <i class="fas fa-bars"></i>
        </div>
        <div class="item-checkbox" data-index="${index}"></div>
        <div class="item-content">
            <div class="item-user">${item.user}</div>
            <div class="item-title">${item.title}</div>
            <a href="${item.url}" class="item-url" target="_blank">${item.url}</a>
        </div>
        <button class="item-remove" data-index="${index}">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Event listeners para o item
    const checkbox = div.querySelector('.item-checkbox');
    const removeBtn = div.querySelector('.item-remove');
    
    checkbox.addEventListener('click', () => {
        checkbox.classList.toggle('checked');
        if (checkbox.classList.contains('checked')) {
            currentPlaybackIndex = index;
            loadTrack(index);
        }
    });
    
    removeBtn.addEventListener('click', () => {
        removePlaybackItem(index);
    });
    
    return div;
}

function removePlaybackItem(index) {
    if (confirm('Tem certeza que deseja remover este item?')) {
        playbackItems.splice(index, 1);
        
        // Ajustar índice atual se necessário
        if (currentPlaybackIndex >= index && currentPlaybackIndex > 0) {
            currentPlaybackIndex--;
        }
        
        // Atualizar interface
        renderPlaybackItems();
        
        // Se não há mais itens, resetar
        if (playbackItems.length === 0) {
            currentPlaybackIndex = 0;
            const titleElement = document.querySelector('.playback-header h2');
            if (titleElement) {
                titleElement.textContent = 'Nenhum playback';
            }
            currentTime = 0;
            totalTime = 0;
            updateTimeDisplay();
            updateProgressBar();
        }
        
        showNotification('Item removido com sucesso!');
    }
}

// Carregar dados de exemplo
function loadSampleData() {
    playbackItems = [
        {
            id: 1,
            title: 'Playback 1 - fulano',
            url: 'https://www.youtube.com/watch?v=M4anTW9AUrQ',
            user: 'user1',
            duration: 123,
            addedAt: new Date()
        },
        {
            id: 2,
            title: 'Playback 2 - cicrano',
            url: 'https://www.youtube.com/watch?v=M4anTW9AUrQ',
            user: 'user12',
            duration: 180,
            addedAt: new Date()
        },
        {
            id: 3,
            title: 'Playback 3 - gerson',
            url: 'https://www.youtube.com/watch?v=M4anTW9AUrQ',
            user: 'user3',
            duration: 210,
            addedAt: new Date()
        },
        {
            id: 4,
            title: 'Playback 4 - felipe',
            url: 'https://www.youtube.com/watch?v=M4anTW9AUrQ',
            user: 'user4',
            duration: 150,
            addedAt: new Date()
        },
        {
            id: 5,
            title: 'Playback 6 - felipe',
            url: 'https://www.youtube.com/watch?v=M4anTW9AUrQ',
            user: 'user4',
            duration: 195,
            addedAt: new Date()
        }
    ];
    
    renderPlaybackItems();
    
    // Carregar primeiro item
    if (playbackItems.length > 0) {
        loadTrack(0);
    }
}

// Atalhos de teclado
function handleKeyboardShortcuts(e) {
    switch(e.code) {
        case 'Space':
            e.preventDefault();
            togglePlay();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            previousTrack();
            break;
        case 'ArrowRight':
            e.preventDefault();
            nextTrack();
            break;
        case 'Escape':
            closeModal();
            break;
    }
}

// Notificações
function showNotification(message) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Estilos da notificação
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: '#28a745',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '6px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Variáveis globais
let playbackInterval = null;

// ===== NOVAS FUNCIONALIDADES DAS TELAS =====

// Configurar event listeners para as novas telas
function setupNewViewEventListeners() {
    // Midia Bot
    setupMidiaBotEvents();
    
    // Letras Bot
    setupLetrasBotEvents();
    
    // Mesa Automation
    setupMesaAutomationEvents();
    
    // WhatsApp
    setupWhatsAppEvents();
    
    // Rotinas Inteligentes
    setupRotinasInteligentesEvents();
    
    // Status
    setupStatusEvents();
    
    // Configurações
    setupConfiguracoesEvents();
}

// Midia Bot Events
function setupMidiaBotEvents() {
    const startBotBtn = document.getElementById('startBotBtn');
    const stopBotBtn = document.getElementById('stopBotBtn');
    const restartBotBtn = document.getElementById('restartBotBtn');
    const defaultVolume = document.getElementById('defaultVolume');
    const volumeValue = document.getElementById('volumeValue');
    
    if (startBotBtn) {
        startBotBtn.addEventListener('click', () => {
            showNotification('Bot iniciado com sucesso!');
            startBotBtn.disabled = true;
            stopBotBtn.disabled = false;
        });
    }
    
    if (stopBotBtn) {
        stopBotBtn.addEventListener('click', () => {
            showNotification('Bot parado com sucesso!');
            stopBotBtn.disabled = true;
            startBotBtn.disabled = false;
        });
    }
    
    if (restartBotBtn) {
        restartBotBtn.addEventListener('click', () => {
            showNotification('Bot reiniciado com sucesso!');
        });
    }
    
    if (defaultVolume && volumeValue) {
        defaultVolume.addEventListener('input', (e) => {
            volumeValue.textContent = `${e.target.value}%`;
        });
    }
}

// Letras Bot Events
function setupLetrasBotEvents() {
    const lyricsSearch = document.getElementById('lyricsSearch');
    const addLyricsBtn = document.getElementById('addLyricsBtn');
    
    if (lyricsSearch) {
        lyricsSearch.addEventListener('input', (e) => {
            // Simular busca de letras
            console.log('Buscando letras:', e.target.value);
        });
    }
    
    if (addLyricsBtn) {
        addLyricsBtn.addEventListener('click', () => {
            showNotification('Funcionalidade de adicionar letras em desenvolvimento!');
        });
    }
}

// Mesa Automation Events
function setupMesaAutomationEvents() {
    // Configurar sliders verticais
    const verticalSliders = document.querySelectorAll('.vertical-slider');
    verticalSliders.forEach(slider => {
        slider.addEventListener('input', (e) => {
            const faderValue = e.target.parentElement.querySelector('.fader-value');
            if (faderValue) {
                faderValue.textContent = `${e.target.value} dB`;
            }
        });
    });
    
    // Configurar presets
    const presetBtns = document.querySelectorAll('.preset-btn');
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const presetName = btn.querySelector('span').textContent;
            showNotification(`Preset "${presetName}" aplicado com sucesso!`);
        });
    });
}

// WhatsApp Events
function setupWhatsAppEvents() {
    const refreshConnection = document.getElementById('refreshConnection');
    const addTemplateBtn = document.getElementById('addTemplateBtn');
    
    if (refreshConnection) {
        refreshConnection.addEventListener('click', () => {
            showNotification('Conexão atualizada com sucesso!');
        });
    }
    
    if (addTemplateBtn) {
        addTemplateBtn.addEventListener('click', () => {
            showNotification('Funcionalidade de adicionar template em desenvolvimento!');
        });
    }
}

// Rotinas Inteligentes Events
function setupRotinasInteligentesEvents() {
    const createRoutineBtn = document.getElementById('createRoutineBtn');
    const routineFilter = document.getElementById('routineFilter');
    
    if (createRoutineBtn) {
        createRoutineBtn.addEventListener('click', () => {
            showNotification('Funcionalidade de criar rotina em desenvolvimento!');
        });
    }
    
    if (routineFilter) {
        routineFilter.addEventListener('change', (e) => {
            const filterValue = e.target.value;
            showNotification(`Filtro aplicado: ${filterValue}`);
        });
    }
}

// Status Events
function setupStatusEvents() {
    // Simular dados em tempo real
    setInterval(() => {
        updateSystemStatus();
    }, 5000);
}

function updateSystemStatus() {
    // Simular atualizações de status
    const cpuValues = ['23%', '25%', '28%', '22%', '26%'];
    const memoryValues = ['1.2 GB', '1.3 GB', '1.1 GB', '1.4 GB', '1.2 GB'];
    
    const randomIndex = Math.floor(Math.random() * cpuValues.length);
    
    // Atualizar valores se a tela estiver ativa
    if (currentView === 'status') {
        const cpuElement = document.querySelector('.status-card.performance .status-item:nth-child(1) .value');
        const memoryElement = document.querySelector('.status-card.performance .status-item:nth-child(2) .value');
        
        if (cpuElement) cpuElement.textContent = cpuValues[randomIndex];
        if (memoryElement) memoryElement.textContent = memoryValues[randomIndex];
    }
}

// Configurações Events
function setupConfiguracoesEvents() {
    // Configurar tabs de configurações
    const navTabs = document.querySelectorAll('.nav-tab');
    const settingsTabs = document.querySelectorAll('.settings-tab');
    
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            
            // Remover classe active de todas as tabs
            navTabs.forEach(t => t.classList.remove('active'));
            settingsTabs.forEach(t => t.classList.remove('active'));
            
            // Adicionar classe active na tab selecionada
            tab.classList.add('active');
            const targetTabElement = document.getElementById(`${targetTab}-tab`);
            if (targetTabElement) {
                targetTabElement.classList.add('active');
            }
        });
    });
    
    // Configurar controles de configurações
    setupSettingsControls();
}

function setupSettingsControls() {
    // Volume setting
    const defaultVolumeSetting = document.getElementById('defaultVolumeSetting');
    const volumeSettingValue = document.getElementById('volumeSettingValue');
    
    if (defaultVolumeSetting && volumeSettingValue) {
        defaultVolumeSetting.addEventListener('input', (e) => {
            volumeSettingValue.textContent = `${e.target.value}%`;
        });
    }
    
    // Reset EQ
    const resetEQ = document.getElementById('resetEQ');
    if (resetEQ) {
        resetEQ.addEventListener('click', () => {
            const eqSliders = document.querySelectorAll('.eq-slider');
            eqSliders.forEach(slider => {
                slider.value = 0;
            });
            showNotification('Equalizador resetado!');
        });
    }
    
    // Save Settings
    const saveSettings = document.getElementById('saveSettings');
    if (saveSettings) {
        saveSettings.addEventListener('click', () => {
            showNotification('Configurações salvas com sucesso!');
        });
    }
    
    // Reset Settings
    const resetSettings = document.getElementById('resetSettings');
    if (resetSettings) {
        resetSettings.addEventListener('click', () => {
            if (confirm('Tem certeza que deseja resetar todas as configurações?')) {
                showNotification('Configurações resetadas!');
            }
        });
    }
    
    // Clear Cache
    const clearCache = document.getElementById('clearCache');
    if (clearCache) {
        clearCache.addEventListener('click', () => {
            showNotification('Cache limpo com sucesso!');
        });
    }
    
    // Check Updates
    const checkUpdates = document.getElementById('checkUpdates');
    if (checkUpdates) {
        checkUpdates.addEventListener('click', () => {
            showNotification('Verificando atualizações...');
            setTimeout(() => {
                showNotification('Sistema está atualizado!');
            }, 2000);
        });
    }
    
    // Restart System
    const restartSystem = document.getElementById('restartSystem');
    if (restartSystem) {
        restartSystem.addEventListener('click', () => {
            if (confirm('Tem certeza que deseja reiniciar o sistema?')) {
                showNotification('Sistema será reiniciado em 5 segundos...');
                setTimeout(() => {
                    showNotification('Sistema reiniciado!');
                }, 5000);
            }
        });
    }
}

// Exportar para uso global se necessário
window.MediaPlayer = {
    addPlayback: savePlayback,
    removePlayback: removePlaybackItem,
    togglePlay: togglePlay,
    nextTrack: nextTrack,
    previousTrack: previousTrack,
    // Novas funcionalidades
    startBot: () => showNotification('Bot iniciado!'),
    stopBot: () => showNotification('Bot parado!'),
    createRoutine: () => showNotification('Rotina criada!'),
    saveSettings: () => showNotification('Configurações salvas!')
};
