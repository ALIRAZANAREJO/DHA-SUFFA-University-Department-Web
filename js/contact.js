
// Get contact enquiries from LocalStorage
function getContacts() {
    return JSON.parse(
        localStorage.getItem("dsuContacts")
    ) || [];
}


// Save contact enquiries
function saveContacts(contacts) {
    localStorage.setItem(
        "dsuContacts",
        JSON.stringify(contacts)
    );
}


// Handle contact form submission
function submitContact(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get form
    const form = event.target;

    // Get form data
    const contact = {
        id: Date.now(),
        name: form.elements["full_name"].value.trim(),
        email: form.elements["email"].value.trim(),
        subject: form.elements["subject"].value.trim(),
        message: form.elements["message"].value.trim(),
        date: new Date().toLocaleString(),
        status: "New"
    };

    // Get existing enquiries
    let contacts = getContacts();

    // Add new enquiry
    contacts.push(contact);

    // Save enquiries
    saveContacts(contacts);

    // Show success message
    alert(
        "Thank you for your message! DSU will reply as soon as possible."
    );

    // Reset form
    form.reset();

    console.log("Contact enquiry saved successfully!");

}


// Connect form after HTML loads
document.addEventListener("DOMContentLoaded", function() {

    const contactForm = document.querySelector(".site-form");

    if (contactForm) {
        contactForm.addEventListener(
            "submit",
            submitContact
        );
    }

});
