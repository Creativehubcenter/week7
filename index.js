function square(num) {
  return num * num;
}

function greeting(name) {
  let localMessage = `Hello, ${name}! Welcome 🎉`; // local scope
  return localMessage;
}

function showSquare(num) {
  document.getElementById ("function-output").textContent =
    `The square of ${num} is ${square(num)}.`;
}

function showGreeting(name) {
  document.getElementById("function-output").textContent =
    greeting(name);
}

const jsBox = document.getElementById("js-box");
const animateBtn = document.getElementById("animate-box-btn");

animateBtn.addEventListener("click", () => {
  jsBox.classList.toggle("animate");
});
