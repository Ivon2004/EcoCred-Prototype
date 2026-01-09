document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("ecoCredUser"));
  
  if (user) {
    document.getElementById("userName").textContent = `Welcome, user.name || "EcoCred User"¡;
    document.getElementById("ecoActions").textContent = {user.ecoActions || 0} Logged;
    document.getElementById("points").textContent = ${user.points || 0} pts;
  } else {
    document.getElementById("userName").textContent = "Welcome, Guest!";
  }
});
