const container = document.querySelector(".container")
const value = document.querySelector("#value");
const input = document.querySelector("#gridSize");
const box = document.createElement("div");
let nvalue = Number(value.textContent);/*轉成數字阿！*/
value.textContent = input.value;
input.addEventListener("input", (event) => {
  value.textContent = event.target.value;/*讓input顯示阿！*/ 
});