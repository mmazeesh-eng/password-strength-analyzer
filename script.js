function checkPassword() {

  let password = document.getElementById("password").value;

  let strength = 0;

  // Check length
  if(password.length >= 8){
    strength++;
  }

  // Check uppercase letter
  if(/[A-Z]/.test(password)){
    strength++;
  }

  // Check lowercase letter
  if(/[a-z]/.test(password)){
    strength++;
  }

  // Check number
  if(/[0-9]/.test(password)){
    strength++;
  }

  // Check special character
  if(/[^A-Za-z0-9]/.test(password)){
    strength++;
  }

  let result = document.getElementById("result");

  // Weak
  if(strength <= 2){
    result.innerHTML = "Weak Password";
    result.style.color = "red";
  }

  // Medium
  else if(strength <= 4){
    result.innerHTML = "Medium Password";
    result.style.color = "orange";
  }

  // Strong
  else{
    result.innerHTML = "Strong Password";
    result.style.color = "green";
  }

}