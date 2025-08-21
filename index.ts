console.log("Working on todo app!", 1 + 1);

type InputEventTarget = EventTarget & {
    value: string
}

const inputElemet = document.querySelector<HTMLInputElement>('#todoInput')
const addBtn = document.querySelector<HTMLButtonElement>('#submitBtn')
const todoContainer = document.querySelector<HTMLDivElement>('#todoContainer')
const existingData = window.localStorage.getItem("todoData")

const isInnputElemnt = !!inputElemet;
const isAddBtn = !!addBtn;
const isTodoContainer = !!todoContainer;
const isExistingData = !!existingData;

let count = 1;
let myInput = ""

const getUpdatedCurrentTodoData = () => {
    const updatedCurrentData = window.localStorage.getItem("todoData")
    const existingDataArr: string[] = updatedCurrentData ? JSON.parse(updatedCurrentData) : [];

    return existingDataArr
}

const removeTodoFromList = (todoIndex: number) => {
    const existingDataArr: string[] = getUpdatedCurrentTodoData()
    const filteredData = existingDataArr.filter((todo, index) => {
        return index !== todoIndex
    })

    window.localStorage.setItem("todoData", JSON.stringify(filteredData))
    window.location.reload()
}

const appendDataToContainer = (data: string) => {
    if (isTodoContainer) {
        const h4Node = document.createElement("h4");
        const btnNode = document.createElement("button");
        const wraperNode = document.createElement("div");

        h4Node.innerText = data

        btnNode.innerText = "Remove"
        btnNode.id = `btnRemove-${count}`
        btnNode.onclick = (() => {
            const index = Number(btnNode.id.split("-")[1]) - 2
            removeTodoFromList(index)
        })

        wraperNode.style.display = "flex";
        wraperNode.style.gap = "10px";
        wraperNode.style.alignItems = "center";

        wraperNode.appendChild(h4Node)
        wraperNode.appendChild(btnNode)
        todoContainer.appendChild(wraperNode)
    }
}

const createTodo = () => {
    if (isTodoContainer && inputElemet && existingData) {
        const todo = `${count++}) ${myInput}`
        const existingDataArr: string[] = getUpdatedCurrentTodoData()
        existingDataArr.push(todo)
        window.localStorage.setItem("todoData", JSON.stringify(existingDataArr))
        appendDataToContainer(todo)
        inputElemet.value = ""
    }
}



if (!isExistingData) {
    window.localStorage.setItem("todoData", JSON.stringify([]))
} else {
    const existingDataArr: string[] = JSON.parse(existingData);
    existingDataArr.forEach((data) => {
        count++;
        appendDataToContainer(data)
    })
}

if (isInnputElemnt) {
    inputElemet.addEventListener('input', (event) => {
        if (event.target) {
            const target = event.target as InputEventTarget
            myInput = target.value
        }
    })
}



window.addEventListener('keydown', (event) => {
    if (event.code === "Enter") {
        createTodo()
    }

})

if (isAddBtn) {
    addBtn.addEventListener('click', () => {
        createTodo()
    })
}

