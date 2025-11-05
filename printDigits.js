// Berilgan son raqamlarini teskari chiqaring.
// Misol uchun => printDigits(154) chiqaringirilganda,
// quyidagilar ekranga chiqishi kerak =>  4 5 1

function printDigits(number) {
  console.log("number", number);
  if (number === 0) {
    console.log("if condition", number);
    console.log(0);
    return;
  }
  while (number != 0) {
    console.log("while operator", number);
    console.log(number % 10);
    number = (number / 10) | 0;
    console.log("", number / 10);

  }
}

printDigits(120);
