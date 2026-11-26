function displayTime() {
  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Add leading zero when necessary
  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  document.getElementById("clock").innerHTML =
    hours + ":" + minutes + ":" + seconds;
}

setInterval(displayTime, 1000);

displayTime();


// padStart(n,"0") Adds zeros at the beginning of a string until its length becomes n.