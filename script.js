const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let current = '0';

function updateDisplay() {
  display.value = current;
}

function cleanOperator(symbol) {
  if (symbol === '×') return '*';
  if (symbol === '÷') return '/';
  if (symbol === '−') return '-';
  return symbol;
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value || button.textContent.trim();

    if (button.id === 'limpar') {
      current = '0';
      updateDisplay();
      return;
    }

    if (button.id === 'calcular') {
      try {
        current = String(eval(current));
      } catch {
        current = 'Erro';
      }
      updateDisplay();
      return;
    }

    const symbol = cleanOperator(value);
    const lastChar = current[current.length - 1];
    const isOperator = ['+', '-', '*', '/'].includes(symbol);

    if (isOperator) {
      if (['+', '-', '*', '/'].includes(lastChar)) {
        current = current.slice(0, -1) + symbol;
      } else {
        current += symbol;
      }
      updateDisplay();
      return;
    }

    if (current === '0' || current === 'Erro') {
      current = value;
    } else {
      current += value;
    }
    updateDisplay();
  });
});

