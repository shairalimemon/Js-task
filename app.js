// Question 1
function stringTask() {
  let text = prompt("Enter a string");

  let upper = text.toUpperCase();

  let count = text.length;

  let replaceText = text.replaceAll(" ", "_");

  document.getElementById("q1").innerHTML =
    "Original String: " +
    text +
    "<br><br>" +
    "Uppercase: " +
    upper +
    "<br>" +
    "Characters: " +
    count +
    "<br>" +
    "Spaces Replaced: " +
    replaceText;
}

// Question 2
function factorialTask() {
  let num = parseInt(prompt("Enter a number"));

  let factorial = 1;

  for (let i = num; i >= 1; i--) {
    factorial = factorial * i;
  }

  document.getElementById("q2").innerHTML = num + "! = " + factorial;
}

// Question 3
function decimalTask() {
  let num = parseFloat(prompt("Enter a decimal number"));

  let nearest = Math.round(num);

  let twoDecimal = num.toFixed(2);

  document.getElementById("q3").innerHTML =
    "Original Number: " +
    num +
    "<br><br>" +
    "Nearest Integer: " +
    nearest +
    "<br>" +
    "2 Decimal Places: " +
    twoDecimal;
}
