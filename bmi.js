function calculateBMI(weight, height) {
    weight = parseFloat(weight);
    height = parseFloat(height);

    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return {
            status: 400,
            result: 'Invalid input. Please enter valid weight and height.',
            category: 'invalid'
        };
    }

    const bmi = weight / (height * height);

    if (!Number.isFinite(bmi)) {
        return {
            status: 400,
            result: 'Invalid input. Please enter valid weight and height.',
            category: 'invalid'
        };
    }

    let result;
    let category;

    if (bmi < 18.5) {
        result = `Your BMI is ${bmi.toFixed(2)}. You are underweight.`;
        category = 'underweight';
    } else if (bmi < 25) {
        result = `Your BMI is ${bmi.toFixed(2)}. You have a normal weight.`;
        category = 'normal';
    } else if (bmi < 30) {
        result = `Your BMI is ${bmi.toFixed(2)}. You are overweight.`;
        category = 'overweight';
    } else {
        result = `Your BMI is ${bmi.toFixed(2)}. You are obese.`;
        category = 'obese';
    }

    return {
        status: 200,
        result: result,
        category: category
    };
}

module.exports = calculateBMI;
