let lista = []

document.getElementById("btn-Adicionar").addEventListener("click", adicionarItem);
document.getElementById("btn-Remover").addEventListener("click", removerItem);
document.getElementById("btn-BuscarNome").addEventListener("click", buscarNome);
document.getElementById("btn-BuscarPosicao").addEventListener("click", buscarPosicao);

function atualizarLista(){

    let ul = document.getElementById("lista")
    ul.innerHTML = ""

    for(let i = 0; i < lista.length; i++){ 
    let li = document.createElement("li")
     li.textContent = i + " - " + lista[i]
        ul.appendChild(li)
    }
}

function adicionarItem(){

    let item = document.getElementById("item").value
    lista.push(item)

    atualizarLista()
}

function removerItem(){

    let item = document.getElementById("item").value
    let posicao = lista.indexOf(item)

    if(posicao != -1){
        lista.splice(posicao,1)
    }

    atualizarLista()
}

function buscarNome(){

    let item = document.getElementById("item").value
    let posicao = lista.indexOf(item)

    let resultado = document.getElementById("resultado")

    if(posicao != -1){
        resultado.innerText = "Item encontrado na posição: " + posicao
    }else{
        resultado.innerText = "Item não encontrado"
    }
}

function buscarPosicao(){

    let pos = document.getElementById("item").value
    let resultado = document.getElementById("resultado")

    if(lista[pos]){
        resultado.innerText = "Item na posição " + pos + ": " + lista[pos]
    }else{
        resultado.innerText = "Posição inválida"
    }
}