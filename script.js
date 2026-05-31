const inputTarefa = document.querySelector('#inputTarefa')
const botaoAdicionar = document.querySelector("#botaoAdicionar")
const contadorTarefas = document.querySelector("#contadorTarefas")
const botaoLimparConcluidas = document.querySelector("#botaoLimparConcluidas")
const listaDeTarefas = document.querySelector("#listaDeTarefas")

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || []

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas))
}

function atualizarContador() {
    const total = tarefas.length
    const concluidas = tarefas.filter((tarefa) => tarefa.concluida === true).length

    contadorTarefas.textContent = `${total} tarefas | ${concluidas} concluídas`
}

function renderizarTarefas() {
    listaDeTarefas.innerHTML = ""

    tarefas.forEach((tarefa) => {
        const itemDaLista = document.createElement("li")
        const checkbox = document.createElement("input")
        const texto = document.createElement("span")
        const botaoRemover = document.createElement("button")

        itemDaLista.classList.add("tarefa")

        if (tarefa.concluida === true) {
            itemDaLista.classList.add("concluida")
        }

        checkbox.type = "checkbox"
        checkbox.checked = tarefa.concluida

        texto.textContent = tarefa.texto
        botaoRemover.textContent = "Remover"

        checkbox.addEventListener("change", () => {
            tarefa.concluida = checkbox.checked
            salvarTarefas()
            renderizarTarefas()
        })

        botaoRemover.addEventListener("click", () => {
            tarefas = tarefas.filter((tarefaAtual) => tarefaAtual.id !== tarefa.id)
            salvarTarefas()
            renderizarTarefas()
        })

        itemDaLista.append(checkbox, texto, botaoRemover)
        listaDeTarefas.append(itemDaLista)

        atualizarContador()
    })
}

function adicionarTarefa() {
    const textoInput = inputTarefa.value.trim()

    if (textoInput === "") {
        alert("Digite uma tarefa antes de adicionar.")
        return
    }

    const novaTarefa = {
        id: Date.now(),
        texto: textoInput,
        concluida: false
    }

    tarefas.push(novaTarefa)

    salvarTarefas()
    renderizarTarefas()

    inputTarefa.value = ""
    inputTarefa.focus()
}

botaoAdicionar.addEventListener("click", adicionarTarefa)

inputTarefa.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
        adicionarTarefa()
    }
})

botaoLimparConcluidas.addEventListener("click", () => {
    const tarefasConcluidas = tarefas.filter((tarefa) => tarefa.concluida === true).length

    if (tarefas.length === 0) {
        alert("Não há nenhuma tarefa.")
        return
    }

    if (tarefasConcluidas === 0) {
        alert("Não há nenhuma tarefa concluída para limpar.")
        return
    }

    tarefas = tarefas.filter((tarefa) => tarefa.concluida === false)
    salvarTarefas()
    renderizarTarefas()
})

renderizarTarefas()
