// const body = document.querySelector("body");
// body.style.backgroundColor = "red";
"use strict";

function mouseOut(id) {
  document.getElementById(id).style.backgroundColor = "white";
}

function mouseOver(id) {
  document.getElementById(id).style.backgroundColor = "lightblue";
}

function writeData(id) {
  const inputField = document.getElementById(id);
  const elementError = document.getElementById(id + "_error");
  let result = inputField.value;
  elementError.innerText = result;
  elementError.style.color = "red";
}

////////////////////////////////////////////////////
function nameValidation(id) {
  const inputField = document.getElementById(id).value.trim();
  const elementError = document.getElementById(id + "_error");
  let legalLetter = /^[A-Za-z\s\/]+$/;
  elementError.style.color = "red";
  if (inputField.length === 0) {
    elementError.inputHTML = "<img src='' alt='error'>this field is required";
  } else if (inputField.length < 4) {
    elementError.innerHTML =
      "<img src='' alt='error'>Name must be at least 3 cahracters long";
  } else if (inputField.length > 20) {
    elementError.innerHTML =
      "<img src='' alt='error'>Name must not exced 20 characters";
  } else if (!legalLetter.test(inputField)) {
    elementError.innerHtml = "<img src='' alt='error'>only letter is allowed";
  } else {
    elementError.innerHTML = "<img src='' alt='succes'>";
    elementError.style.color = "green";
  }
}
// function emailValidation(id) {
//   const inputFied = document.getElementById(id).value.trim();
//   const elementError = document.getElementById(id + "_error");
//   let legalEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
//   elementError.style.color = "red";
//   if (inputFied.length === 0) {
//     elementError.inputHTML = "<img src='' alt='error'>This Field is required";
//   } else if (!legalEmail.test(inputFied)) {
//     elementError.innerHtml = "<img src='' alt='error'>only letter is allowed";
//   }
// }
function emailValidation(id) {
  const inputField = document.getElementById(id).value.trim();
  const elementError = document.getElementById(id + "_error");
  const legalEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  elementError.style.color = "red";
  if (inputField.length === 0) {
    elementError.innerHTML =
      "<img src='' alt='Error'/> email field is required";
  } else if (!legalEmail.test(inputField)) {
    elementError.innerHTML =
      "<img src='' alt='Error'/>  email field is required";
  } else {
    elementError.innerHTML = "<i class='fa-solid fa-check'></i> success";
    elementError.style.color = "green";
  }
}

function phoneValidation(id) {
  const inputField = document.getElementById(id).value.trim();
  console.log(inputField);
  const elementError = document.getElementById(id + "_error");
  console.log(elementError);
  const legalPhone = /^(?:\+251|251|0)?(9|7)\d{8}$/;
  elementError.style.color = "red";
  if (inputField.length === 0) {
    elementError.innerHTML =
      "<img src='checked1'.gif' alt='Error'/> phone field is required";
  } else if (!legalPhone.test(inputField)) {
    elementError.innerHTML =
      "<img src='checked'.gif' alt='Error'/> phone field is required";
  } else {
    elementError.innerHTML = "<img src='checked'.gif' alt='Error'/> success";
    elementError.style.color = "green";
  }
}

function usernameValidation(id) {
  const inputField = document.getElementById(id).value.trim();
  console.log(inputField);
  const elementError = document.getElementById(id + "_error");
  console.log(elementError);
  const legalUserName = /^[a-zA-Z0-9_]{3,16}$/;
  elementError.style.color = "red";
  if (inputField.length === 0) {
    elementError.innerHTML =
      "<img src='checked1'.gif' alt='Error'/> username field is required";
  } else if (inputField.length < 8) {
    elementError.innerHTML =
      "<img src='checked1'.gif' alt='Error'/> username field is required";
  } else if (!legalUserName.test(inputField)) {
    elementError.innerHTML =
      "<img src='checked1'.gif' alt='Error'/> username field is required";
  } else {
    elementError.innerHTML = "<img src='checked'.gif' alt='Error'/> success";
    elementError.style.color = "green";
  }
}

function passwordValidation(id) {
  const inputField = document.getElementById(id).value.trim();
  console.log(inputField);
  const elementError = document.getElementById(id + "_error");
  console.log(elementError);
  const legalUserName = /^[a-zA-Z0-9_]{3,16}$/;
  elementError.style.color = "red";
  if (inputField.length === 0) {
    elementError.innerHTML =
      "<i class='fa-solid fa-x'></i> password field is required";
  } else if (inputField.length < 8) {
    elementError.innerHTML =
      "<i class='fa-solid fa-x'></i> password must be at least 8 charcater long";
  } else if (!legalUserName.test(inputField)) {
    elementError.innerHTML =
      "<i class='fa-solid fa-x'></i> password field is required";
  } else {
    elementError.innerHTML = "<i class='fa-solid fa-check'></i> success";
    elementError.style.color = "green";
  }
}

///////////////////////////
function dateValidation(id) {}

function checkButonState() {
  const btn = document.getElementById("submitBtn");
  if (
    firstnameValid &&
    lastnameValid &&
    emailValid &&
    usernameValid &&
    passwordValid &&
    confirmPasswordValid
  ) {
    btn.disabled = false;
  } else {
    btn.disabled = true;
  }
  checkButonState();
}
