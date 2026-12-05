// Add event listener to capture keyboard input
document.addEventListener('keydown', function(event) {
    // Accept only single digits, decimal points and operators
    if (/^[0-9+\-*\/.]$/.test(event.key)) {
        event.preventDefault();
        appendToDisplay(event.key);
    } else if (event.key === 'Backspace') {
        deleteLast();
    } else if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault();
        calculate();
    } else if (event.key === 'Escape') {
        clearDisplay();
    }
});

// Function to append numbers or operators to the display
function appendToDisplay(value) {
    const display = document.getElementById('display');
    if (display.value === 'Error') {
        display.value = '';
    }
    display.value += value;
}

// Function to clear the display
function clearDisplay() {
    document.getElementById('display').value = '';
}

// Function to delete the last character
function deleteLast() {
    const currentDisplay = document.getElementById('display').value;
    document.getElementById('display').value = currentDisplay.slice(0, -1);
}

// Function to work out an expression without using eval()
function evaluate(expression) {
    let position = 0;

    function readNumber() {
        if (expression[position] === '-') {
            position++;
            return -readNumber();
        }
        const match = expression.slice(position).match(/^(\d+\.?\d*|\.\d+)/);
        if (!match) {
            throw new Error('Invalid expression');
        }
        position += match[0].length;
        return Number(match[0]);
    }

    // Multiplication and division are done first
    function readTerm() {
        let value = readNumber();
        while (expression[position] === '*' || expression[position] === '/') {
            const operator = expression[position++];
            const next = readNumber();
            value = operator === '*' ? value * next : value / next;
        }
        return value;
    }

    let result = readTerm();
    while (expression[position] === '+' || expression[position] === '-') {
        const operator = expression[position++];
        const next = readTerm();
        result = operator === '+' ? result + next : result - next;
    }

    if (position !== expression.length || !Number.isFinite(result)) {
        throw new Error('Invalid expression');
    }
    // Avoid results such as 0.30000000000000004
    return Number(result.toPrecision(12));
}

// Function to calculate the result
function calculate() {
    const display = document.getElementById('display');
    if (display.value === '') {
        return;
    }
    try {
        display.value = evaluate(display.value);
    } catch (e) {
        display.value = 'Error';
    }
}
