const knob = document.querySelector(".knob");
const rope = document.querySelector(".rope");
const glass = document.querySelector(".glass");
const light = document.querySelector(".light");
const loginBox = document.querySelector(".login-box");
const body = document.body;

let isOn = false;

let startY = 0;
let currentY = 0;
let dragging = false;

function turnOn() {

    glass.style.background = "#fff7a5";

    glass.style.boxShadow =
        "0 0 20px #fff7a5," +
        "0 0 40px #ffe96b," +
        "0 0 80px #ffd84d," +
        "0 0 150px #ffd84d";

    light.style.opacity = "1";

    body.style.background = "#efefef";

    loginBox.style.opacity = "1";
    loginBox.style.transform = "translateY(0)";
}

function turnOff() {

    glass.style.background = "#444";

    glass.style.boxShadow = "none";

    light.style.opacity = "0";

    body.style.background = "#0f0f0f";

    loginBox.style.opacity = "0";
    loginBox.style.transform = "translateY(40px)";
}

knob.addEventListener("mousedown", (e) => {

    dragging = true;

    startY = e.clientY;

    rope.style.transition = "none";

});

document.addEventListener("mousemove", (e) => {

    if (!dragging) return;

    currentY = e.clientY - startY;

    if (currentY < 0) currentY = 0;

    if (currentY > 35) currentY = 35;

    rope.style.transform = `translateY(${currentY}px)`;

});

document.addEventListener("mouseup", () => {

    if (!dragging) return;

    dragging = false;

    rope.style.transition = ".25s";

    rope.style.transform = "translateY(0)";

    if (currentY > 20) {

        isOn = !isOn;

        if (isOn) {
            turnOn();
        } else {
            turnOff();
        }

    }

});