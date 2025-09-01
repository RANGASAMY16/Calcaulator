const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');
let currentInput = '';
let resultDisplayed = false;
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');
    if (button.id === 'clear') {
      currentInput = '';
      display.textContent = '0';
      resultDisplayed = false;
      return;
    }
    if (button.id === 'equals') {
      try {
        // Evaluate the expression safely
        let expression = currentInput.replace(/÷/g, '/').replace(/×/g, '*');
        let result = eval(expression);
        if (result === undefined) return;
        display.textContent = result;
        currentInput = result.toString();
        resultDisplayed = true;
      } catch (e) {
        display.textContent = 'Error';
        currentInput = '';
        resultDisplayed = false;
      }
      return;
    }
    // If result is displayed and user presses a number, reset input
    if (resultDisplayed) {
      if (/[0-9.]/.test(value)) {
        currentInput = value;
        display.textContent = currentInput;
      } else {
        currentInput += value;
        display.textContent = currentInput;
      }
      resultDisplayed = false;
      return;
    }
    // Prevent multiple operators in a row
    if (['+', '-', '*', '/'].includes(value)) {
      if (currentInput === '' && value !== '-') return; // Can't start with +, *, /
      if (/[+\-*/]$/.test(currentInput)) {
        currentInput = currentInput.slice(0, -1) + value;
      } else {
        currentInput += value;
      }
      display.textContent = currentInput;
      return;
    }
    // Normal number or dot input
    currentInput += value;
    display.textContent = currentInput;
  });
});
  