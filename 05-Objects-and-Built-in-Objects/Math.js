// Important Properties
console.log(Math.PI); // pi
console.log(Math.E); // Euler's number
console.log(Math.LN2); // Natural Log of 2
console.log(Math.LN10);
console.log(Math.SQRT2); // Square root of 2

// Rounding Methods
//Math.round()
console.log(Math.round(4.6)); // 5
console.log(Math.round(4.3)); // 4
console.log(Math.round(-4.3)); // -4

//Math.ceil()
console.log(Math.ceil(4.1)); // 5
console.log(Math.ceil(4.9)); // 5
console.log(Math.ceil(-4.9)); // -4

//Math.floor()
console.log(Math.floor(4.9)); // 4
console.log(Math.floor(4.1)); // 4
console.log(Math.floor(-4.1)); // -5

//Math.trunc()
console.log(Math.trunc(4.9)); // 4
console.log(Math.trunc(4.1)); // 4
console.log(Math.trunc(-4.1)); // -4

//Minimum and Maximum
console.log(Math.max(10, 25, 5, 40)); //40
console.log(Math.min(10, 25, 5, 40)); //5

let numbers = [12, 13, 5, 7, 9, 18, 10, 25, 5, 40];

console.log("Largest Number: " + Math.max(...numbers));
console.log("Largest Number: " + Math.min(...numbers));



// Power and Sqrt 
console.log(Math.pow(2, 3)); // Math.pow(base, exponent);

console.log(Math.sqrt(64));
console.log(Math.cbrt(27));

console.log(Math.abs(-25));
console.log(Math.abs(25));


// random number in interval [0,1)
console.log(Math.random());

// Integer in Range 0 to 100
let n = Math.floor(Math.random() * 100) + 1; 
console.log(n);


// Trigonometri Functions
console.log(Math.sin(Math.PI));
console.log(Math.sin(Math.PI / 2));

console.log(Math.asin(Math.PI / 2));