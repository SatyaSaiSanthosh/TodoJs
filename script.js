const userInput = document.querySelector("#task");
const parent = document.querySelector(".container");
const add_btn = document.querySelector(".addbtn");
let Ui;
let id;

const addTask = () => {
  Ui = userInput.value.trim();
  const li = document.createElement("li");
  parent.append(li);
  li.className = "child";
  li.id = id;

  //child creation..............

  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  const text = document.createElement("p");
  text.innerText = userInput.value;
  text.contentEditable = true;
  userInput.value = "";
  const delbtn = document.createElement("button");
  const icon = document.createElement("i");
  delbtn.append(icon);
  icon.className = "fa-regular fa-trash-can";

  //class names
  checkBox.className = "checkBox";
  text.className = "ptext";
  delbtn.className = "delBtn";

  //delete action

  delbtn.addEventListener("click", () => {
    delTask(li.id);
  });
  function delTask(id) {
    document.getElementById(id).remove();
    const index = array.findIndex((task) => task.id === Number(id));
    if (index !== -1) {
      array.splice(index, 1);
    }
  }

  //line through

  li.addEventListener("change", () => {
    if (checkBox.checked) {
      text.style.textDecoration = "line-through";
      obj.complete = true;
    } else {
      text.style.textDecoration = "none";
    }
  });

  //child append..............
  li.append(checkBox);
  li.append(text);
  li.append(delbtn);
};

let obj;
const array = [];
add_btn.addEventListener("click", () => {
  Ui = userInput.value.trim();
  if (Ui === "") {
    alert("Enter Your Task...");
  } else {
    id = Date.now();
    obj = {
      task: Ui,
      id: id,
      complete: false,
    };
    array.push(obj);
    addTask();
  }
});
