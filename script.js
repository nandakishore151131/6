function calculate(operation) {

    let num1 = Number(
        document.getElementById("num1").value
    );

    let num2 = Number(
        document.getElementById("num2").value
    );

    let result;

    if (operation === "add") {
        result = num1 + num2;
    }

    else if (operation === "sub") {
        result = num1 - num2;
    }

    else if (operation === "mul") {
        result = num1 * num2;
    }

    else if (operation === "div") {

        if (num2 === 0) {
            document.getElementById("result").innerHTML =
                "Cannot divide by zero";
            return;
        }

        result = num1 / num2;
    }

    document.getElementById("result").innerHTML =
        "Result = " + result;
}