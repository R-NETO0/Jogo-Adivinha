let listaDeNumerosSorteados = []

let numeroLimite = 100

let numeroSecreto = gerarNumeroAleratorio()

let tentativas = 1

document.getElementById('botaoChutar').addEventListener('click', verificarChute);

document.getElementById('reiniciar').addEventListener('click', reiniciarJogo);

function exibirTextoNaTela(tag, texto) {

    let campo = document.querySelector(tag)

    campo.innerHTML = texto

    if ('speechSynthesis' in window) {

    let campo = document.querySelector(tag)
    campo.innerHTML = texto

    let uttrance = new SpeechSynthesisUtterance(texto)

    uttrance.lang = 'pt-BR'
    uttrance.rate = 1.2


    speechSynthesis.speak(uttrance)
    } else {
        console.log("Web Speech API não suportada neste navegador")
    }
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto')

    exibirTextoNaTela('p', 'Escolha um número entre 1 e 100')
}

exibirMensagemInicial()


function verificarChute() {
    let chute = Number(document.getElementById('chute').value);

    if (!chute) return;

    if (chute === numeroSecreto) {

        exibirTextoNaTela('h1', 'Parabéns grande feiticeiro você acertou!', "Brazilian Portuguese Female");

        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagem = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`

        exibirTextoNaTela('p', mensagem);

        document.getElementById('reiniciar').removeAttribute('disabled');

    } else {

        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', ' O número secreto é menor.');
        } else {
            exibirTextoNaTela('p', ' O número secreto é maior.');
        }

        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleratorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1)

    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = []
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {

        return gerarNumeroAleratorio()

    } else {

        listaDeNumerosSorteados.push(numeroEscolhido)
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido

    }
}

function limparCampo() {

    chute = document.querySelector('input')

    chute.value = ''
}

function reiniciarJogo() {

    numeroSecreto = gerarNumeroAleratorio()
    limparCampo()
    tentativas = 1
    exibirMensagemInicial()
    document.getElementById('reiniciar').setAttribute('disabled', true)

}