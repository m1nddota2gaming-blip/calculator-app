const firstNumberInput = document.getElementById("firstNumber");
const secondNumberInput = document.getElementById("secondNumber");
const result = document.getElementById("result");

const sumButton = document.getElementById("sumButton");
const differenceButton = document.getElementById("differenceButton");
const productButton = document.getElementById("productButton");
const divisionButton = document.getElementById("divisionButton");

function getNumbers() {
    const firstNumber = Number(firstNumberInput.value);
    const secondNumber = Number(secondNumberInput.value);

    if (
        firstNumberInput.value.trim() === "" ||
        secondNumberInput.value.trim() === "" ||
        Number.isNaN(firstNumber) ||
        Number.isNaN(secondNumber)
    ) {
        return null;
    }

    return {
        firstNumber: firstNumber,
        secondNumber: secondNumber,
    };
}

function showResult(value) {
    result.classList.remove("result-error");
    result.textContent = value;
}

function showError(message) {
    result.classList.add("result-error");
    result.textContent = message;
}

function sum(firstNumber, secondNumber) {
    return firstNumber + secondNumber;
}

function difference(firstNumber, secondNumber) {
    return firstNumber - secondNumber;
}

function product(firstNumber, secondNumber) {
    return firstNumber * secondNumber;
}

function division(firstNumber, secondNumber) {
    return firstNumber / secondNumber;
}

function calculate(operation) {
    const numbers = getNumbers();

    if (numbers === null) {
        showError("Ошибка: введите два числа.");
        return;
    }

    if (operation === division && numbers.secondNumber === 0) {
        showError("Ошибка: деление на ноль невозможно.");
        return;
    }

    showResult(operation(numbers.firstNumber, numbers.secondNumber));
}

sumButton.addEventListener("click", function () {
    calculate(sum);
});

differenceButton.addEventListener("click", function () {
    calculate(difference);
});

productButton.addEventListener("click", function () {
    calculate(product);
});

divisionButton.addEventListener("click", function () {
    calculate(division);
});
