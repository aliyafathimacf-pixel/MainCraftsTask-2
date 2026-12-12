
function validateForm() {

    let name = document.forms["contactForm"]["name"].value.trim();

    let email = document.forms["contactForm"]["email"].value.trim();

    if (name === "" || email === "") {
        alert("Name and Email must be filled out!");
        return false;
    }

    alert("Your form has been submitted successfully!");

    return false;
}
