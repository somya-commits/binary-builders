document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  
  if (email === "demo@wattsup.com" && password === "1234") {
    
    localStorage.setItem("loggedIn", "true");
    alert("Login Successful ✅ Redirecting...");

   
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials ❌ (try demo@wattsup.com / 1234)");
  }
});
