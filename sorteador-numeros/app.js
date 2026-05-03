function sortear(){
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let numeroMinimo = parseInt(document.getElementById("de").value);
    let numeroMaximo = parseInt(document.getElementById("ate").value);

    let numerosSorteados = [];

    if(isNaN(quantidade) || isNaN(numeroMinimo) || isNaN(numeroMaximo) || quantidade <= 0 || numeroMinimo > numeroMaximo || quantidade > (numeroMaximo - numeroMinimo + 1) || quantidade == "" || numeroMinimo == "" || numeroMaximo == ""){
        alert("Por favor, preencha todos os campos com números válidos.");
        return;
    }

    while(numerosSorteados.length < quantidade){
        let numero = numeroAleatorio(numeroMinimo, numeroMaximo);

        if(!numerosSorteados.includes(numero)){
            numerosSorteados.push(numero);
        }
        }
    let resultado = `<label class="texto__paragrafo">Números sorteados:  ${numerosSorteados.join(', ')}</label>`;
    document.getElementById("resultado").innerHTML = resultado;

    ativarBotao();
}

function reiniciar(){
    document.getElementById("quantidade").value = "";
    document.getElementById("de").value = "";
    document.getElementById("ate").value = "";
    document.getElementById("resultado").innerHTML = `<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>`;

    ativarBotao();
}

function ativarBotao(){

     let botaoSortear = document.getElementById("btn-sortear");
     let botaoReiniciar = document.getElementById("btn-reiniciar");

     if(botaoSortear.classList.contains("container__botao")){
        botaoSortear.classList.remove("container__botao");
        botaoSortear.classList.add("container__botao-desabilitado");
        botaoSortear.disabled = true;
        if(botaoReiniciar.classList.contains("container__botao-desabilitado")){
            botaoReiniciar.classList.remove("container__botao-desabilitado");
            botaoReiniciar.classList.add("container__botao");
            botaoReiniciar.disabled = false;
        }
     }else if(botaoReiniciar.classList.contains("container__botao")){
        botaoReiniciar.classList.remove("container__botao");
        botaoReiniciar.classList.add("container__botao-desabilitado");
        botaoReiniciar.disabled = true;
        if(botaoSortear.classList.contains("container__botao-desabilitado")){
            botaoSortear.classList.remove("container__botao-desabilitado");
            botaoSortear.classList.add("container__botao");
            botaoSortear.disabled = false;
        }
    }
}

function numeroAleatorio(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}