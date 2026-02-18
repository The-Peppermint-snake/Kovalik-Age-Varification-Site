// age condtion 1 >
// age condtion 2 <
// age condtion 3 >=
// age condtion 4 <=
// age condtion 5 ==

const userAge = document.getElementById("userAge");
const submit = document.getElementById("submitButton");
const result = document.getElementById("resultText");
let age;

submit.onclick = function() {
    age = Number(userAge.value);
    if (userage > x) {
        result.textContent = "condition 1";
    } else if (userage < y) {
        result.textContent = "condition 2";
    } else if (userAge >= z) {
        result.textContent = "condition 3";
    } else if (userAge <= a) {
        result.textContent = "condition 4";
    } else if (userAge == b) {
        result.textContent = "condition 5";
    } else {
        result.textContent = "UMMM that didn't work, try again";
    }
}