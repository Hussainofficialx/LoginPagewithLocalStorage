const h2 = document.getElementById("user-login");

function loadPage() {
  const fetchUserData = localStorage.getItem("Auth-User");

  if (fetchUserData != null) {
    const dataToJson = JSON.parse(fetchUserData);
    console.log("User fetched: ", dataToJson);

    h2.innerHTML = dataToJson.user;
  } else {
    window.location.href = "login.html";
  }

}

function logout(){
  console.log("hello awais")
  localStorage.removeItem('Auth-User')
  window.location.href = "login.html";
}