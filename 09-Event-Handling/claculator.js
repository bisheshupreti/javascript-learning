// Append numbers and operators
function append(x) {
  let result = document.getElementById("result");
  result.value += x;
}

// Calculate the result
function calculate() {
  let result = document.getElementById("result");

  try {
    result.value = eval(result.value);
  } catch (e) {
    result.value = e;
  }
}

// Clear the display
function clearDisplay() {
  document.getElementById("result").value = "";
}

// Delete the last character
function backspace() {
  let result = document.getElementById("result");
  result.value = result.value.slice(0, -1);
}

// Keyboard event handling
document.addEventListener("keydown", function (event) {
  let key = event.key;

  // Numbers and operators
  if ("0123456789+-*/.".includes(key) && key.length === 1) {
    append(key);
  }

  // Calculate using Enter or =
  else if (key === "Enter" || key === "=") {
    calculate();
  }

  // Delete last character
  else if (key === "Backspace") {
    backspace();
  }

  // Clear display
  else if (key === "Escape") {
    clearDisplay();
  }
});
