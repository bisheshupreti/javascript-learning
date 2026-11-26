// 1. NUMBER PROPERTIES
// Maximum and minimum safe integer
console.log("MAX_VALUE:", Number.MAX_VALUE);
console.log("MIN_VALUE:", Number.MIN_VALUE);

// Maximum and minimum safe integer
console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);

// Positive and negative infinity
console.log("POSITIVE_INFINITY:", Number.POSITIVE_INFINITY);
console.log("NEGATIVE_INFINITY:", Number.NEGATIVE_INFINITY);

// Not a Number
console.log("NaN:", Number.NaN);

// 2. NUMBER Checking Methods
// 1. Number.isNaN()
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN(10)); // false
console.log(Number.isNaN("Hello")); // false
console.log(Number.isNaN("Hello" / 2)); // true

// 2. Number.isFinite()
console.log(Number.isFinite(100)); // true
console.log(Number.isFinite(Infinity)); // false
console.log(Number.isFinite(NaN)); // false

// 3. Number.isInteger()
console.log(Number.isInteger(10)); // true
console.log(Number.isInteger(10.5)); // false
console.log(Number.isInteger("10")); // false

// 4. Number.isSafeInteger()
console.log(Number.isSafeInteger(100)); // true
console.log(Number.isSafeInteger(10.5)); // false
console.log(Number.isSafeInteger(9007199254740992)); // false

// 3. NUMBER Conversions Methods
// 5. Number.parseInt()
console.log(Number.parseInt("100")); // 100
console.log(Number.parseInt("100.50")); // 100
console.log(Number.parseInt("50px")); // 50

// 6. Number.parseFloat()
console.log(Number.parseFloat("10.50")); // 10.5
console.log(Number.parseFloat("25.75kg")); // 25.75
console.log(Number.parseFloat("100")); // 100

// 7. Number()
console.log(Number("10.50")); // 10.5
console.log(Number("25.75kg")); // NaN
console.log(Number("100")); // 100

// 3. Number Formatting Methods
let num = 123.456;
// 1. toFixed()
console.log(num.toFixed(2)); // 123.46
console.log(num.toFixed(1)); // 123.5
console.log(num.toFixed(0)); // 123

// 2. toPrecision()
console.log(num.toPrecision(4)); // 123.5
console.log(num.toPrecision(3)); // 123
console.log(num.toPrecision(2)); // 1.2e+2

// 3. toString()
console.log(num.toString()); // "123.456"
console.log((255).toString(2)); // "11111111" (Binary)
console.log((255).toString(16)); // "ff" (Hexadecimal)
