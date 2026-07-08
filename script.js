
const localCurrency = document.getElementById("localCurrency");
const localCurrencySubmit = document.getElementById("localCurrencySubmit");
let localCurrencyResult = document.getElementById("localCurrencyResult");
const dynamicCurrencyOne = document.getElementById("dynamicCurrencyOne");
const dynamicCurrencyTwo = document.getElementById("dynamicCurrencyTwo");
const dynamicCurrencySubmit = document.getElementById("dynamicCurrencySubmit");
let dynamicCurrencyResult = document.getElementById("dynamicCurrencyResult");

localCurrencySubmit.addEventListener("click", async () => {

    let input = localCurrency.value.toLowerCase();

    localCurrency.value = "";

    if (input == "" || !isNaN(input)) {
        alert("Invalid Input !");
        return;
    }

    try {

        const response = await fetch(`https://fxapi.app/api/${input}/inr.json`);

        if (!response.ok) {
            throw new Error("Could Not Fetch Data");
        }

        let data = await response.json();

        let convert = data.rate;

        localCurrencyResult.textContent = `1 ${input.toUpperCase()} = ${convert.toFixed(2)} INR`;
    }

    catch (error) {
        console.error(error);
        alert("Not Found !");
        return;
    }

});


dynamicCurrencySubmit.addEventListener("click", async () => {

    let inputOne = dynamicCurrencyOne.value.toLowerCase();
    let inputTwo = dynamicCurrencyTwo.value.toLowerCase();

    dynamicCurrencyOne.value = "";
    dynamicCurrencyTwo.value = "";

    if (inputOne == "" || !isNaN(inputOne)) {
        alert("Invalid Input One !");
        return;
    }

    if (inputTwo == "" || !isNaN(inputTwo)) {
        alert("Invalid Input Two !");
        return;
    }

    try {
        const response = await fetch(`https://fxapi.app/api/${inputOne}/${inputTwo}.json`);

        if (!response.ok) {
            throw new Error("COULD NOT FETCH DATA !");
        }
        let data = await response.json();

        let convert = data.rate;

        dynamicCurrencyResult.textContent = `1 ${inputOne.toUpperCase()} = ${convert.toFixed(2)} ${inputTwo.toUpperCase()}`;
    }
    catch (error) {
        console.error(error);
        alert("Not Found !");
        return;
    }

});