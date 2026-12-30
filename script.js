function validateForm() {
    var name = document.getElementById("name").value.trim();
    var regno = document.getElementById("regno").value.trim();
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var department = document.getElementById("department").value;
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;
    var gender = document.querySelector('input[name="gender"]:checked');
    var valid = true;

    clearMessages();

    if (name === "") {
        document.getElementById("nameError").innerHTML = "Student name is required";
        valid = false;
    }
    else if (name.length < 3) {
        document.getElementById("nameError").innerHTML = "Name must contain at least 3 characters";
        valid = false;
    }

    if (regno === "") {
        document.getElementById("regError").innerHTML = "Register number is required";
        valid = false;
    }

    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email address is required";
        valid = false;
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailError").innerHTML = "Enter a valid email address";
        valid = false;
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        document.getElementById("mobileError").innerHTML = "Mobile number must contain exactly 10 digits";
        valid = false;
    }

    if (department === "") {
        document.getElementById("deptError").innerHTML = "Please select your department";
        valid = false;
    }

    if (gender === null) {
        document.getElementById("genderError").innerHTML = "Please select your gender";
        valid = false;
    }

    if (password.length < 8) {
        document.getElementById("passError").innerHTML = "Password must contain at least 8 characters";
        valid = false;
    }

    if (confirm === "") {
        document.getElementById("confirmError").innerHTML = "Please confirm your password";
        valid = false;
    }
    else if (password !== confirm) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match";
        valid = false;
    }

    if (valid) {
        document.getElementById("success").innerHTML = "Registration Successful!";
    }

    return false;
}

function clearMessages() {
    var errors = document.querySelectorAll(".error");

    for (var i = 0; i < errors.length; i++) {
        errors[i].innerHTML = "";
    }

    document.getElementById("success").innerHTML = "";
}
