// Script para alternar tema claro/escuro e baixar PDF

(() => {
  const toggleBtn = document.getElementById('toggle-theme');
  const body = document.body;

  // Inicializa tema baseado no localStorage ou preferencia do sistema
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    body.classList.add('dark');
    toggleBtn.textContent = '☀️';
    toggleBtn.setAttribute('aria-pressed', 'true');
  } else {
    toggleBtn.textContent = '🌙';
    toggleBtn.setAttribute('aria-pressed', 'false');
  }

  toggleBtn.addEventListener('click', () => {
    const isDark = body.classList.toggle('dark');
    toggleBtn.textContent = isDark ? '☀️' : '🌙';
    toggleBtn.setAttribute('aria-pressed', isDark.toString());
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // Baixar PDF - usa print-friendly CSS
  const btnDownload = document.getElementById('btn-download');
  btnDownload.addEventListener('click', () => {
    // Gera impressão do site para PDF
    window.print();
  });
})();
