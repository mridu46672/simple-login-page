let username = "Md mridul islam";
let useremail = "abc@email.com";
let userpassword = "123456";

function validateForm() {
  let name = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
    alert("Please fill in all fields.");
    return false;
  }
  if (!email.trim().includes("@")) {
    alert("Please enter a valid email address.");
    return false;
  }
  if (password.trim().length < 6) {
    alert("Password must be at least 6 characters long.");
    return false;
  }
  if (name.trim().length < 3) {
    alert("Username must be at least 3 characters long.");
    return false;
  }
  if (!/^[A-Za-z ]+$/.test(name.trim())) {
    alert("Username can only contain letters and spaces.");
    return false;
  }
  if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email.trim())) {
    alert("Please enter a valid email address.");
    return false;
  } else {
    if (
      name.trim() === username.trim() &&
      email.trim() === useremail.trim() &&
      password.trim() === userpassword.trim()
    ) {
      alert("Login successful!");
      return true;
    } else {
      alert("Invalid username, email, or password. Please try again.");
      return false;
    }
  }
}
