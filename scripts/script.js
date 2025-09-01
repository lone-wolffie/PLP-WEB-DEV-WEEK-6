const button2 = document.getElementById("eventButton");

button2.onclick = function () {
    alert("Button clicked using DOM property method")
};

let button3 = document.getElementById("thirdBtn");
let output = document.getElementById("output");

button3.addEventListener("click", function () {
    output.textContent = "Button 3 clicked using addEventListener";
});

//Different Events
let input = document.getElementById("inputBox");

//keydown event
input.addEventListener("keydown", function (event) {
    console.log("You pressed this key: ", event.key);

});
// focus event
input.addEventListener("focus", function () {
    input.style.backgroundColor = "yellow";
});
//blur event
input.addEventListener("blur", function () {
    input.style.backgroundColor = "lightblue";
});

function toggleTheme() {
    document.body.classList.toggle("dark-theme")
}


//drag and Drop
let dragItem = document.getElementById("dragItem");
let dropzone = document.getElementById("dropzone");

dragItem.addEventListener("dragstart", function (event) {
    event.dataTransfer.setData("id", event.target.id);
});

dropzone.addEventListener("dragover", function (event) {
    event.preventDefault(); //allow drop
});

dropzone.addEventListener("drop", function (event) {
    event.preventDefault();
    let id = event.dataTransfer.getData("id");
    dropzone.appendChild(document.getElementById(id));
    dropzone.style.backgroundColor = "lightgreen";

});

function validateEmail(email) {
    let format = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return format.test(email);
}

function validatePassword(password) {
    // Minimum 8 characters, at least one uppercase letter, one lowercase letter, one number and one special character
    let format = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return format.test(password);
}



function validateSignUp() {
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    //not empty validation
    if(!username || !email || !password) {
        alert("All fields are required!");
        return false; // prevent form submission
    }

    if(!validateEmail(email)) {
        alert("Please enter a valid email address.");
        return false;
    }
    
    if(!validatePassword(password)) {
        alert("Password must be minimum 8 characters, at least one uppercase letter, one lowercase letter, one number and one special character");
        return false;

    }

    alert("Form submitted successfully!");
    return true; // allow form submission
}