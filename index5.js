let btn = document.getElementsByTagName("button")[0];
let imgsre = document.querySelector(".imgdice");
let box = document.querySelectorAll(".box");
let boxmain = document.querySelectorAll(".box-main");
let resetbtn = document.querySelector(".reset");

resetbtn.style.display = "none";

let total = 0;
let totalarr = [];

let imgArray = [
  "dice_1 (1).png",
  "dice_2 (1).png",
  "dice_3 (1).png",
  "dice_4 (1).png",
  "dice_5 (1).png",
  "dice_6 (1).png",
];

btn.addEventListener("click", () => {
  let index = Math.floor(Math.random() * imgArray.length);
  imgsre.src = imgArray[index];

  let dicenumber = index + 1;

  total += dicenumber;
  resetbtn.style.display = "block";

  totalarr.push(total);

  console.log(totalarr);

  if (total >= 100) {
    alert("congratulations you win the game");
  }

  box.forEach((b, index) => {
    if (index === total - 1) {
      b.style.backgroundColor = "green";
    }
  });
});

resetbtn.addEventListener("click", () => {
  if (totalarr.length > 0) {
    let lastDot = totalarr.pop();
    const lastValue = totalarr.length - 1;
    total = totalarr[lastValue];
    box[lastDot - 1].style.backgroundColor = "rgb(0, 0, 0)";
  } else if ((totalarr.length === 0)) {
    resetbtn.style.display = "none";
  }
});
