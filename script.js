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
    if (b === 0) {
        return "Nope";
    } else {
        let result = a / b;
        return result;
    }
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

function roundResult(num) {
    return Math.round(num * 1000) / 1000;
}

function deleteFunc() {
    if (operator === '') {
        firstNum = firstNum.slice(0, -1);
        screen.textContent = firstNum;
        shouldResetScreen = false;
    } else {
        secondNum = secondNum.slice(0, -1);
        screen.textContent = secondNum;
    }
}

deleteButton.addEventListener("click", deleteFunc)

document.addEventListener("keydown", (e) => {
    switch (e.key) {
        case "Delete":
            deleteFunc();
            break;
        case "Backspace":
            deleteFunc();
            break;
        case ".":
            decimalFunc();
            break;
        case "=":
            equalFunc();
            break;
        case "Escape":
            clearAll();
            break;
        case "Enter":
            e.preventDefault();
            equalFunc();
            break;
    }

    if (e.key >= '0' && e.key <= '9') numberFunc(e.key);
    if (e.key === '+') operatorFunc('+');
    if (e.key === '-') operatorFunc('-');
    if (e.key === '*') {

        operatorFunc('*');
    }
    if (e.key === '/') {
        e.preventDefault()
        operatorFunc('/');
    }
})

function decimalFunc() {
    if (operator === '') {
        if (firstNum.includes('.')) return;
        if (firstNum === '') {
            firstNum = '0.';
        } else {
            firstNum += '.';
        }
        screen.textContent = firstNum;
    } else {
        if (secondNum.includes('.')) return;
        if (secondNum === '') {
            secondNum = '0.';
        } else {
            secondNum += '.';
        }
        screen.textContent = secondNum;
    }
}

decimalButton.addEventListener("click", decimalFunc)

function numberFunc(digit) {
    if (operator === '') {
        if (shouldResetScreen === true) {
            firstNum = '';
            shouldResetScreen = false;
        }
        firstNum += digit;
        screen.textContent = firstNum;
    } else {
        secondNum += digit;
        screen.textContent = secondNum;
    }
}

numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        numberFunc(button.dataset.number);
    })
})

function operatorFunc(op) {
    if (firstNum === '') return;
    if (secondNum !== '') {
        let result = operate(operator, Number(firstNum), Number(secondNum));
        if (typeof result === 'string') {
            firstNum = '';
            secondNum = '';
            screen.textContent = result;
            operator = '';
            shouldResetScreen = false;
            return;
        } else {
            firstNum = String(roundResult(result));
            secondNum = '';
            screen.textContent = roundResult(result);
        }
    }
    operator = op;
}

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        operatorFunc(button.dataset.op);
    })
})

function equalFunc() {
    if (firstNum === '' || operator === '' || secondNum === '') return;
    let result = operate(operator, Number(firstNum), Number(secondNum));
    if (typeof result === 'string') {
        firstNum = '';
        secondNum = '';
        screen.textContent = result;
        operator = '';
        shouldResetScreen = false;
    } else {
        screen.textContent = roundResult(result);
        firstNum = String(roundResult(result));
        operator = '';
        secondNum = '';
        shouldResetScreen = true;
    }
}

equalButton.addEventListener("click", equalFunc)

function clearAll() {
    screen.textContent = '';
    firstNum = '';
    secondNum = '';
    operator = '';
    shouldResetScreen = false;
}

clearButton.addEventListener("click", clearAll)