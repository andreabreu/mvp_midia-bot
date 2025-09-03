# Media Player Bot - MVP Electron.js

Um MVP (Minimum Viable Product) de uma aplicação desktop para controle de media player com funcionalidades de bot, desenvolvido em Electron.js.

## 🎯 Funcionalidades

### ✅ Implementadas
- **Interface Desktop Nativa**: Aplicação Electron.js com interface moderna e responsiva
- **Navegação por Sidebar**: Menu lateral com diferentes seções da aplicação
- **Controle de Playback**: Botões de play/pause, anterior, próximo e barra de progresso
- **Lista de Reprodução**: Gerenciamento de itens de mídia com usuários
- **Modal de Adição**: Interface para adicionar novos itens de playback
- **Dados de Exemplo**: Lista pré-carregada com 5 itens de exemplo
- **Atalhos de Teclado**: Controles via teclado (espaço, setas, ESC)
- **Notificações**: Sistema de notificações visuais
- **Validação de URLs**: Verificação de URLs válidas do YouTube

### 🔄 Funcionalidades Simuladas
- **Progresso de Tempo**: Simulação de progresso de reprodução
- **Controles de Mídia**: Botões funcionais para navegação entre tracks
- **Seleção de Itens**: Checkbox para selecionar itens da lista

### 🚧 Funcionalidades Futuras
- **Reprodução Real**: Integração com player de mídia real
- **YouTube API**: Busca e informações reais de vídeos
- **Automação**: Integração com sistemas de automação
- **WhatsApp**: Conexão com API do WhatsApp
- **Banco de Dados**: Persistência de dados
- **Configurações**: Sistema de configurações avançadas

## 🛠️ Tecnologias Utilizadas

- **Electron.js**: Framework para aplicações desktop
- **HTML5/CSS3**: Interface moderna e responsiva
- **JavaScript ES6+**: Lógica da aplicação
- **Font Awesome**: Ícones da interface
- **ytdl-core**: Biblioteca para informações do YouTube

## 📦 Instalação

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Passos de Instalação

1. **Clone ou baixe o projeto**
```bash
git clone <url-do-repositorio>
cd media-player-electron
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute a aplicação**
```bash
npm start
```

### Scripts Disponíveis

```bash
# Executar em modo desenvolvimento (com DevTools)
npm run dev

# Executar em modo produção
npm start

# Construir para distribuição
npm run build

# Empacotar aplicação
npm run pack

# Criar instalador
npm run dist
```

## 🎮 Como Usar

### Navegação
- **Sidebar**: Clique nos itens do menu lateral para navegar entre as seções
- **Views**: Cada seção tem sua própria interface e funcionalidades

### Controle de Playback
- **Play/Pause**: Botão central para controlar reprodução
- **Anterior/Próximo**: Navegar entre tracks da lista
- **Barra de Progresso**: Visualizar progresso atual da reprodução
- **Tempo**: Exibição do tempo atual e total

### Gerenciamento da Lista
- **Adicionar Item**: Clique no botão "Adicionar" para abrir o modal
- **Preencher Formulário**: Título, URL do YouTube e usuário
- **Validação**: Sistema verifica se todos os campos estão preenchidos
- **Remover Item**: Clique no X vermelho para remover itens

### Atalhos de Teclado
- **Espaço**: Play/Pause
- **Seta Esquerda**: Track anterior
- **Seta Direita**: Próximo track
- **ESC**: Fechar modal

## 🏗️ Estrutura do Projeto

```
media-player-electron/
├── main.js              # Processo principal do Electron
├── index.html           # Interface HTML principal
├── styles.css           # Estilos CSS da aplicação
├── renderer.js          # Lógica do processo de renderização
├── package.json         # Configurações e dependências
└── README.md            # Este arquivo
```

## 🔧 Configuração

### Personalização de Estilos
- Edite `styles.css` para modificar cores, fontes e layout
- As variáveis CSS estão organizadas por seções
- Suporte a temas claro/escuro pode ser implementado

### Adicionar Novas Funcionalidades
- **Novas Views**: Adicione HTML em `index.html` e lógica em `renderer.js`
- **Novos Controles**: Implemente handlers no `main.js` para IPC
- **Integrações**: Use as APIs do Electron para funcionalidades nativas

## 🚀 Desenvolvimento

### Modo Desenvolvimento
```bash
npm run dev
```
- Abre DevTools automaticamente
- Recarregamento automático em mudanças
- Logs de debug no console

### Debugging
- Use `console.log()` no `renderer.js`
- DevTools para inspeção de elementos
- Logs do processo principal no terminal

## 📱 Compatibilidade

### Sistemas Operacionais
- ✅ macOS (10.14+)
- ✅ Windows (10+)
- ✅ Linux (Ubuntu 18.04+)

### Requisitos Mínimos
- **RAM**: 512MB
- **Armazenamento**: 100MB
- **Resolução**: 800x600

## 🔒 Segurança

- **Node Integration**: Habilitado para funcionalidades nativas
- **Context Isolation**: Desabilitado para compatibilidade
- **Remote Module**: Habilitado para controles de janela

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Para suporte ou dúvidas:
- Abra uma issue no repositório
- Entre em contato com a equipe de desenvolvimento

## 🔮 Roadmap

### Versão 1.1
- [ ] Reprodução real de áudio/vídeo
- [ ] Integração com YouTube API
- [ ] Sistema de playlists

### Versão 1.2
- [ ] Automação de mesa de som
- [ ] Integração com WhatsApp
- [ ] Sistema de rotinas inteligentes

### Versão 2.0
- [ ] Banco de dados local
- [ ] Sistema de usuários
- [ ] Configurações avançadas
- [ ] Temas personalizáveis

---

**Desenvolvido com ❤️ usando Electron.js**
