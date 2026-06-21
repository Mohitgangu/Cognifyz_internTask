const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let isValid = true;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("phoneError").textContent = "";
    document.getElementById("successMessage").textContent = "";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const phone = document.getElementById("phone").value.trim();

    // Name Validation
    if(name === ""){
        document.getElementById("nameError").textContent =
        "Name is required";
        isValid = false;
    }

    // Email Validation
    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === ""){
        document.getElementById("emailError").textContent =
        "Email is required";
        isValid = false;
    }
    else if(!emailPattern.test(email)){
        document.getElementById("emailError").textContent =
        "Enter a valid email";
        isValid = false;
    }

    // Password Validation
    if(password === ""){
        document.getElementById("passwordError").textContent =
        "Password is required";
        isValid = false;
    }
    else if(password.length < 6){
        document.getElementById("passwordError").textContent =
        "Password must be at least 6 characters";
        isValid = false;
    }

    // Phone Validation
    const phonePattern = /^[0-9]{10}$/;

    if(phone === ""){
        document.getElementById("phoneError").textContent =
        "Phone number is required";
        isValid = false;
    }
    else if(!phonePattern.test(phone)){
        document.getElementById("phoneError").textContent =
        "Enter a valid 10-digit phone number";
        isValid = false;
    }

    if(isValid){
        document.getElementById("successMessage").textContent =
        "Form submitted successfully!";
        form.reset();
    }
});