// ==========================================
// Assignment # 21-25: STRING METHODS
// ==========================================

// Question 1
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello " + fullName);

// Question 2
var phoneModel = prompt("Enter your favorite mobile phone model:");
document.write("My favorite phone is: " + phoneModel + "<br>");
document.write("Length of string: " + phoneModel.length + "<br><br>");

// Question 3
var word = "Pakistani";
var indexN = word.indexOf("n");
document.write("String: " + word + "<br>");
document.write("Index of 'n': " + indexN + "<br><br>");

// Question 4
var text = "Hello World";
var lastIndexL = text.lastIndexOf("l");
document.write("String: " + text + "<br>");
document.write("Last index of 'l': " + lastIndexL + "<br><br>");

// Question 5
var word2 = "Pakistani";
var charAt3 = word2.charAt(3);
document.write("String: " + word2 + "<br>");
document.write("Character at index 3: " + charAt3 + "<br><br>");

// Question 6
var fName = prompt("Enter your first name:");
var lName = prompt("Enter your last name:");
var fullNameConcat = fName.concat(" ", lName);
alert("Hello " + fullNameConcat);

// Question 7
var city = "Hyderabad";
var replacedCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + replacedCity + "<br><br>");

// Question 8
var message = "Ali and Sami are best friends. They play cricket and football together.";
var updatedMessage = message.replace(/and/g, "&");
document.write(updatedMessage + "<br><br>");

// Question 9
var str = "472";
document.write("Value: " + str + "<br>");
document.write("Type: " + typeof str + "<br>");
var num = Number(str);
document.write("Value: " + num + "<br>");
document.write("Type: " + typeof num + "<br><br>");

// Question 10
var userInput10 = prompt("Enter text to convert to uppercase:");
var upperInput = userInput10.toUpperCase();
document.write("User input: " + userInput10 + "<br>");
document.write("Upper case: " + upperInput + "<br><br>");

// Question 11
var userInput11 = prompt("Enter text to convert to title case:");
var titleCase = userInput11.charAt(0).toUpperCase() + userInput11.slice(1).toLowerCase();
document.write("User input: " + userInput11 + "<br>");
document.write("Title case: " + titleCase + "<br><br>");

// Question 12
var num12 = 35.36;
var str12 = num12.toString().replace(".", "");
document.write("Number: " + num12 + "<br>");
document.write("Result: " + str12 + "<br><br>");

// Question 13
var username = prompt("Enter username:");
var isValid = true;
for (var i = 0; i < username.length; i++) {
  var code = username.charCodeAt(i);
  if (code === 33 || code === 44 || code === 46 || code === 64) {
    isValid = false;
    break;
  }
}
if (!isValid) {
  alert("Please enter a valid username");
}

// Question 14
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var orderItem = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
var searchItem = orderItem.toLowerCase();
var foundIndex = -1;
for (var i = 0; i < A.length; i++) {
  if (A[i].toLowerCase() === searchItem) {
    foundIndex = i;
    break;
  }
}
if (foundIndex !== -1) {
  alert(orderItem + " is available at index " + foundIndex + " in our bakery");
} else {
  alert("We are sorry. " + orderItem + " is not available in our bakery");
}

// Question 15
var password = prompt("Enter password:");
var hasAlphabet = false;
var hasNumber = false;
var startsWithNumber = false;

if (password.length > 0) {
  var firstCode = password.charCodeAt(0);
  if (firstCode >= 48 && firstCode <= 57) {
    startsWithNumber = true;
  }
}

for (var i = 0; i < password.length; i++) {
  var code = password.charCodeAt(i);
  if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
    hasAlphabet = true;
  } else if (code >= 48 && code <= 57) {
    hasNumber = true;
  }
}

if (startsWithNumber || !hasAlphabet || !hasNumber || password.length < 6) {
  alert("Please enter a valid password");
}

// Question 16
var university = "University of Karachi";
var arr = university.split("");
for (var i = 0; i < arr.length; i++) {
  document.write(arr[i] + "<br>");
}
document.write("<br>");

// Question 17
var userInput17 = prompt("Enter input to find last character:");
var lastChar = userInput17.charAt(userInput17.length - 1);
document.write("User input: " + userInput17 + "<br>");
document.write("Last character of input: " + lastChar + "<br><br>");

// Question 18
var str18 = "The quick brown fox jumps over the lazy dog";
var matches = str18.toLowerCase().match(/\bthe\b/g);
var count = matches ? matches.length : 0;
document.write("Text: " + str18 + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'<br><br>");


// ==========================================
// Assignment # 26-30: MATH METHODS
// ==========================================

// Question 1
var posNum = Number(prompt("Enter a positive number:"));
document.write("number: " + posNum + "<br>");
document.write("round off value: " + Math.round(posNum) + "<br>");
document.write("floor value: " + Math.floor(posNum) + "<br>");
document.write("ceil value: " + Math.ceil(posNum) + "<br><br>");

// Question 2
var negNum = Number(prompt("Enter a negative floating point number:"));
document.write("number: " + negNum + "<br>");
document.write("round off value: " + Math.round(negNum) + "<br>");
document.write("floor value: " + Math.floor(negNum) + "<br>");
document.write("ceil value: " + Math.ceil(negNum) + "<br><br>");

// Question 3
var absNum = Number(prompt("Enter a number to find absolute value:"));
document.write("The absolute value of " + absNum + " is " + Math.abs(absNum) + "<br><br>");

// Question 4
var diceValue = Math.floor(Math.random() * 6) + 1;
document.write("random dice value: " + diceValue + "<br><br>");

// Question 5
var toss = Math.floor(Math.random() * 2) + 1;
var coinResult = toss === 1 ? "Heads" : "Tails";
document.write(toss + "<br>");
document.write("random coin value: " + coinResult + "<br><br>");

// Question 6
var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("random number between 1 and 100: " + randomNum + "<br><br>");

// Question 7
var weightInput = prompt("Enter your weight in kilograms");
var weight = parseFloat(weightInput);
document.write("The weight of user is " + weight + " kilograms<br><br>");

// Question 8
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userGuess = Number(prompt("Enter a number between 1 and 10"));
if (userGuess === secretNumber) {
  alert("Congratulations! You guessed the secret number.");
} else {
  alert("Try again!");
}
