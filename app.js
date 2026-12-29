
// ==========================================
// DSU ADMISSION FORM
// Save Student Information in LocalStorage
// ==========================================


// Get the admission form from HTML
const admissionForm = document.getElementById("admissionForm");


// Listen when the student submits the form
admissionForm.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();


    // Get all information entered by the student
    const formData = new FormData(admissionForm);


    // Create a student object
    const student = {

        // Generate a unique student ID
        id: Date.now(),

        fullName: formData.get("full_name"),

        email: formData.get("email"),

        phone: formData.get("phone"),

        dateOfBirth: formData.get("date_of_birth"),

        gender: formData.get("gender"),

        program: formData.get("program"),

        qualification: formData.get("qualification"),

        address: formData.get("address"),

        message: formData.get("message"),

        // Save submission date
        submissionDate: new Date().toLocaleString(),

        // Default application status
        status: "Pending"

    };


    // Get previously saved students
    // If no data exists, create an empty array
    let students = JSON.parse(
        localStorage.getItem("dsuStudents")
    ) || [];


    // Add the new student to the array
    students.push(student);


    // Save updated student data in LocalStorage
    localStorage.setItem(
        "dsuStudents",
        JSON.stringify(students)
    );


    // Show successful submission message
    alert(
        "Thank you! Your admission enquiry has been submitted successfully."
    );


    // Clear the form after submission
    admissionForm.reset();

});
