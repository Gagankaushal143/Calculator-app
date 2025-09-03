let display = document.getElementById('display');

function appendnumber(number) {

    let parts = display.value.split(/[\+\-\*\/]/);
    
    let last = parts.pop();

    if (number == "." && last.includes(".")) return;

    if (last === "0" && number !== ".") {
        display.value = display.value.slice(0, -1) + number;
    }
    else if (last === "" && number === ".") {
        display.value += "0.";
    }
    else {
        display.value += number;
    }
}

function deleteoperator() {
    display.value = display.value.slice(0, -1);
}

function appendoperator(operator) {
    if (display.value !== '') {
        if (/[+\-*/.%]$/.test(display.value)) {
            display.value = display.value.slice(0, -1) + operator;
        }
        else {
            display.value += operator;
        }
    }

}

function cleardisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    }
    catch {
        display.value = 'error';
    }
}