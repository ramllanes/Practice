

    const InputDisplay = document.getElementById('display');

    function funcValue(value) {

        InputDisplay.value += value;
    }
    

    function ClearFields(value) {

        InputDisplay.value = '';
    }


    function Division(value) {

        InputDisplay.value += '/';
    }


    function Addition(value) {

        InputDisplay.value += '+';
    }


    function Substraction(value) {

        InputDisplay.value += '-'
    }


    function Multiply(value) {

        InputDisplay.value += '*'
    }

    function calculate() {
    try {
        display.value = eval(InputDisplay.value);
    } catch {
        display.value = "Error";
    }
}