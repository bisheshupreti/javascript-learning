let Now = new Date();
console.log(Now);

// Unix Epoch
let date = new Date(0);
console.log(date);

// Creating New date
let date1 = new Date("2026-11-27");
console.log(date1);

// Numeric Arguments//new Date(year, monthIndex, day, hours, minutes, seconds, milliseconds);
let date2 = new Date(2026, 10, 27, 14, 30, 0);
console.log(date2);

//Getting Components
let today = new Date();
console.log("Year: " + today.getFullYear());
console.log("Month: " + (today.getMonth() + 1));
console.log("Date: " + today.getDate());
console.log("Day: " + today.getDay());

console.log("Hours: " + today.getHours());
console.log("Minutes: " + today.getMinutes());
console.log("Seconds: " + today.getSeconds());

// Setting Components
let date3 = new Date(2026, 10, 27);

console.log("Original Date:", date3);

date3.setDate(10);
date3.setMonth(5);
date3.setFullYear(2030);

console.log("Modified Date:", date3);

// Formatting and Conversion
let date4 = new Date();
console.log(date4.toDateString());

console.log(date4.toTimeString());


// Age Calculation
let birthDate = new Date("2005-05-10");
let now = new Date();

//Calculate Year
let age = now.getFullYear() - birthDate.getFullYear();

// To check DOB already passed or not in this year 
let monthDifference = now.getMonth() - birthDate.getMonth();

if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
  age--;
}

console.log("Age:", age);