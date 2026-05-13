function adicionar(){
    var nomeAmigo = document.getElementById("nome-amigo");
    var listaAmigos = document.getElementById("lista-amigos");
    if(nomeAmigo.value.trim() !== ""){
        var li = document.createElement("li");
        li.textContent = nomeAmigo.value;
        listaAmigos.appendChild(li);
        nomeAmigo.value = "";
    } else {
        alert("Por favor, insira um nome válido.");
    }
}

function sortear(){
    var listaAmigos = document.getElementById("lista-amigos");
    var amigos = listaAmigos.getElementsByTagName("li");

    if(amigos.length < 2){
        alert("Adicione pelo menos dois amigos para sortear.");
        return;
    }else {
        var nomes = [];
        for(var i = 0; i < amigos.length; i++){
            nomes.push(amigos[i].textContent);
        }
        var sorteio = [];
        while(nomes.length > 0){
            var index = Math.floor(Math.random() * nomes.length);
            sorteio.push(nomes[index]);
            nomes.splice(index, 1);
        }
        var resultado = "Resultado do sorteio:\n";
        for(var j = 0; j < sorteio.length; j++){
            resultado += sorteio[j] + " -> " + sorteio[(j + 1) % sorteio.length] + "\n";
        } 
        document.getElementById("lista-sorteio").textContent = resultado;
}}