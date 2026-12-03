function add(a,b) {
    let result = a + b;
    return result;
}

function subtract(a,b) {
    let result = a - b;
    return result;
}

function multiply(a,b) {
    let result = a * b;
    return result;
}

function divide(a,b) {
    let result = a/b;
    return result;
}

function operate(operator, a,b){
    switch (operator) {
        case "+":
            return add(a,b);
        case "-":
            return subtract(a,b);
        case "*":
            return multiply(a,b);
        case "/":
            return divide(a,b);
    }
}
