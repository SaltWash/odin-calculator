function add(a, b) {
    let result = a + b;
    return result;
}

function subtract(a, b) {
    let result = a - b;
    return result;
}

function multiply(a, b) {
    let result = a * b;
    return result;
}

function divide(a, b) {
    let result = a / b;
    return result;
}

function operate(operator, a, b) {
    switch (operator) {
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            return divide(a, b);
    }
}

const equalButton = document.querySelector('.equal');
const deleteButton = document.querySelector('.delete');
const decimalButton = document.querySelector('.decimal');
const clearButton = document.querySelector('.clear');
const operatorButtons = document.querySelectorAll('.operator');
const numberButtons = document.querySelectorAll('.number');
const screen = document.querySelector('.screen');

let firstNum = '';
let secondNum = '';
let operator = '';
let shouldResetScreen = false;

numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (operator === '') {
            if (shouldResetScreen === true) {
                firstNum = '';
                shouldResetScreen = false;
            }
            firstNum += button.dataset.number;
            screen.textContent = firstNum;
        } else {
            secondNum += button.dataset.number;
            screen.textContent = secondNum;
        }
    })
})

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (firstNum === '') return;
        if (secondNum !== '') {
            let result = operate(operator, Number(firstNum), Number(secondNum));
            firstNum = String(result);
            secondNum = '';
            screen.textContent = result;
        }
        operator = button.dataset.op;
    })
})

equalButton.addEventListener("click", () => {
    if (firstNum === '' || operator === '' || secondNum === '') return;
    let result = operate(operator, Number(firstNum), Number(secondNum));
    screen.textContent = result;
    firstNum = String(result);
    operator = '';
    secondNum = '';
    shouldResetScreen = true;
})

clearButton.addEventListener("click", () => {
    screen.textContent = '';
    firstNum = '';
    secondNum = '';
    operator = '';
    shouldResetScreen = false;
})