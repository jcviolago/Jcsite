function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill out all required fields (Name and Email) before submitting!");
        return false; 
    } else {
        alert("Thank you for contacting Shoti J's Drugstore! We will reply shortly. Don't panic, it's organic!");
        document.getElementById("contactForm").reset();
        return false;
    }
}

function addToCart() {
    alert("Item added to your organic cart!");
}