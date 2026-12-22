function calculate(operator) {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    var answer;

    if (document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === "") {
        document.getElementById("result").innerHTML = "Please enter both numbers.";
        return;
    }

    if (operator == "+") {
        answer = a + b;
    } else if (operator == "-") {
        answer = a - b;
    } else if (operator == "*") {
        answer = a * b;
    } else if (operator == "/") {
        if (b == 0) {
            document.getElementById("result").innerHTML = "Cannot divide by zero.";
            return;
        }
        answer = a / b;
    }
    document.getElementById("result").innerHTML = "Result: " + answer;
}
