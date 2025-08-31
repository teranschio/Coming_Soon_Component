const emailId = document.getElementById("email");
const button = document.querySelector("button");
const error = document.querySelector("small");
const errorIcon = document.querySelector(".error-icon");
const regex = /^[^\s\@]+\@[^\s\.]+\.[a-z]+$/gi;

button.addEventListener("click", (event) => {
  let emailValue = emailId.value;
  if (emailValue.trim() === "") {
    alert("Please provide your email ID then submit the button!!...");
  }

  if (regex.test(emailValue)) {
    alert("Thank you. We will contact you for further updates!!...");
    if (error.style.visibility === "visible") {
      error.style.visibility = "hidden";
    }
    if (errorIcon.style.display === "block") {
      errorIcon.style.display = "none";
    }
  } else {
    error.style.visibility = "visible";
    errorIcon.style.display = "block";
  }
});
