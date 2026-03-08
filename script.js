// let input = document.createElement("input");
// let btn = document.createElement("button");
// btn.innerText = "Add item";
// let ul = document.createElement("ul");
// let main = document.getElementById("main");
// let removeall = document.createElement("button");
// let p  = document.createElement("p")
// removeall.innerText = "clear";
// btn.addEventListener("click", () => {
//   let value = input.value;
//   if (value == "") {
//     alert("Item cannot be empty");
//   } else {
//     let li = document.createElement("li");
//     let remove = document.createElement("button");
//     remove.innerText = "remove";
//     li.innerText = value;
//     remove.addEventListener("click", () => {
//       li.remove();
//       remove.remove();
//     });
//     ul.appendChild(li);
//     ul.appendChild(remove);
//   }
  
// });
// removeall.addEventListener("click", ()=>{
//     ul.remove()
// })
// main.appendChild(removeall);
// console.log(main);

// main.appendChild(input);
// main.appendChild(btn);
// main.appendChild(ul);
// main.appendChild(p)

let input = document.createElement("input");
let btn = document.createElement("button");
let ul = document.createElement("ul");
let clearBtn = document.createElement("button");
let p = document.createElement("p");
btn.innerText = "Add Item";
clearBtn.innerText = "Clear All";
let main = document.getElementById("main");

// Task_1
btn.addEventListener("click", () => {

  let value = input.value.trim();

  if (value === "") {
    alert("Item cannot be empty");
    return;
  }

  let li = document.createElement("li");
  let delBtn = document.createElement("button");

  li.innerText = value + " ";
  delBtn.innerText = "Delete";

  li.appendChild(delBtn);
  ul.appendChild(li);

  input.value = "";

  updateCounter();

});


// Task_3
ul.addEventListener("click", (e) => {

  if (e.target.tagName === "BUTTON") {
    e.target.parentElement.remove();
    updateCounter();
  }

});


// Task_4
ul.addEventListener("dblclick", (e) => {

  if (e.target.tagName === "LI") {
    e.target.classList.toggle("completed");
  }

});


// Task_5
clearBtn.addEventListener("click", () => {

  ul.innerHTML = "";
  updateCounter();

});

// Task_6
function updateCounter() {
  p.innerText = "Total Items: " + ul.children.length;
}

main.appendChild(input);
main.appendChild(btn);
main.appendChild(ul);
main.appendChild(clearBtn);
main.appendChild(p);
updateCounter();