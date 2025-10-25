function validate() {
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("pass").value.trim();
  const age = document.getElementById("age").value.trim();
  const msgBox = document.getElementById("message");

  if (email === "") {
    msgBox.innerText = "Please enter email.";
    msgBox.style.color = "red";
  } else if (pass === "") {
    msgBox.innerText = "Please enter password.";
    msgBox.style.color = "red";
  } else if (age === "") {
    msgBox.innerText = "Please enter age.";
    msgBox.style.color = "red";
  } else {
    msgBox.innerText = "Login successful!";
    msgBox.style.color = "green";
  }
}