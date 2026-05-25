function calculateBMI() {

  // Get input values
  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);

  // Get result elements
  const bmiResult = document.getElementById("bmi-result");
  const bmiCategory = document.getElementById("bmi-category");
  const error = document.getElementById("error");

  // Reset previous output
  error.textContent = "";
  bmiResult.textContent = "--";
  bmiCategory.textContent = "";

  // Validate empty inputs
  if (!height || !weight) {
    error.textContent = "Please enter both values.";
    return;
  }

  // Validate negative values
  if (height <= 0 || weight <= 0) {
    error.textContent = "Values must be positive.";
    return;
  }

  // Calculate BMI
  const bmi = weight / (height * height);

  // Display BMI
  bmiResult.textContent = `BMI: ${bmi.toFixed(2)}`;

  // Determine category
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