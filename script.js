document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Função para aplicar o tema
    const applyTheme = (theme) => {
        if (theme === 'light') {
            body.classList.add('light-mode');
            themeToggleBtn.querySelector('span').textContent = '☀';
            themeToggleBtn.setAttribute('aria-label', 'Alternar para modo escuro');
        } else {
            body.classList.remove('light-mode');
            themeToggleBtn.querySelector('span').textContent = '☾';
            themeToggleBtn.setAttribute('aria-label', 'Alternar para modo claro');
        }
    };

    // 1. Carregar tema salvo no localStorage ou detectar preferência do sistema
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        applyTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        applyTheme('light'); // Aplica light mode se o sistema preferir
    } else {
        applyTheme('dark'); // Padrão para dark mode
    }

    // 2. Alternar tema ao clicar no botão
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = body.classList.contains('light-mode') ? 'light' : 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme); // Salva a preferência
    });

    // PROCESSO DE LINKAGEM: Captura qual perfil foi clicado
    const profileLinks = document.querySelectorAll('.profile-btn');
    profileLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Extrai o nome (figcaption) e o caminho da imagem (img.src)
            const nome = link.querySelector('figcaption').textContent;
            const img = link.querySelector('img').src;
            // Armazena no navegador para ser lido pela página do catálogo
            localStorage.setItem('perfilAtivoNome', nome);
            localStorage.setItem('perfilAtivoImagem', img);
        });
    });
});