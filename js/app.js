function alterarStatus(id) {
    let gameClicado = document.getElementById(`game-${id}`);
    let imagem = gameClicado.querySelector('.dashboard__item__img');
    let botao = gameClicado.querySelector('.dashboard__item__button');
   
    if (imagem.classList.contains('dashboard__item__img--rented')) {
        
        if (confirm("Tem certeza que deseja devolver?")) {
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.textContent = 'Alugar';
        }

    } else {
        imagem.classList.add('dashboard__item__img--rented');
        botao.textContent = 'Devolver';
        botao.classList.add('dashboard__item__button--return');
    }
}

// função extra do desafio
function contarJogosAlugados() {
    let jogos = document.querySelectorAll('.dashboard__item__img');
    let contador = 0;

    for (let i = 0; i < jogos.length; i++) {
        if (jogos[i].classList.contains('dashboard__item__img--rented')) {
            contador++;
        }
    }

    console.log(`Total de jogos alugados: ${contador}`);
}
