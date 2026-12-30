
document.getElementById("myForm").onsubmit = function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var regno = document.getElementById("regno").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;
    var department = document.getElementById("department").value;
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;

    var gender = document.querySelector('input[name="gender"]:checked');

    var valid = true;

    clearMessages();

    // Name validation
    if (name.trim() === "") {
        document.getElementById("nameError").innerHTML = "Name is required";
        valid = false;
    }
    else if (name.trim().length < 3) {
        document.getElementById("nameError").innerHTML = "Minimum 3 characters";
        valid = false;
    }

    // Register number validation
    if (regno.trim() === "") {
        document.getElementById("regError").innerHTML = "Register number required";
        valid = false;
    }

    // Email validation
    if (email.trim() === "") {
        document.getElementById("emailError").innerHTML = "Email is required";
        valid = false;
    }
    else if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Enter valid email";
        valid = false;
    }

    // Mobile validation
    if (!/^[0-9]{10}$/.test(mobile)) {
        document.getElementById("mobileError").innerHTML = "Enter 10 digit number";
        valid = false;
    }

    // Department validation
    if (department === "") {
        document.getElementById("deptError").innerHTML = "Select department";
        valid = false;
    }

    // Gender validation
    if (gender === null) {
        document.getElementById("genderError").innerHTML = "Select gender";
        valid = false;
    }

    // Password validation
    if (password.length < 8) {
        document.getElementById("passError").innerHTML = "Minimum 8 characters";
        valid = false;
    }

    // Confirm password validation
    if (confirm === "") {
        document.getElementById("confirmError").innerHTML = "Confirm password";
        valid = false;
    }
    else if (password !== confirm) {
        document.getElementById("confirmError").innerHTML = "Password does not match";
        valid = false;
    }

    // Success message
    if (valid) {
        document.getElementById("success").innerHTML =
            "Registration Successful!";
    }
};


// Clear error messages
function clearMessages() {

    var errors = document.querySelectorAll("span");

    for (var i = 0; i < errors.length; i++) {
        errors[i].innerHTML = "";
    }

    document.getElementById("success").innerHTML = "";
}