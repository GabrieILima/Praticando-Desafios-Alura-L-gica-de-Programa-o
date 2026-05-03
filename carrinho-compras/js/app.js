let carrinhoCompra = [];
var valorTotal = document.getElementById("valor-total").textContent;
let totalCarrinho = 0;


function adicionar() {
    
    
    var produto = document.getElementById("produto").value;
    var nomeProduto = produto.split(" - ")[0];
    var precoProduto = produto.split("R$")[1];
    var quantidade = document.getElementById("quantidade").value;
    
    


    console.log(nomeProduto);
    console.log(precoProduto);
    

    carrinho(nomeProduto, precoProduto, quantidade);


    
       

}



function carrinho(produto, preco, qtde){
    if (qtde == ""){
        alert("Quantidade Obrigatória");
    }
    else{

        let totalCompra = preco * qtde;
        totalCarrinho += totalCompra
        document.getElementById("valor-total").textContent = `R$${totalCarrinho}`;

        carrinhoCompra.push(`${qtde}x ${produto} - R$ ${preco}`);
        console.log(carrinhoCompra);
        console.log(totalCarrinho);
        return carrinhoCompra
    }
}

function limpar(){
    carrinhoCompra = ["Vazio"];
    totalCarrinho = 0
    document.getElementById("valor-total").textContent = `R$${totalCarrinho}`;
    console.log(carrinhoCompra);
}
