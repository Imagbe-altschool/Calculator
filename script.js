// Get the display element
const display = document.getElementById("display");

// Get all buttons
const buttons = document.querySelectorAll(".btn");

// Stores the current input value
let input = "";

// Loop through each button
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    // Clear everything
    if (value == "C") {
      input = "";
    }

    // Remove last character
    else if (value == "⌫") {
      input = input.slice(0, -1);
    }

    // Calculate result
    else if (value == "=") {
      try {
        // Convert symbols to JavaScript-friendly operators
        const expression = input
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/\^/g, "**");

        input = eval(expression).toString();
      } catch {
        input = "Error";
      }
    }

    // Append button value
    else {
      input += value;
    }

    // Update the display
    display.value = input;
  });
});

/* Keyboard input support*/
document.addEventListener("keydown", (e) => {

  if ("0123456789+-*/.%".includes(e.key)) {
    input += e.key;
  }

  else if (e.key == "Enter") {
    try {
      input = eval(input).toString();
    } catch {
      input = "Error";
    }
  }

  else if (e.key == "Backspace") {
    input = input.slice(0, -1);
  }

  display.value = input;
});


