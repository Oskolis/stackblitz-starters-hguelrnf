const btnNode = document.querySelector('#theme-toggle');
const body = document.body;

// Проверяем сохраненную тему в localStorage при загрузке страницы
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-theme');
}

btnNode.addEventListener('click', () => {
  if (body.classList.contains('dark-theme')) {
    // Переключение на светлую тему
    body.classList.remove('dark-theme');
    localStorage.setItem('theme', 'light');
    btnNode.textContent = 'Переключить на темную тему';
  } else {
    // Переключение на темную тему
    body.classList.add('dark-theme');
    localStorage.setItem('theme', 'dark');    
    btnNode.textContent = 'Переключить на светлую тему';
  }
});
