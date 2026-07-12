const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const height = parseFloat(document.querySelector("#height").value);
    const weight = parseFloat(document.querySelector("#weight").value);
    const result = document.querySelector("#result");

    if (isNaN(height) || height <= 0) {
        result.innerHTML = "❌ Please enter a valid height.";
        return;
    }

    if (isNaN(weight) || weight <= 0) {
        result.innerHTML = "❌ Please enter a valid weight.";
        return;
    }

    const bmi = (weight / ((height * height) / 10000)).toFixed(2);

    if (bmi < 18.6) {
        result.innerHTML = `
            <h2>Your BMI: ${bmi}</h2>
            <p class="underweight">🔵 You are Underweight.</p>
        `;
    } 
    else if (bmi >= 18.6 && bmi <= 24.9) {
        result.innerHTML = `
            <h2>Your BMI: ${bmi}</h2>
            <p class="normal">🟢 You have a Normal Weight.</p>
        `;
    } 
    else {
        result.innerHTML = `
            <h2>Your BMI: ${bmi}</h2>
            <p class="overweight">🔴 You are Overweight.</p>
        `;
    }
});