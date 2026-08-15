function setupCalculator(){
    let n1 = "";
    let n2 = "";
    let operator = null;
    let result = ""
    let justCalculated = false

    const numberButtons = document.querySelectorAll(".number");
    const operatorButtons = document.querySelectorAll(".operator");
    const equalsButton = document.querySelector(".equals");
    const clearButton = document.querySelector(".clear")
    const currentOperation = document.querySelector(".current-operation")
    const deleteButton = document.querySelector(".delete")

    function updateDisplay() {
        currentOperation.textContent = n1 + (operator ?? "") + n2 || "0"
    }

    numberButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
        const value = event.target.textContent;

        if (justCalculated) {
            n1 = ""
            n2 = ""
            operator = null
            justCalculated = false
        }

        if (operator === null) {
            n1 += Number(value);
        } else {
            n2 += Number(value);
        }

        updateDisplay()
    });
    });

    operatorButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
        const selectedOperator = event.target.textContent;

        if (n1 === "") return;

        if (justCalculated) {
            if (typeof result === "string" && result.startsWith("ERROR")) return;
            justCalculated = false
        }

        if (operator !== null && n2 === "") {
            operator = selectedOperator;
            updateDisplay()
            return;
        }

        operator = selectedOperator;
        updateDisplay()
    });
    });

    equalsButton.addEventListener("click", () => {
        if (n1 != "" && n2 != "") {
            result = operate(n1, n2, operator);
            n1 = String(result)
            n2 = ""
            operator = null
            justCalculated = true
            updateDisplay()
        } else {
            return
        }
    });

    clearButton.addEventListener("click", () => {
        n1 = ""
        n2 = ""
        operator = null
        result = ""
        justCalculated = false
        updateDisplay()
    })

    deleteButton.addEventListener("click", () => {
        if (justCalculated) {
            n1 = ""
            n2 = ""
            operator = null
            result = ""
            justCalculated = false
            updateDisplay()
            return
        }

        if (operator === null) {
            n1 = ""
        } else {
            n2 = "";
        }

        updateDisplay()
    })
}

function operate(n1, n2, operator) {
    n1 = Number(n1);
    n2 = Number(n2);

    switch (operator) {
        case '+': return n1 + n2;
        case '-': return n1 - n2;
        case '*': return n1 * n2;
        case '/':
            if (n2 != 0){
                return n1 / n2;
            } else {
                return "ERROR: Division by 0"
            }
             
        default: return "";
    }
}

setupCalculator()
