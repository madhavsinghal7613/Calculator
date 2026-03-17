let one = document.querySelector(".one");
let two = document.querySelector(".two");
let three = document.querySelector(".three");
let four = document.querySelector(".four");
let five = document.querySelector(".five");
let six = document.querySelector(".six");
let seven = document.querySelector(".seven");
let eight = document.querySelector(".eight");
let nine = document.querySelector(".nine");
let zero = document.querySelector(".zero");
let plus = document.querySelector(".plus");
let minus = document.querySelector(".minus");
let divide = document.querySelector(".divide");
let multiply = document.querySelector(".multiply");
let equal = document.querySelector(".equal");
let clear = document.querySelector(".clear");
let deletebtn = document.querySelector(".delete");
let screen = document.querySelector(".screen");




let num1 = "";
let num2 = "";
one.addEventListener("click", () => {
    screen.innerText += "1"
});

two.addEventListener("click", () => {
    screen.innerText += "2"
});

three.addEventListener("click", () => {
    screen.innerText += "3"
});

four.addEventListener("click", () => {
    screen.innerText += "4"
});

five.addEventListener("click", () => {
    screen.innerText += "5"
});

six.addEventListener("click", () => {
    screen.innerText += "6"
});

seven.addEventListener("click", () => {
    screen.innerText += "7"
});

eight.addEventListener("click", () => {
    screen.innerText += "8"
});

nine.addEventListener("click", () => {
    screen.innerText += "9"
});

zero.addEventListener("click", () => {
    screen.innerText += "0"
});
plus.addEventListener("click", () => {
    num1 = screen.innerText;
    screen.innerText = "";
    equal.addEventListener("click", () => {
        num2 = screen.innerText;
        screen.innerText = "";
        screen.innerText = parseInt(num1) + parseInt(num2);

    });
    // num2 = screen.innerText;
    // screen.innerText = "";
});
minus.addEventListener("click", () => {
    num1 = screen.innerText;
    screen.innerText = "";
    equal.addEventListener("click", () => {
        num2 = screen.innerText;
        screen.innerText = "";
        screen.innerText = parseInt(num1) - parseInt(num2);
    });
});
divide.addEventListener("click", () => {
    num1 = screen.innerText;
    screen.innerText = "";
    equal.addEventListener("click", () => {
        num2 = screen.innerText;
        screen.innerText = "";
        screen.innerText = parseInt(num1) / parseInt(num2);
    });
});
multiply.addEventListener("click", () => {
    num1 = screen.innerText;
    screen.innerText = "";
    equal.addEventListener("click", () => {
        num2 = screen.innerText;
        screen.innerText = "";
        screen.innerText = parseInt(num1) * parseInt(num2);
    });
});
clear.addEventListener("click", () => {
    location.reload();
});
equal.addEventListener("click", () => {
    console.log(num1);
    console.log(num2);
});

deletebtn.addEventListener("click", () => {
    num1 = screen.innerText;
    screen.innerText = Math.floor(parseInt(num1) / 10);
});