const container = document.querySelector(".container")
const value = document.querySelector("#value");
const input = document.querySelector("#gridSize");
const clean = document.querySelector("#clean");
const color = document.querySelector("#color");
let mouseDown = false;
document.addEventListener("mousedown", () => mouseDown = true);
document.addEventListener("mouseup", () => mouseDown = false);
container.innerHTML = "";
value.textContent = input.value;
input.addEventListener("input", (event) => {
  value.textContent = event.target.value;
  rebuildGrid();
});
function rebuildGrid() {
  container.innerHTML = "";
  creategrid();
}
input.addEventListener("input", (event) => {
  value.textContent = event.target.value;/*讓input顯示阿！*/
})
function creategrid() {
  let nvalue = Number(value.textContent)
  num = nvalue
  for (let i = 0; i < num; i++) {
    let box = document.createElement("div");
    box.classList.add("box");
    box.style.width = (nvalue)
    box.style.height = (nvalue)
    console.log(nvalue)
    container.appendChild(box)
    box.addEventListener("mouseover", () => {
      if (mouseDown) {
        box.style.backgroundColor = "skyblue";
      }
    });
    box.addEventListener("click", () => {
      box.style.backgroundColor = "skyblue";
    }
    )

  }
}
creategrid()

clean.addEventListener("click", function () {
  const all = document.querySelectorAll(".box");
  all.forEach(function (box) {
    box.style.backgroundColor = "";
  });
});
color.value = "#87ceeb";
let vcolor = color.value;
console.log(vcolor); 