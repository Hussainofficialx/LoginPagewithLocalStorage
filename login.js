const userEmail = document.getElementById("email");
const userPassword = document.getElementById("password");

function loginHandler() {
  const obj = {
    user: userEmail.value,
    pass: userPassword.value,
  };

  //   console.log("User: ", obj);
  console.log("You have logged in successfully!");

  // Note: Saving data in DB
  const convertDataToStr = JSON.stringify(obj);
  localStorage.setItem("Auth-User", convertDataToStr);

  userEmail.value = "";
  userPassword.value = "";

  window.location.href = "home.html";
}

function loadPage() {
  const fetchUserData = localStorage.getItem("Auth-User");

  if (fetchUserData != null) {
    window.location.href = "home.html";
  }
}