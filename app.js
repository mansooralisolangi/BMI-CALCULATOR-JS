
  function calculate_BMI() {
    const height_Input = document.getElementById('height').value;
    const weight_Input = document.getElementById('weight').value;


    let height=Number(height_Input);
     let  weight=Number(weight_Input);
   
    if (!height || !weight || height <= 0 || weight <= 0) {
      result.textContent = 'Please enter valid height and weight.';
      return;
    }



      let h_M = height / 100
      let  BMI = weight / (h_M * h_M)


let result = "";

if (BMI < 18.5) {
    result = "You are underweight 🏋️‍♂️🥗";
}
else if (BMI >= 18 && BMI < 25) {
    result = "You have a normal weight 👍💪";
}
else if (BMI >= 25 && BMI < 30) {
    result = "You are overweight ⚠️🍔";
}
else if (BMI >= 30 && BMI < 35) {
    result = "You are obese (Class 1) ⚠️⚠️";
}
else if (BMI >= 35 && BMI < 40) {
    result = "You are obese (Class 2) 🔥⚠️";
}
else if (BMI >= 40) {
    result = "You are severely obese (Class 3) 🚨🚨";
}

  document.getElementById("result").innerText = result;
  
  }
