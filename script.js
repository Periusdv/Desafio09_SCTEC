let botao = document.getElementById("botaoAdicionar");

botao.addEventListener("click", adicionarTarefa);

function adicionarTarefa() {
    let input = document.getElementById("inputDigitar");
    let valor = input.value;

    if (valor.trim() === "") {
        alert("Digite uma Tarefa!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = valor;

    let lista = document.getElementById("lista");
    lista.appendChild(li);

    input.value = "";
}