const userAge = document.getElementById("userAge");
const submit = document.getElementById("submitButton");
const result = document.getElementById("resultText");
let age;

submit.onclick = function() {
    age = Number(userAge.value);
    if (age == 12) {
        result.textContent = "Eww a tweenager";
    } else if (age <= 11) {
        result.textContent = "You are actully a child";
    } else if (age < 20) {
        result.textContent = "You're a teenager. Scary...";
    } else if (age <= 29) {
        result.textContent = "You're cool";
    } else if (age > 30) {
        result.textContent = "You are literally dust";
    } else {
        result.textContent = "UMMM that didn't work, try again loser";
    }
}