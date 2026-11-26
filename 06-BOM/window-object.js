// Display welcome message
alert("Welcome to our website!");

// Ask for user's name
let name = prompt("Enter your name:");

// Check whether user cancelled
if (name !== null) {
  // Ask for confirmation
  let answer = confirm("Are you sure your name is " + name + "?");

  if (answer) {
    alert("Welcome " + name);
  } else {
    alert("Name confirmation cancelled.");
  }
} else {
  alert("You did not enter your name.");
}
