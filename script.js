const botao = document.querySelector('#botaoside');
const  sidebar= document.querySelector('.sidebar');

botao.addEventListener('click', () => {
    sidebar.classList.toggle('ativa');
});
