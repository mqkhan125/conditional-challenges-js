// 🔣 Condition-Based Questions

// Q1. on a shopping website , calculate the total cost of a product when given the price per item (price = 150) and
// the quantity (quantity = 3) also calculate a 10% discount on the total cost and display the discount price.

let price = 150;
let quantity = 3;

let totalCost = price * quantity;
let discount = totalCost * (10 / 100);
let discountedPrice = totalCost - discount;

console.log(
  `price is ${price}. quantity is ${quantity}. totalCost is ${totalCost}. discout is ${discount}. totalDiscountPrice is ${discountedPrice}`
);

// Q2. on a booking website : check if the user age valid for booking.
// age should be at least 18;

let age = 18;

let validAge = age > 18 ? "Eligible for booking" : "Not eligible for booking";
console.log(validAge);

// Q3. On login page: verify the user credentials: check if username is not empty AND passwrod is not empty
// (&& operator) if either is empty display an error message: 'both fields are required.'

let username = "qwe";
let passwrod = "222";

let message = username && passwrod ? "Login successful" : "both fields are required";
console.log(message);

// Q4. 
let a = 10;
let b = 20;
let r = 2;

let d = a > b ? (a == r ? a : r) : r > b ? a : b;
console.log(d);

// Q5. Question Give choice to the user to select theme color and set the selected theme color and console it.

 let color = "white"
 let theme = prompt("choice your theme color (light, yellow , blue, red) : ")

 if(theme === "light"){
    color = "white";

 }
 else if(theme === "yellow"){
    color = "black";
 }

 else if(theme === "blue"){
    color = "pink";
 }

 else if(theme === "red"){
    color = "green";
 }

 if(theme !== "light" && theme !== "red" && theme !== "blue" && theme !== "yellow"){
    console.log("Enter valid theme color")
 } else{
    console.log(`your theme is ${theme} and your color is ${color}`)
 }

// Q6. Find the smallest three number, numbers are given by the user
 let num01 = Number(prompt("Enter number 1"))
 let num2 = Number(prompt("Enter number 2"))
 let num3 = Number(prompt("Enter number 3"))

 if(num01 < num2 && num01 < num3){
    console.log(` ${num01} is smaller`)
 }

 else if(num2 < num01 && num2 < num3){
    console.log(`${num2} is smaller`)
 }

 else{
    console.log(` ${num3} is smaller`)
 }

// Q7. check if number is divisible by 3 or 5 or both print "fizz" for multiples of 3 'buzz' for multiple of 5 "fizzbuzz" for both 3 or 5;

let numBer = 30;

if (numBer % 3 == 0 && numBer % 5 == 0) {
  console.log("fizzbuzz");
} else if (numBer % 5 == 0) {
  console.log("fizz");
} else if (numBer % 3 == 0) {
  console.log("buzz");
} else {
  console.log("not divisible");
}

// Q8. A website gives discounts based on th total shopping cart amount.
// find the discount rate?
// if the cart value is less than $50, no discount is applied
// if the cart value btw $50 and $100 apply a 10% discount.
// if the cart value is more than $100 , apply a 20% discount.
// Display the final cart total after the discount.

// Answer

let cartValue = 60;
let cartDiscountValue = 0;

if (cartValue <= 50) {
  cartDiscountValue = cartValue;
  console.log("No discount");
} else if (cartValue > 50 && cartValue <= 100) {
  cartDiscountValue = cartValue - (cartValue * 10) / 100;
  console.log("10% discount");
} else {
  cartDiscountValue = cartValue - (cartValue * 20) / 100;
  console.log("20% discount");
}
console.log(`your Cart Value is ${cartValue}. And discout cart value is ${cartDiscountValue}`);

// Q9. A website gives discounts based on th total shopping cart amount.
// find amount reduce the discount price rate?

 let amount = Number(prompt("Enter the amount"))
let discounts = 0;

if(isNaN(amount)){
  console.log("wrong input")
} else if(amount > 0 && amount <= 500){
  discounts = 0
}  else if(amount > 500 && amount <= 700){
  discounts = 5
} else if(amount > 700 && amount <= 900){
  discounts = 10
} else if(amount > 900){
  discounts = 20
}
console.log(amount - Math.floor(discounts * amount) /100)

// Q10. find electrical bill unit rate?
//  Unit        vs       price
// up to 100     :   Rs 4/unit
// 101 - 200     :   Rs 6/unit
// 201 - 400     :   Rs 8/unit
// more than 400 :   Rs 13/unit

let unit = Number(prompt("Enter Electricity unit"));
let amounts = 0;

if (unit > 400) {
  amounts = (unit - 400) * 13;
  unit = 400;
}

if (unit > 200 && unit <= 400) {
  amounts += (unit - 200) * 8;
  unit = 200;
}

if (unit > 100 && unit <= 200) {
  amounts += (unit - 100) * 6;
  unit = 100;
};

amounts += unit * 4;
console.log(`Total unit is ${unit} total bill amount is ${amounts}`);

// Q11.  how to find Rs note from user amount.

let userAmount = 289783;
if (userAmount >= 5000) {
  console.log("5000 note : " + Math.floor(userAmount / 5000));
  userAmount = userAmount % 5000;
}
if (userAmount >= 1000) {
  console.log("1000 note : " + Math.floor(userAmount / 1000));
  userAmount = userAmount % 1000;
}
if (userAmount >= 500) {
  console.log("500 note : " + Math.floor(userAmount / 500));
  userAmount = userAmount % 500;
}
if (userAmount >= 100) {
  console.log("100 note : " + Math.floor(userAmount / 100));
  userAmount = userAmount % 100;
}
if (userAmount >= 50) {
  console.log("50 note : " + Math.floor(userAmount / 50));
  userAmount = userAmount % 50;
}
if (userAmount >= 20) {
  console.log("20 note : " + Math.floor(userAmount / 20));
  userAmount = userAmount % 20;
}
if (userAmount >= 10) {
  console.log("10 note : " + Math.floor(userAmount / 10));
  userAmount = userAmount % 10;
}
console.log("reminder the change or coin is " + userAmount);

// Q12. write a program manage by role based access contorls
// admin full access , aditor edited access and viewer viewer access

let userRole = "admin";
switch (userRole) {
  case "admin":
    console.log("full access");
    break;

  case "aditor":
    console.log("edited access");
    break;

  case "Viewer":
    console.log("viewer access");
    break;

  default:
    "invalid access";
}

// Q13. create simple calculator. Take two number an operator (-,+,*,/) and calculate the results using switch case;

let one = 24;
let two = 6;
let operator = "/";

switch (operator) {
  case "+":
    console.log(`${one} + ${two} = ${one + two} `);
    break;

  case "-":
    console.log(`${one} - ${two} = ${one - two} `);
    break;
  case "*":
    console.log(`${one} * ${two} = ${one * two} `);
    break;
  case "/":
    console.log(`${one} / ${two} = ${one / two} `);
    break;

  default:
    console.log("Invalid operator");
}

// Qno. 14

let day = 4;
switch (day) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 5:
    console.log("tuesday");
    break;

  default:
    console.log("invalid day");
}

switch (true) {
  case 10 > 20:
    console.log("hello");
    break;

  case 30 < 40:
    console.log("hey");
    break;
}


// Qn0. 15
let num1 = 0.2 + 0.3;

switch (num1) {
  case 0.4:
    console.log("hello");
    break;
  case 0.5:
    console.log("hey");
    break;
  default:
    console.log("invalid");
}

// Q16
let num = 0.1 + 0.2;
switch (num) {
  case 0.3:
    console.log("hello");
    break;
  case 0.5:
    console.log("hey");
    break;
  default:
    console.log("invalid");
}

// Q17
let year = Number(prompt("Enter a year"))

if(year % 400 === 0) {
  console.log("Leap year")
}
  else if (year % 100 === 0 ){
    console.log("Not leap year")
  }
  else if(year % 4 === 0 ){
    console.log("leap year")
    
  } else {
  console.log("Not leap year");
}


      // ✅ Q18. Check if a year is a leap year. Ask the user to enter a year and check if it is a leap year using conditions.

      //  Q6. find sum of natural number ?
       let pr = prompt("Enter number")

       if(pr === null){
        console.log("Cancelled")
       }
       else{
        let n = Number(pr)
        if(isNaN(n)){
        console.log("invalid input")
       }

       else{
          if(n > 0){
             let sum = 0;
            for (let i = 0; i <= n; i++){
             sum += i;
            }
            console.log(sum)
          }
          else{
             console.log("should be +iv number and more than 0")
          }
       }
       }

      // Q19 find the factorial of natural number?
       let prom = prompt("Enter number")
       if(prom === null){
        console.log("Cancelled")
       }
       else{
        let n = Number(prom)
        if(isNaN(n)){
        console.log("invalid input")
       }

       else{
          if(n > 0){
             let factorial = 1;
            for (let i = 1; i <= n; i++){
             factorial *= i;
            }
            console.log(factorial)
          }
          else{
             console.log("should be +iv number and more than 0")
          }
       }
       }

      // Qno20. find the factor of n number like 12 = 1,2,3,4,6,12
      let pp = prompt("Enter number")
      if(pp === null){
          console.log("Cancelled")
      }
      else{
        let n = Number(pp)

          if(isNaN(n)){
            console.log("Enter valid number")
          }

          else{
            if(n > 0){
              console.log("positive number")
              for(let i = 1; i <= n; i++){
                if(n % i === 0){
                  console.log(i)
                }
              }
            }
            else{
              console.log("should be +iv and more than 0 number")
            }
          }
          }

      // Qno21. find the factor of n number like 12 = 1,2,3,4,6,12. Solve to more optimize way.
      let ppp = prompt("Enter number")
      if(ppp === null){
          console.log("Cancelled")
      }
      else{
        let n = Number(ppp)

          if(isNaN(n)){
            console.log("Enter valid number")
          }

          else{
            if(n > 0){
              console.log("positive number")
              for(let i = 1; i <= Math.floor(n/2); i++){
                if(n % i === 0){
                  console.log(i)
                }
              }
              console.log(n)
            }
            else{
              console.log("should be +iv and more than 0 number")
            }
          }
          }

      // Qno22. find the prime number using loop.
      let promt = prompt("Enter number")
      if(promt === null){
          console.log("Cancelled")
      }
      else{
        let n = Number(promt)

          if(isNaN(n)){
            console.log("Enter valid number")
          }

          else{
            if(n > 0){
              console.log("positive number")
            let primeNumber = true;
          for (let i = 2; i <= Math.floor(n/2); i++){
            if(n%i === 0){
              primeNumber = false;
              break;
            }
          }
             console.log(primeNumber)
             console.log(prime(n))
            }
            else{
              console.log("should be +iv and more than 0 number")
            }
          }
          }

      // Qno23. find the prime number using function method.
      let prp = prompt("Enter number")
      if(prp === null){
          console.log("Cancelled")
      }
      else{
        let n = Number(prp)

          if(isNaN(n)){
            console.log("Enter valid number")
          }

          else{
            if(n > 0){
              console.log("positive number")
              console.log(isPrime(n))
            }
            else{
              console.log("should be +iv and more than 0 number")
            }
          }
          }

          function isPrime(n){
            if(n <= 0) return false;
            if(n === 2) return true;
            if(n % 2 === 0) return false;

            for (let i = 3; i <= Math.floor(Math.sqrt(n)); i += 2){ // n= 37 sqrt 37 = 6 suppose 6 * 6 = 36+1 = 37. 1,2,3,4,5,6
              // i start with 3 => 3,5 b/c i = i + 2; 3, 2 add tu 5 hojay ga...
              if(n%i === 0) return false;
            } // 1 2
            return true;
          }

      // Qno24. find the prime number using function method.
      let prr = prompt("Enter number")
      if(prr === null){
          console.log("Cancelled")
      }
      else{
        let n = Number(prr)

          if(isNaN(n)){
            console.log("Enter valid number")
          }

          else{
            if(n > 0){

              let sum = 0;
              while(n > 0){ //n = 123  , n=12
                let rem = n%10; // 123 % 10 =3. 10*12=120 rem =3   12%10 10*1=10 rem =2 1%10 0.1  rem=1
                sum += rem; // 0 + 3=3 sum =3+2=5 +1=6            sum = 0,3,2,1
               n = Math.floor(n/10) // n =123 123/10 =12 n = 12/10 =1 1/10 = 0
              }
              console.log(sum)
            }
            else{
              console.log("should be +iv and more than 0 number")
            }
          }
          }

