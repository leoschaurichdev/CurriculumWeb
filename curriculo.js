document.addEventListener('DOMContentLoaded', () => {
    console.log('Página carregada com sucesso!');
    const main = document.querySelector('main');
    const welcome = document.createElement('p');
    welcome.textContent = 'Bem-vindo ao meu currículo online!';
    welcome.style.color = 'red';
    main.insertBefore(welcome, main.firstChild);
});