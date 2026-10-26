
const a = document.querySelector(".number1");
const b = document.querySelector(".number2");
const display = document.getElementById("display");

// Basic arithmetic functions
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

// Display results consistently
function showResult(element, result) {
    if (Number.isNaN(result) || !Number.isFinite(result)) {
        element.textContent = "Invalid calculation";
    } else {
        element.textContent = `Result: ${Number(result.toPrecision(12))}`;
    }
}

// Basic calculator
function calculate(operation) {
    if (a.value.trim() === "" || b.value.trim() === "") {
        display.textContent = "Enter both numbers first";
        return;
    }

    const first = Number(a.value);
    const second = Number(b.value);

    if (operation === divide && second === 0) {
        display.textContent = "Cannot divide by zero";
        return;
    }

    showResult(display, operation(first, second));
}

document.querySelector(".add").addEventListener("click", () => calculate(add));
document.querySelector(".subtract").addEventListener("click", () => calculate(subtract));
document.querySelector(".multiply").addEventListener("click", () => calculate(multiply));
document.querySelector(".divide").addEventListener("click", () => calculate(divide));

// Three-dot menu
const menuButton = document.getElementById("menuButton");
const submenu = document.getElementById("submenu");

const modes = {
    basic: document.getElementById("basicMode"),
    scientific: document.getElementById("scientificMode"),
    unit: document.getElementById("unitMode"),
    currency: document.getElementById("currencyMode")
};

menuButton.addEventListener("click", (event) => {
    event.stopPropagation();

    submenu.classList.toggle("hidden");

    menuButton.setAttribute(
        "aria-expanded",
        String(!submenu.classList.contains("hidden"))
    );
});

submenu.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
        const selectedMode = button.dataset.mode;

        Object.entries(modes).forEach(([name, section]) => {
            section.classList.toggle("hidden", name !== selectedMode);
        });

        submenu.classList.add("hidden");
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// Close menu when clicking outside
document.addEventListener("click", (event) => {
    if (!event.target.closest(".menu-container")) {
        submenu.classList.add("hidden");
        menuButton.setAttribute("aria-expanded", "false");
    }
});

// Scientific calculator
const scientificNumber = document.getElementById("scientificNumber");
const scientificDisplay = document.getElementById("scientificDisplay");

const scientificFunctions = {
    sqrt: x => Math.sqrt(x),
    square: x => x ** 2,
    sin: x => Math.sin(x * Math.PI / 180),
    cos: x => Math.cos(x * Math.PI / 180),
    tan: x => Math.tan(x * Math.PI / 180),
    log: x => Math.log10(x),
    ln: x => Math.log(x),
    abs: x => Math.abs(x)
};

document.querySelectorAll("[data-science]").forEach((button) => {
    button.addEventListener("click", () => {
        if (scientificNumber.value.trim() === "") {
            scientificDisplay.textContent = "Enter a number first";
            return;
        }

        const x = Number(scientificNumber.value);
        const operation = button.dataset.science;

        // Tangent is undefined at 90 + 180k degrees.
        if (
            operation === "tan" &&
            Math.abs(Math.cos(x * Math.PI / 180)) < 1e-12
        ) {
            scientificDisplay.textContent = "Tangent is undefined";
            return;
        }

        showResult(scientificDisplay, scientificFunctions[operation](x));
    });
});

// Exponentiation: x raised to y
document.getElementById("powerButton").addEventListener("click", () => {
    const yInput = document.getElementById("powerNumber");

    if (
        scientificNumber.value.trim() === "" ||
        yInput.value.trim() === ""
    ) {
        scientificDisplay.textContent = "Enter both numbers";
        return;
    }

    const x = Number(scientificNumber.value);
    const y = Number(yInput.value);

    showResult(scientificDisplay, x ** y);
});

// Unit conversion
const unitType = document.getElementById("unitType");
const unitFrom = document.getElementById("unitFrom");
const unitTo = document.getElementById("unitTo");
const unitValue = document.getElementById("unitValue");
const unitDisplay = document.getElementById("unitDisplay");

// Length and weight values are converted to a common base unit.
// Temperature uses separate formulas.
const unitOptions = {
    length: {
        m: 1,
        km: 1000,
        cm: 0.01,
        mm: 0.001,
        ft: 0.3048,
        in: 0.0254,
        mi: 1609.344
    },
    weight: {
        kg: 1,
        g: 0.001,
        mg: 0.000001,
        lb: 0.45359237,
        oz: 0.028349523125
    },
    temperature: {
        C: 1,
        F: 1,
        K: 1
    }
};

function populateUnits() {
    const options = Object.keys(unitOptions[unitType.value]);

    unitFrom.replaceChildren();
    unitTo.replaceChildren();

    options.forEach((unit) => {
        unitFrom.add(new Option(unit, unit));
        unitTo.add(new Option(unit, unit));
    });

    if (unitType.value === "length") {
        unitFrom.value = "m";
        unitTo.value = "km";
    } else if (unitType.value === "weight") {
        unitFrom.value = "kg";
        unitTo.value = "g";
    } else {
        unitFrom.value = "C";
        unitTo.value = "F";
    }
}

unitType.addEventListener("change", populateUnits);

function convertTemperature(value, from, to) {
    // Convert the input to Celsius first.
    let celsius;

    if (from === "C") celsius = value;
    else if (from === "F") celsius = (value - 32) * 5 / 9;
    else celsius = value - 273.15;

    // Convert Celsius to the requested unit.
    if (to === "C") return celsius;
    if (to === "F") return celsius * 9 / 5 + 32;
    return celsius + 273.15;
}

document.getElementById("convertUnit").addEventListener("click", () => {
    if (unitValue.value.trim() === "") {
        unitDisplay.textContent = "Enter a value first";
        return;
    }

    const value = Number(unitValue.value);
    const from = unitFrom.value;
    const to = unitTo.value;
    let result;

    if (unitType.value === "temperature") {
        result = convertTemperature(value, from, to);
    } else {
        result = value *
            unitOptions[unitType.value][from] /
            unitOptions[unitType.value][to];
    }

    if (unitType.value === "temperature" && value < -273.15 &&
        from === "C") {
        unitDisplay.textContent = "Below absolute zero";
        return;
    }

    if (unitType.value === "temperature" && from === "K" && value < 0) {
        unitDisplay.textContent = "Temperature cannot be below 0 K";
        return;
    }

    if (!Number.isFinite(result)) {
        unitDisplay.textContent = "Invalid conversion";
        return;
    }

    unitDisplay.textContent =
        `${value} ${from} = ${Number(result.toPrecision(10))} ${to}`;
});

populateUnits();

// Currency conversion
// Illustrative rates: units of each currency per 1 USD.
// Replace these with current rates for real-world transactions.
const exchangeRates = {
    USD: 1,
    PKR: 278,
    EUR: 0.92,
    GBP: 0.79,
    INR: 83,
    AED: 3.67
};

document.getElementById("convertCurrency").addEventListener("click", () => {
    const amountInput = document.getElementById("currencyValue");
    const currencyDisplay = document.getElementById("currencyDisplay");

    if (amountInput.value.trim() === "") {
        currencyDisplay.textContent = "Enter an amount first";
        return;
    }

    const amount = Number(amountInput.value);
    const from = document.getElementById("currencyFrom").value;
    const to = document.getElementById("currencyTo").value;

    if (amount < 0) {
        currencyDisplay.textContent = "Enter a non-negative amount";
        return;
    }

    // Convert to USD, then to the target currency.
    const result = amount / exchangeRates[from] * exchangeRates[to];

    currencyDisplay.textContent =
        `${amount} ${from} = ${Number(result.toFixed(4))} ${to}`;
});
