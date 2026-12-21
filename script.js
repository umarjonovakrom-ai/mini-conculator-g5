
import plus from "./plus.js";
import minus from "./minus.js";
import multiply from "./multiply.js";
import divide from "./divide.js";
import square from "./square.js";

let num1 = Number(prompt("Birinchi sonni kiriting:"));
let num2 = Number(prompt("Ikkinchi sonni kiriting:"));

let buttons = new Map([
    ["btn", plus],
    ["btn2", minus],
    ["btn3", multiply],
    ["btn4", divide],
    ["btn5", square]
]);

buttons.forEach((value, key) => {
    document.getElementById(key).addEventListener("click", () => {
        alert("Natija: " + value(num1, num2));
    });
});
