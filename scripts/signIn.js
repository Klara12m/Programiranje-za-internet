//SIGN IN
//Regular expressions are patterns used to match character combinations in strings.
const signInButton = document.getElementById("sign-in-button");
signInButton.addEventListener("click", handleSignIn);

function handleSignIn() {
    const emailInput = document.getElementById("email-input");
    const passwordInput = document.getElementById("password-input");
    
    // Validate email using a regular expression (pattern enclosed between slashes)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
      alert("Please enter a valid email address.");
      return;
    }
    
    // Validate password using regular expressions (pattern enclosed between slashes)
    const passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/;
    if (!passwordPattern.test(passwordInput.value)) {
      alert("Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character.");
      return;
    }
    
    // Save validated data in a cookie
    document.cookie = "email=" + emailInput.value + "; path=/";
    
    window.location.href = "../pages/signedIn.html";
  }