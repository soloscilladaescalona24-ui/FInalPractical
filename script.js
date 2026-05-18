document.getElementById('logform').addEventListener('submit', function(e){
(e).preventDefault();

const nameid = document.getElementById('nameid').value.trim();
const email = document.getElementById('email').value.trim();
const password = document.getElementById('password').value.trim();
let valid = true;

document.getElementById('namerror').textContent = "";
document.getElementById('emailerror').textContent = "";
document.getElementById('passerror').textContent = "";

if(nameid === ''){
  document.getElementById('namerror').textContent = "Name is Required";
  valid = false;
}

if (email === ''){
  document.getElementById('emailerror').textContent = "Email is Required";
  valid = false;
}

if (password === ''){
  document.getElementById('passerror').textContent = "Password is Required";
  valid = false;
}else if (password.length < 6 ){
  document.getElementById('passerror').textContent = "Password must be greater than characters";
  valid = false;
}else if (password.length > 15){
  document.getElementById('passerror').textContent = "Password must be lesser than 15 characters";
  valid = false;
}


if (valid === true){
  alert('Login Success!!!');
}

})