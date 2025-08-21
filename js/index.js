// index.ts
console.log("Working on todo app!", 1 + 1);
var inputElemet = document.querySelector("#todoInput");
var addBtn = document.querySelector("#submitBtn");
var todoContainer = document.querySelector("#todoContainer");
var existingData = window.localStorage.getItem("todoData");
var isInnputElemnt = !!inputElemet;
var isAddBtn = !!addBtn;
var isTodoContainer = !!todoContainer;
var isExistingData = !!existingData;
var count = 1;
var myInput = "";
var getUpdatedCurrentTodoData = () => {
  const updatedCurrentData = window.localStorage.getItem("todoData");
  const existingDataArr = updatedCurrentData ? JSON.parse(updatedCurrentData) : [];
  return existingDataArr;
};
var removeTodoFromList = (todoIndex) => {
  const existingDataArr = getUpdatedCurrentTodoData();
  const filteredData = existingDataArr.filter((todo, index) => {
    return index !== todoIndex;
  });
  window.localStorage.setItem("todoData", JSON.stringify(filteredData));
  window.location.reload();
};
var appendDataToContainer = (data) => {
  if (isTodoContainer) {
    const h4Node = document.createElement("h4");
    const btnNode = document.createElement("button");
    const wraperNode = document.createElement("div");
    h4Node.innerText = data;
    btnNode.innerText = "Remove";
    btnNode.id = `btnRemove-${count}`;
    btnNode.onclick = () => {
      const index = Number(btnNode.id.split("-")[1]) - 2;
      removeTodoFromList(index);
    };
    wraperNode.style.display = "flex";
    wraperNode.style.gap = "10px";
    wraperNode.style.alignItems = "center";
    wraperNode.appendChild(h4Node);
    wraperNode.appendChild(btnNode);
    todoContainer.appendChild(wraperNode);
  }
};
var createTodo = () => {
  if (isTodoContainer && inputElemet && existingData) {
    const todo = `${count++}) ${myInput}`;
    const existingDataArr = getUpdatedCurrentTodoData();
    existingDataArr.push(todo);
    window.localStorage.setItem("todoData", JSON.stringify(existingDataArr));
    appendDataToContainer(todo);
    inputElemet.value = "";
  }
};
if (!isExistingData) {
  window.localStorage.setItem("todoData", JSON.stringify([]));
} else {
  const existingDataArr = JSON.parse(existingData);
  existingDataArr.forEach((data) => {
    count++;
    appendDataToContainer(data);
  });
}
if (isInnputElemnt) {
  inputElemet.addEventListener("input", (event) => {
    if (event.target) {
      const target = event.target;
      myInput = target.value;
    }
  });
}
window.addEventListener("keydown", (event) => {
  if (event.code === "Enter") {
    createTodo();
  }
});
if (isAddBtn) {
  addBtn.addEventListener("click", () => {
    createTodo();
  });
}
