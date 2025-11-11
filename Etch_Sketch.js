const container = document.querySelector(".container")
const value = document.querySelector("#value");
const input = document.querySelector("#gridSize");
const clean = document.querySelector("#clean");
let nvalue = Number(value.textContent)
let mouseDown = false;

// 監聽整個文件的滑鼠狀態
document.addEventListener("mousedown", () => mouseDown = true);
document.addEventListener("mouseup", () => mouseDown = false);
container.innerHTML = "";
value.textContent = input.value;
input.addEventListener("input", (event) => {
  value.textContent = event.target.value;/*讓input顯示阿！*/
})
for (let i = 0; i < 100; i++) {
  let box = document.createElement("div");
  box.style.width = ("100px")
  box.style.height = ("100px")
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
