function calculateBMI() {

  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);

  const bmiResult = document.getElementById("bmi-result");
  const bmiCategory = document.getElementById("bmi-category");
  const error = document.getElementById("error");

  error.textContent = "";
  bmiResult.textContent = "--";
  bmiCategory.textContent = "";

  if (!height || !weight) {
    error.textContent = "Please enter both height and weight.";
    return;
  }

  if (height <= 0 || weight <= 0) {
    error.textContent = "Values must be greater than zero.";
    return;
  }

  const bmi = weight / (height * height);

  bmiResult.textContent = `BMI: ${bmi.toFixed(2)}`;

  if (bmi < 18.5) {
    bmiCategory.textContent = "Underweight";
  }
  else if (bmi < 25) {
    bmiCategory.textContent = "Normal Weight";
  }
  else if (bmi < 30) {
    bmiCategory.textContent = "Overweight";
  }
  else {
    bmiCategory.textContent = "Obese";
  }
}