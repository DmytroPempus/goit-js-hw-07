function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}


const button = document.querySelector(".change-color");
const colorText = document.querySelector(".color");

function handleClick() {
    const color = getRandomHexColor();

    document.body.style.backgroundColor = color;
    colorText.textContent = color;
}

button.addEventListener("click", handleClick);