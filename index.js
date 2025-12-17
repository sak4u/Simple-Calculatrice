let expression = ''; // variable to hold the expression

function appendValue(value) {
    expression += value; // append the value to the expression
    updateDisplay(); // update the display
}

function clearDisplay() {
    expression = ''; // clear the expression
    updateDisplay(); // update the display
}

function deleteLast() {
    expression = expression.slice(0, -1); // remove the last character from the expression
    updateDisplay(); // update the display
}

function calculateResult() {
    let result;
    try {
        result = eval(expression); // evaluate the expression
        if (result === Infinity || isNaN(result)) {
            result = 'Error'; // handle division by zero or other errors
        }
    } catch (error) {
        result = 'Error'; // handle syntax errors
    }
    document.getElementById('result').innerText = result; // display the result
}

function updateDisplay() {
    document.getElementById('result').innerText = expression || '0'; // display the expression or '0' if it's empty
}
