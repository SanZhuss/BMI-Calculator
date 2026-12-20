
const form = document.getElementById('bmi-form');
const message = document.getElementById('message');
const resultBox = document.getElementById('result');
const bmiValue = document.getElementById('bmi-value');
const bmiCategory = document.getElementById('bmi-category');

form.addEventListener('submit', async (event) => {

    event.preventDefault();

    message.textContent = '';
    message.className = 'message';
    resultBox.className = 'result hidden';

    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;

    try {
        const response = await fetch('/calculate-bmi', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ weight, height })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.error || 'Something went wrong.';
            message.classList.add('error-message');
            return;
        }

        bmiValue.textContent = data.bmi.toFixed(2);
        bmiCategory.textContent = data.category;

        resultBox.className = 'result ' + getCategoryClass(data.category);
    } catch (error) {
        message.textContent = 'Could not connect to the server. Please try again.';
        message.classList.add('error-message');
    }
});


function getCategoryClass(category) {
    if (category === 'Underweight') return 'underweight';
    if (category === 'Normal weight') return 'normal';
    if (category === 'Overweight') return 'overweight';
    return 'obese';
}
