const parent = document.querySelector(".parent");
let buttons = document.querySelectorAll(".buttons");
function change(button){
    button.addEventListener("click", function () {
    button.style.backgroundColor = button.value;
    document.body.style.backgroundColor = button.value;
  });
}
buttons.forEach((button) => {
  change(button)
});
let addcolor = document.querySelector(".addcolor");
addcolor.addEventListener("click", function () {
  let element = document.createElement("button");
  let color = document.querySelector("input").value;
  element.innerHTML = color;
  element.classList.add("buttons");
  element.setAttribute("value", color);

//   element.addEventListener("click", function () {
//     document.body.style.backgroundColor = element.value;
//   });
    change(element);
  parent.appendChild(element);
});
