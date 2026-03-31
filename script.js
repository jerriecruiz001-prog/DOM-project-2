window.onload = function () {
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  changeColorBtn.onclick = function () {
    colorBox.style.backgroundColor = getRandomColor();
  };
};

function getRandomColor() {
  return "#" + Math.floor(Math.random() * 16777215).toString(16);
}