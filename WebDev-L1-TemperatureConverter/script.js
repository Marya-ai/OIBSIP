/**
 * ThermoCraft Precision Temperature Converter Engine
 * Oasis Infobyte Web Development & Designing — Level 1 Task 3
 */

document.addEventListener('DOMContentLoaded', () => {
  const tempInput = document.getElementById('tempInput');
  const clearBtn = document.getElementById('clearBtn');
  const convertBtn = document.getElementById('convertBtn');
  const errorBanner = document.getElementById('errorBanner');
  const errorText = document.getElementById('errorText');

  // Outputs
  const valC = document.getElementById('valC');
  const valF = document.getElementById('valF');
  const valK = document.getElementById('valK');

  const boxC = document.getElementById('boxC');
  const boxF = document.getElementById('boxF');
  const boxK = document.getElementById('boxK');

  // Clear Form
  clearBtn.addEventListener('click', () => {
    tempInput.value = '';
    hideError();
    resetDisplays();
    tempInput.focus();
  });

  // Event listener for unit selection changes
  const unitRadios = document.querySelectorAll('input[name="inputUnit"]');
  unitRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      performConversion();
      highlightActiveBox();
    });
  });

  // Real-time keystroke listeners
  tempInput.addEventListener('input', () => {
    performConversion();
  });

  // Explicit Button click listener
  convertBtn.addEventListener('click', () => {
    performConversion(true);
  });

  function hideError() {
    errorBanner.style.display = 'none';
    tempInput.classList.remove('input-error');
  }

  function showError(message) {
    errorText.textContent = message;
    errorBanner.style.display = 'flex';
    tempInput.classList.add('input-error');
  }

  function resetDisplays() {
    valC.textContent = '---';
    valF.textContent = '---';
    valK.textContent = '---';
  }

  function highlightActiveBox() {
    const activeUnit = document.querySelector('input[name="inputUnit"]:checked').value;
    
    boxC.classList.remove('highlighted');
    boxF.classList.remove('highlighted');
    boxK.classList.remove('highlighted');

    if (activeUnit === 'C') boxC.classList.add('highlighted');
    if (activeUnit === 'F') boxF.classList.add('highlighted');
    if (activeUnit === 'K') boxK.classList.add('highlighted');
  }

  function performConversion(isButtonClick = false) {
    const rawValue = tempInput.value.trim();

    if (rawValue === '') {
      hideError();
      resetDisplays();
      return;
    }

    if (isNaN(rawValue) || isNaN(parseFloat(rawValue))) {
      if (rawValue === '-' || rawValue === '.') {
        resetDisplays();
        return;
      }
      showError('Please enter a valid numeric temperature value.');
      resetDisplays();
      return;
    }

    const inputVal = parseFloat(rawValue);
    const selectedUnit = document.querySelector('input[name="inputUnit"]:checked').value;

    let celsius = 0;
    let fahrenheit = 0;
    let kelvin = 0;

    if (selectedUnit === 'C' && inputVal < -273.15) {
      showError('Absolute Zero Violation: Celsius cannot fall below -273.15°C.');
      resetDisplays();
      return;
    }
    if (selectedUnit === 'F' && inputVal < -459.67) {
      showError('Absolute Zero Violation: Fahrenheit cannot fall below -459.67°F.');
      resetDisplays();
      return;
    }
    if (selectedUnit === 'K' && inputVal < 0) {
      showError('Absolute Zero Violation: Kelvin cannot fall below 0 K.');
      resetDisplays();
      return;
    }

    hideError();

    if (selectedUnit === 'C') {
      celsius = inputVal;
      fahrenheit = (celsius * 9 / 5) + 32;
      kelvin = celsius + 273.15;
    } else if (selectedUnit === 'F') {
      fahrenheit = inputVal;
      celsius = (fahrenheit - 32) * 5 / 9;
      kelvin = (fahrenheit - 32) * 5 / 9 + 273.15;
    } else if (selectedUnit === 'K') {
      kelvin = inputVal;
      celsius = kelvin - 273.15;
      fahrenheit = (kelvin - 273.15) * 9 / 5 + 32;
    }

    valC.textContent = celsius.toFixed(2);
    valF.textContent = fahrenheit.toFixed(2);
    valK.textContent = kelvin.toFixed(2);

    if (isButtonClick) {
      const results = document.querySelectorAll('.result-box');
      results.forEach(box => {
        box.style.transform = 'scale(1.02)';
        box.style.borderColor = 'var(--color-primary)';
        setTimeout(() => {
          box.style.transform = 'scale(1)';
          box.style.borderColor = 'var(--color-card-border)';
          highlightActiveBox();
        }, 200);
      });
    }
  }

  highlightActiveBox();
  performConversion();
});