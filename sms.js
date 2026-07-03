
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀ Light Mode";
    } else {
        themeBtn.innerHTML = "🌙 Dark Mode";
    }

});

function closeForm() {
    window.location.href = "home.html";
}


const form = document.getElementById("registerForm");


form.addEventListener("submit", function (event) {

    event.preventDefault();


    document.querySelectorAll("small").forEach(function (item) {
        item.innerHTML = "";
    });

    
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let country = document.getElementById("country").value;
    let supercar = document.getElementById("supercar").value;
    let experience = document.getElementById("experience").value;
    let address = document.getElementById("address").value.trim();

    let photo = document.getElementById("photo").files[0];
    let license = document.getElementById("license").files[0];

    let terms = document.getElementById("terms").checked;

    let valid = true;

    

    if (fullname == "") {
        document.getElementById("fullnameError").innerHTML = "Enter Full Name";
        valid = false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email == "") {
        document.getElementById("emailError").innerHTML = "Enter Email";
        valid = false;
    }
    else if (!email.match(emailPattern)) {
        document.getElementById("emailError").innerHTML = "Invalid Email";
        valid = false;
    }

    let mobilePattern = /^[0-9]{10}$/;

    if (mobile == "") {
        document.getElementById("mobileError").innerHTML = "Enter Mobile Number";
        valid = false;
    }
    else if (!mobile.match(mobilePattern)) {
        document.getElementById("mobileError").innerHTML = "Mobile must contain exactly 10 digits";
        valid = false;
    }

    if (password == "") {
        document.getElementById("passwordError").innerHTML = "Enter Password";
        valid = false;
    }

    if (confirmPassword == "") {
        document.getElementById("confirmPasswordError").innerHTML = "Confirm Password";
        valid = false;
    }
    else if (password != confirmPassword) {
        document.getElementById("confirmPasswordError").innerHTML = "Passwords do not match";
        valid = false;
    }

    
    let gender = "";

    if (document.getElementById("male").checked) {
        gender = "Male";
    }
    else if (document.getElementById("female").checked) {
        gender = "Female";
    }
    else if (document.getElementById("other").checked) {
        gender = "Other";
    }
    else {
        document.getElementById("genderError").innerHTML = "Select Gender";
        valid = false;
    }

    if (country == "") {
        document.getElementById("countryError").innerHTML = "Select Country";
        valid = false;
    }

    if (supercar == "") {
        document.getElementById("carError").innerHTML = "Select Favourite Super Car";
        valid = false;
    }

    if (experience == "") {
        document.getElementById("experienceError").innerHTML = "Select Driving Experience";
        valid = false;
    }

    if (!photo) {
        document.getElementById("photoError").innerHTML = "Upload Profile Photo";
        valid = false;
    }

    if (!license) {
        document.getElementById("licenseError").innerHTML = "Upload Driving License";
        valid = false;
    }

    if (address == "") {
        document.getElementById("addressError").innerHTML = "Enter Address";
        valid = false;
    }

    if (!terms) {
        document.getElementById("termsError").innerHTML = "Accept Terms & Conditions";
        valid = false;
    }

    if (!valid) {
        return;
    }

    
    let user = {

        fullname: fullname,
        email: email,
        mobile: mobile,
        gender: gender,
        country: country,
        supercar: supercar,
        experience: experience,
        photo: photo.name,
        license: license.name,
        address: address

    };

    
    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    form.reset();

});


document.getElementById("showBtn").addEventListener("click", function () {

    let tableBody = document.getElementById("tableBody");

    tableBody.innerHTML = "";

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.length == 0) {

        tableBody.innerHTML =
        "<tr><td colspan='7'>No Data Found</td></tr>";

        return;
    }

    users.forEach(function (user) {

        tableBody.innerHTML += `

        <tr>

            <td>${user.fullname}</td>

            <td>${user.email}</td>

            <td>${user.mobile}</td>

            <td>${user.country}</td>

            <td>${user.supercar}</td>

            <td>${user.experience}</td>

            <td>${user.address}</td>

        </tr>

        `;

    });

});


document.getElementById("clearBtn").addEventListener("click", function () {

    let result = confirm("Are you sure you want to delete all data?");

    if (result) {

        localStorage.removeItem("users");

        document.getElementById("tableBody").innerHTML =
        "<tr><td colspan='7'>No Data Found</td></tr>";

        alert("All Data Cleared");

    }

});