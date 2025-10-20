class Calculator {
    constructor(displayElement) {
        this.displayElement = displayElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.displayElement.innerText = 'Cannot Divide by Zero';
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
    }

    // Scientific functions
    sin() {
        if (this.currentOperand === '') return;
        this.currentOperand = Math.sin(parseFloat(this.currentOperand) * Math.PI / 180).toString(); // Assuming degrees
        this.updateDisplay();
    }

    cos() {
        if (this.currentOperand === '') return;
        this.currentOperand = Math.cos(parseFloat(this.currentOperand) * Math.PI / 180).toString();
        this.updateDisplay();
    }

    tan() {
        if (this.currentOperand === '') return;
        this.currentOperand = Math.tan(parseFloat(this.currentOperand) * Math.PI / 180).toString();
        this.updateDisplay();
    }

    asin() {
        if (this.currentOperand === '') return;
        const value = parseFloat(this.currentOperand);
        if (value < -1 || value > 1) {
            this.displayElement.innerText = 'Error';
            return;
        }
        this.currentOperand = (Math.asin(value) * 180 / Math.PI).toString();
        this.updateDisplay();
    }

    acos() {
        if (this.currentOperand === '') return;
        const value = parseFloat(this.currentOperand);
        if (value < -1 || value > 1) {
            this.displayElement.innerText = 'Error';
            return;
        }
        this.currentOperand = (Math.acos(value) * 180 / Math.PI).toString();
        this.updateDisplay();
    }

    atan() {
        if (this.currentOperand === '') return;
        this.currentOperand = (Math.atan(parseFloat(this.currentOperand)) * 180 / Math.PI).toString();
        this.updateDisplay();
    }

    log() {
        if (this.currentOperand === '') return;
        const value = parseFloat(this.currentOperand);
        if (value <= 0) {
            this.displayElement.innerText = 'Error';
            return;
        }
        this.currentOperand = Math.log10(value).toString();
        this.updateDisplay();
    }

    ln() {
        if (this.currentOperand === '') return;
        const value = parseFloat(this.currentOperand);
        if (value <= 0) {
            this.displayElement.innerText = 'Error';
            return;
        }
        this.currentOperand = Math.log(value).toString();
        this.updateDisplay();
    }

    square() {
        if (this.currentOperand === '') return;
        this.currentOperand = (parseFloat(this.currentOperand) ** 2).toString();
        this.updateDisplay();
    }

    sqrt() {
        if (this.currentOperand === '') return;
        const value = parseFloat(this.currentOperand);
        if (value < 0) {
            this.displayElement.innerText = 'Error';
            return;
        }
        this.currentOperand = Math.sqrt(value).toString();
        this.updateDisplay();
    }

    power() {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = '^';
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    exp() {
        if (this.currentOperand === '') return;
        this.currentOperand = Math.exp(parseFloat(this.currentOperand)).toString();
        this.updateDisplay();
    }

    factorial() {
        if (this.currentOperand === '') return;
        const value = parseInt(this.currentOperand);
        if (value < 0 || !Number.isInteger(value)) {
            this.displayElement.innerText = 'Error';
            return;
        }
        let result = 1;
        for (let i = 2; i <= value; i++) {
            result *= i;
        }
        this.currentOperand = result.toString();
        this.updateDisplay();
    }

    pi() {
        this.currentOperand = Math.PI.toString();
        this.updateDisplay();
    }

    e() {
        this.currentOperand = Math.E.toString();
        this.updateDisplay();
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.displayElement.innerText = this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            this.displayElement.innerText = `${this.getDisplayNumber(this.previousOperand)} ${this.operation} ${this.getDisplayNumber(this.currentOperand)}`;
        }
    }

    toggleSign() {
        if (this.currentOperand === '') return;
        this.currentOperand = (parseFloat(this.currentOperand) * -1).toString();
        this.updateDisplay();
    }

    percentage() {
        if (this.currentOperand === '') return;
        this.currentOperand = (parseFloat(this.currentOperand) / 100).toString();
        this.updateDisplay();
    }
}

const display = document.getElementById('display');
const calculator = new Calculator(display);
const toggleModeButton = document.getElementById('toggle-mode');
const basicButtons = document.getElementById('basic-buttons');
const scientificButtons = document.getElementById('scientific-buttons');

let isScientific = false;

toggleModeButton.addEventListener('click', () => {
    isScientific = !isScientific;
    if (isScientific) {
        basicButtons.classList.add('hidden');
        scientificButtons.classList.remove('hidden');
        toggleModeButton.innerText = 'Switch to Basic';
    } else {
        scientificButtons.classList.add('hidden');
        basicButtons.classList.remove('hidden');
        toggleModeButton.innerText = 'Switch to Scientific';
    }
});

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.innerText;
        if (button.classList.contains('btn-number')) {
            calculator.appendNumber(value);
        } else if (button.classList.contains('btn-operation')) {
            calculator.chooseOperation(value);
        } else if (button.classList.contains('btn-equals')) {
            calculator.compute();
        } else if (button.classList.contains('btn-clear')) {
            calculator.clear();
        } else if (button.classList.contains('btn-delete')) {
            calculator.delete();
        } else if (button.classList.contains('btn-decimal')) {
            calculator.appendNumber('.');
        } else if (button.classList.contains('btn-percent')) {
            calculator.percentage();
        } else if (button.classList.contains('btn-toggle-sign')) {
            calculator.toggleSign();
        } else if (button.classList.contains('btn-function')) {
            switch (value) {
                case 'sin':
                    calculator.sin();
                    break;
                case 'cos':
                    calculator.cos();
                    break;
                case 'tan':
                    calculator.tan();
                    break;
                case 'asin':
                    calculator.asin();
                    break;
                case 'acos':
                    calculator.acos();
                    break;
                case 'atan':
                    calculator.atan();
                    break;
                case 'log':
                    calculator.log();
                    break;
                case 'ln':
                    calculator.ln();
                    break;
                case 'x²':
                    calculator.square();
                    break;
                case '√':
                    calculator.sqrt();
                    break;
                case 'x^y':
                    calculator.power();
                    break;
                case 'e^x':
                    calculator.exp();
                    break;
                case '!':
                    calculator.factorial();
                    break;
            }
        } else if (button.classList.contains('btn-constant')) {
            switch (value) {
                case 'π':
                    calculator.pi();
                    break;
                case 'e':
                    calculator.e();
                    break;
            }
        }
    });
});
