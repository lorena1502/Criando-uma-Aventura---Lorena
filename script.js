// Seleciona todos os botões que têm a classe 'btn-proximo'.
const botoesProximo = document.querySelectorAll('.btn-proximo');

// Para cada botão encontrado, adiciona um "ouvinte de evento" de clique.
botoesProximo.forEach(botao => {
    botao.addEventListener('click', function() {
        // Encontra o elemento que atualmente tem a classe 'passo' e 'ativo'.
        // Como 'querySelectorAll' retorna uma lista, e sabemos que só um passo deve estar ativo,
        // acessamos o primeiro elemento da lista com '[0]'.
        const passoAtual = document.querySelectorAll('.passo.ativo')[0];

        // Obtém o valor do atributo 'data-proximo' do botão clicado.
        // Isso nos diz qual é o ID do próximo passo.
        const proximoPassoId = 'passo-' + this.getAttribute('data-proximo');

        // Remove a classe 'ativo' do passo atual, fazendo com que ele desapareça.
        passoAtual.classList.remove('ativo');

        // Adiciona a classe 'ativo' ao próximo passo, fazendo com que ele apareça.
        document.getElementById(proximoPassoId).classList.add('ativo');
    });
});