var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var add = function (val1, val2) { return val1 + val2; };
var subtract = function (val1, val2) { return val1 - val2; };
var multiply = function (val1, val2) { return val1 * val2; };
var divide = function (val1, val2) { return val1 / val2; };
var nthRoot = function (val1, val2) { return Math.pow(val1, (1 / val2)); };
var pow = function (val1, val2) { return Math.pow(val1, val2); };
var updateDisplay = function (val) { return val; };
var appendDisplay = function (val1, val2) { return val1 + val2; };
var doOperation = function (val1, val2, op) { return op(val1, val2); };
var calculate = function (op, val1, val2) {
    switch (op) {
        case "+":
            return doOperation(val1, val2, add);
        case "−":
            return doOperation(val1, val2, subtract);
        case "×":
            return doOperation(val1, val2, multiply);
        case "÷":
            return val2 !== 0 ? doOperation(val1, val2, divide) : NaN;
        case "ⁿ√":
            return val2 !== 0 ? doOperation(val1, val2, nthRoot) : NaN;
        case "∧":
            return doOperation(val1, val2, pow);
    }
};
var reset = function () { return ({ val: 0, op: "" }); };
var setCalc = function (calc, newCalc) { return (__assign(__assign({}, calc), newCalc)); };
var calc = reset();
var display = document.getElementById("display");
var handleNumber = function (display, text) {
    if (display.value == "0" || display.value == "NaN") {
        display.value = updateDisplay(text);
        return;
    }
    display.value = appendDisplay(display.value, text);
};
var handleClear = function (text, calc) {
    display.value = updateDisplay(text);
    calc = reset();
};
var handleOperation = function (text, display, clear) {
    if (clear === void 0) { clear = ""; }
    if (calc.op) {
        calc = setCalc(calc, { op: text });
        return;
    }
    calc = setCalc(calc, {
        val: parseFloat(display.value),
        op: text
    });
    display.value = updateDisplay(clear);
};
var handleCalculate = function (display) {
    var result = calculate(calc.op, calc.val, parseFloat(display.value));
    display.value = updateDisplay(result.toString());
    calc = setCalc(calc, __assign(__assign({}, reset()), { val: result }));
};
document.getElementsByName("number")
    .forEach(function (b) {
    return b.addEventListener("click", function () { return handleNumber(display, b.textContent); });
});
document.getElementsByName("clear")
    .forEach(function (b) {
    return b.addEventListener("click", function () { return handleClear("0", calc); });
});
document.getElementsByName("op")
    .forEach(function (b) {
    return b.addEventListener("click", function () { return handleOperation(b.textContent, display); });
});
document.getElementsByName("calculate")
    .forEach(function (b) {
    return b.addEventListener("click", function () { return handleCalculate(display); });
});
