
let display = document.getElementById("current-operand");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let newNumber = false;

display.value = "0";


// Display numbers
function showNumber(number) {

    if (newNumber) {
        display.value = "";
        newNumber = false;
    }

    if (number === "." && display.value.includes(".")) {
        return;
    }

    if (number === "." && display.value === "") {
        display.value = "0";
    }

    if (display.value === "0" && number !== ".") {
        display.value = number;
    } else {
        display.value += number;
    }

}


// Clear calculator
function clearCalculator() {

    display.value = "0";

    firstNumber = "";
    secondNumber = "";
    operator = "";
    newNumber = false;

}


// Choose operator
function chooseOperator(selectedOperator) {

    firstNumber = display.value;

    operator = selectedOperator;

    display.value = "";

    newNumber = false;

}


// Calculate
function calculate() {

    if (firstNumber === "" || display.value === "" || operator === "") {
        return;
    }

    secondNumber = display.value;

    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);

    let result;

    if (operator === "+") {
        result = num1 + num2;
    }

    else if (operator === "-") {
        result = num1 - num2;
    }

    else if (operator === "×") {
        result = num1 * num2;
    }

    else if (operator === "÷") {

        if (num2 === 0) {
            display.value = "Cannot divide by zero";

            firstNumber = "";
            secondNumber = "";
            operator = "";

            newNumber = true;
            return;
        }

        result = num1 / num2;
    }

    display.value = result;

    firstNumber = "";
    secondNumber = "";
    operator = "";

    newNumber = true;

}


// Delete last number
function deleteNumber() {

    if (newNumber) {
        return;
    }

    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }

}
