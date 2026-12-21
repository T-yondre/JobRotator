const Contactform = document.getElementById("Contactform");

Contactform.addEventListener("submit", function(event) {

    event.preventDefault();

    const firstname = document.getElementById("fname");
    const lastname = document.getElementById("lname");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    // Clear previous validation messages
    [firstname, lastname, email, message].forEach(field => {
        field.setCustomValidity("");
    });

    // Validate first name
    if (firstname.value.trim() === "") {
        firstname.setCustomValidity("Please enter your first name.");
    }

    // Validate last name
    if (lastname.value.trim() === "") {
        lastname.setCustomValidity("Please enter your last name.");
    }

    // Validate email
    if (email.value.trim() === "") {
        email.setCustomValidity("Please enter your email address.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        email.setCustomValidity("Please enter a valid email address.");
    }

    // Validate message
    if (message.value.trim() === "") {
        message.setCustomValidity("Please enter a message.");
    } else if (message.value.trim().length < 10) {
        message.setCustomValidity("Your message must contain at least 10 characters.");
    }

    // Display validation messages
    if (!Contactform.reportValidity()) {
        return;
    }

    console.log("Form validation successful!");

    //Display sucess popup
    showPopup();

    //Clear all form field
    Contactform.reset(); 
});

function showPopup(){
    document.getElementById("popUp-message").style.display ="flex"; 
}

function closePopup(){
    document.getElementById("popUp-message").style.display = "none"; 
}
