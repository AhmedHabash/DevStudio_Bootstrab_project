let loginbtn = document.querySelector(".login");
loginbtn.addEventListener("click", showAlert);

function showAlert() {
  let divAlert = document.getElementById("alert-container");
  divAlert.innerHTML = `

  <div class="alert alert-danger alert-dismissible fade show">
    <form action='./test.html' >
    <input type="text" name="user" placeholder="User Name">
    <input type="password" name="pass" placeholder="Password">
    <input type="submit" name="submit" value="Login">
    
    </form>
    <button type="button" class=" btn-close" data-bs-dismiss="alert"></button>
  </div>

`;
  let submit = document.querySelectorAll("#alert-container input");

  submit[2].addEventListener("click", function (e) {
    let validuser = submit[0].value.length >= 3;
    let validpass = submit[1].value !== "";

    if (!(validuser && validpass)) {
      alert("Enter a valid username or password!");
      e.preventDefault();
    }
  });
} // show alert



let msginput = document.querySelector(".form2 .sub");
let inps = document.querySelectorAll(".form2 input");
let aria = document.querySelector(".form2 textarea");
let form = document.querySelector('.form')
console.log(msginput);

msginput.addEventListener("click", function (e) {
  let validUser = inps[0].value.length >= 4;
  let ariavalid = aria.value.length >= 10;

  if (!(validUser && ariavalid)) {
    e.preventDefault();
    alert("check your user or msg");
  }
});
