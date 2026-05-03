function alterarStatus(id) {
    let game = document.getElementById(`game-${id}`);
    let botao = game.querySelector('.dashboard__item__button');
    let imagem = game.querySelector('.dashboard__item__img');

    if (document.querySelectorAll('.dashboard__item__button--return').length >= 1 && !botao.classList.contains('dashboard__item__button--return')) {
        alert('Você só pode alugar um jogo por vez. Devolva o jogo atual para alugar outro.');
    } else if (botao.classList.contains('dashboard__item__button--return')) {

        let confirmacao = confirm('Tem certeza que deseja devolver este jogo?');
        if (!confirmacao) {
            return;
        }else {
            botao.classList.remove('dashboard__item__button--return');
            botao.innerText = 'Alugar';
            imagem.classList.remove('dashboard__item__img--rented');
            alert('Jogo devolvido com sucesso!');
        }
    } else {

        botao.classList.add('dashboard__item__button--return');
        botao.innerText = 'Devolver';
        imagem.classList.add('dashboard__item__img--rented');
    }
}

