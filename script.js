let count = 0;

const display = document.querySelector(".box");

const addBtn = document.getElementById("btn2");
addBtn.addEventListener("click", function () {
    count++;
    display.textContent = count;
});

const subBtn = document.getElementById("btn1");
subBtn.addEventListener("click", function () {
    if (count > 0) {
        count--;
        display.textContent = count;
    }
});

const resetBtn = document.getElementById("eff1");
resetBtn.addEventListener("click", function () {
    count = 0;
    display.textContent = count;
});

const switchBtn = document.getElementById("eff2");
switchBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});