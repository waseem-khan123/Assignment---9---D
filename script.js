// Assignment 9 function creating

function addition(a, b) {
  return a + b;
}

let result = addition(12, 12);
console.log(result);

// check odd and even

function odd_Even(a) {
  if (a % 2 == 0) {
    console.log("this the Even number");
  } else {
    console.log("this the odd number");
  }
}
odd_Even(7);

//  Celsius to Fahrenheit

function convertTemperature(celsius) {
  let fahrenheit = celsius * 1.8 + 32;
  return fahrenheit;
}

let result1 = convertTemperature(0);

console.log(result1);

//  Return Full Name

function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}

let result2 = fullName("Ali", "Khan");

console.log(result2);

// square nikalna

function square(a) {
  return a * a;
}

let result3 = square(4);

console.log(result3);

// Task 6: Count Vowels

function countVowels(str) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    let letter = str[i].toLowerCase();

    if (
      letter === "a" ||
      letter === "e" ||
      letter === "i" ||
      letter === "o" ||
      letter === "u"
    ) {
      count++;
    }
  }

  return count;
}

let result4 = countVowels("Hello");

console.log(result4);

//  Find Maximum of Three Numbers

function findMaximum(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}

let result5 = findMaximum(3, 9, 5);

console.log(result5);

//  Reverse a String

function reverseString(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  return reversed;
}

let result6 = reverseString("abc");

console.log(result6);

//  Palindrome Check

function isPalindrome(word) {
  let original = word.toLowerCase();
  let reversed = "";

  for (let i = original.length - 1; i >= 0; i--) {
    reversed += original[i];
  }

  return original === reversed;
}

let result7 = isPalindrome("Madam");

console.log(result7);

// Task 10: Factorial

function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }

  return result;
}

let answer = factorial(5);

console.log(answer);

// Task 11: Largest Number in Array

function largestNumber(arr) {
  let largest = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }

  return largest;
}

let answer1 = largestNumber([10, 25, 8, 40, 15]);

console.log(answer1);

// Task 12: Return Even Numbers Only

function evenNumbers(arr) {
  let even = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      even.push(arr[i]);
    }
  }

  return even;
}

let answer2 = evenNumbers([1, 2, 3, 4, 5, 6]);

console.log(answer2);

// Task 13: Sum of Array Numbers

function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum;
}

let answer3 = sumArray([1, 2, 3]);

console.log(answer3);

// Calculate Discount Price

function discountPrice(price, discount) {
  let discountAmount = (price * discount) / 100;

  let finalPrice = price - discountAmount;

  return finalPrice;
}

let answer4 = discountPrice(100, 20);

console.log(answer4);

// Task 15: Generate 4-Digit OTP

function generateOTP() {
  let otp = Math.floor(Math.random() * 9000) + 1000;

  return otp;
}

let answer5 = generateOTP();

console.log(answer5);

// Task 16: Count Words in a Sentence

function countWords(sentence) {
  let cleanSentence = sentence.trim();

  if (cleanSentence === "") {
    return 0;
  }

  let words = cleanSentence.split(/\s+/);

  return words.length;
}

let answer6 = countWords(" Hello world ");

console.log(answer6);

// Task 17: Student Grade Calculator

function calculateGrade(marks) {
  if (marks >= 90) {
    return "A";
  } else if (marks >= 75) {
    return "B";
  } else if (marks >= 50) {
    return "C";
  } else {
    return "Fail";
  }
}

let answer7 = calculateGrade(85);

console.log(answer7);

// Task 18: Voting Eligibility

function votingEligibility(age) {
  if (age >= 18) {
    return "Eligible";
  } else {
    return "Not Eligible";
  }
}

let answer8 = votingEligibility(20);

console.log(answer8);
