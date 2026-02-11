function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

const boxes = document.querySelectorAll(".color-box");
const generateBtn = document.getElementById("generate-btn");

generateBtn.addEventListener("click", () => {
  boxes.forEach(box => {
    const newColor = getRandomColor();
    box.style.backgroundColor = newColor;
    box.querySelector(".hex-code").textContent = newColor;
  });
});

boxes.forEach(box => {
  box.addEventListener("click", () => {
    const colorCode = box.querySelector(".hex-code").textContent;
    navigator.clipboard.writeText(colorCode);
    box.querySelector(".hex-code").textContent = "Copied!";
    setTimeout(() => {
      box.querySelector(".hex-code").textContent = colorCode;
    }, 1000);
  });
});
