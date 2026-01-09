javascript
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const emailInput = document.querySelector('input[placeholder="Email"]').value;
  const passwordInput = document.querySelector('input[placeholder="Password"]').value;

  const storedUser = JSON.parse(localStorage.getItem("ecoCredUser"));

  if (storedUser && emailInput === storedUser.email && passwordInput === storedUser.password) {
    alert("Login successful!");
    // Redirect to dashboard or homepage
    // window.location.href = 'dashboard.html';
  } else {
    alert("Invalid email or password.");
  }
});
