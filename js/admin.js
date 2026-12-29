
// ==========================================
// DSU ADMIN DASHBOARD JAVASCRIPT
// Manage Student Admission Applications
// ==========================================

// Get student records from LocalStorage
function getStudents() {
    return JSON.parse(
        localStorage.getItem("dsuStudents")
    ) || [];
}


// Save updated student records
function saveStudents(students) {
    localStorage.setItem(
        "dsuStudents",
        JSON.stringify(students)
    );

    // Automatically update dashboard
    loadDashboard();
}


function loadDashboard() {

    let students = getStudents();

    displayStudents();

    updateStatistics(students);

    // Load contact enquiries
    displayContacts();

    console.log("Dashboard data loaded successfully!");
}

// Load dashboard when page opens
document.addEventListener("DOMContentLoaded", function() {
    loadDashboard();
});




// ==========================================
// DISPLAY STUDENTS IN TABLE
// ==========================================

function displayStudents() {

    // Get all student records
    let students = getStudents();


    // Get search and filter values
    let searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    let filterValue = document
        .getElementById("statusFilter")
        .value;


    // Filter students according to search
    let filteredStudents = students.filter(function(student) {

        // Search by name, email or phone
        let matchesSearch =
            (student.fullName || "").toLowerCase().includes(searchValue) ||

            (student.email || "").toLowerCase().includes(searchValue) ||

            (student.phone || "").toLowerCase().includes(searchValue);


        // Check application status
        let matchesStatus =
            filterValue === "All" ||
            student.status === filterValue;


        return matchesSearch && matchesStatus;

    });


    // Get table body
    let table = document.getElementById("studentTable");


    // Clear previous table data
    table.innerHTML = "";


    // Display empty message if no records
    document.getElementById("emptyMessage").style.display =
        filteredStudents.length === 0 ? "block" : "none";


    // Loop through all filtered students
    filteredStudents.forEach(function(student) {

        // Create a new table row
        let row = document.createElement("tr");


        // Create table data cells safely
        function createCell(value) {

            let cell = document.createElement("td");

            cell.textContent = value || "-";

            return cell;

        }


        // Student ID
        row.appendChild(
            createCell(student.id)
        );


        // Student Name
        row.appendChild(
            createCell(student.fullName)
        );


        // Email
        row.appendChild(
            createCell(student.email)
        );


        // Phone
        row.appendChild(
            createCell(student.phone)
        );


        // Program
        row.appendChild(
            createCell(student.program)
        );


        // Submission Date
        row.appendChild(
            createCell(student.submissionDate)
        );


        // Status
        let statusCell = document.createElement("td");

        let statusLabel = document.createElement("span");

        statusLabel.className = "status " + student.status;

        statusLabel.textContent = student.status;

        statusCell.appendChild(statusLabel);

        row.appendChild(statusCell);


        // Actions
        let actionCell = document.createElement("td");


        // View button
        let viewButton = document.createElement("button");

        viewButton.textContent = "View";

        viewButton.className = "action-btn view-btn";

        viewButton.addEventListener("click", function() {

            viewStudent(student.id);

        });


        // Change status button
        let statusButton = document.createElement("button");

        statusButton.textContent = "Update";

        statusButton.className = "action-btn status-btn";

        statusButton.addEventListener("click", function() {

            updateStatus(student.id);

        });


        // Delete button
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "action-btn delete-btn";

        deleteButton.addEventListener("click", function() {

            deleteStudent(student.id);

        });


        // Add buttons to table
        actionCell.appendChild(viewButton);

        actionCell.appendChild(statusButton);

        actionCell.appendChild(deleteButton);


        row.appendChild(actionCell);


        // Add row to table
        table.appendChild(row);

    });


    // Update dashboard statistics
    updateStatistics(students);

}



// ==========================================
// DASHBOARD STATISTICS
// ==========================================

function updateStatistics(students) {

    // Total applications
    document.getElementById("totalStudents").textContent =
        students.length;


    // Count pending applications
    document.getElementById("pendingStudents").textContent =
        students.filter(student =>
            student.status === "Pending"
        ).length;


    // Count approved applications
    document.getElementById("approvedStudents").textContent =
        students.filter(student =>
            student.status === "Approved"
        ).length;


    // Count rejected applications
    document.getElementById("rejectedStudents").textContent =
        students.filter(student =>
            student.status === "Rejected"
        ).length;

}



// ==========================================
// VIEW STUDENT DETAILS
// ==========================================

function viewStudent(id) {

    let students = getStudents();


    // Find selected student
    let student = students.find(function(item) {

        return item.id === id;

    });


    if (!student) return;


    // Get details container
    let details = document.getElementById("studentDetails");

    details.innerHTML = "";


    // Fields to display
    let fields = {

        "Student ID": student.id,

        "Full Name": student.fullName,

        "Email": student.email,

        "Phone": student.phone,

        "Date of Birth": student.dateOfBirth,

        "Gender": student.gender,

        "Program": student.program,

        "Qualification": student.qualification,

        "Address": student.address,

        "Additional Information": student.message,

        "Submission Date": student.submissionDate,

        "Application Status": student.status

    };


    // Display each student field
    Object.entries(fields).forEach(function([label, value]) {

        let item = document.createElement("div");

        item.className = "detail-item";


        let heading = document.createElement("strong");

        heading.textContent = label;


        let paragraph = document.createElement("p");

        paragraph.textContent = value || "-";


        item.appendChild(heading);

        item.appendChild(paragraph);

        details.appendChild(item);

    });


    // Show modal
    document.getElementById("studentModal").style.display =
        "flex";

}



// ==========================================
// CLOSE STUDENT MODAL
// ==========================================

function closeModal() {

    document.getElementById("studentModal").style.display =
        "none";

}



// ==========================================
// UPDATE APPLICATION STATUS
// ==========================================

function updateStatus(id) {

    let students = getStudents();


    // Find student
    let student = students.find(function(item) {

        return item.id === id;

    });


    if (!student) return;


    // Ask administrator for new status
    let newStatus = prompt(
        "Enter status: Pending, Approved or Rejected",
        student.status
    );


    // Check valid status
    let validStatuses = [
        "Pending",
        "Approved",
        "Rejected"
    ];


    if (!newStatus) return;


    // Check user input
    newStatus = newStatus.trim().toLowerCase();


    let correctStatus = validStatuses.find(function(status) {

        return status.toLowerCase() === newStatus;

    });


    if (!correctStatus) {

        alert("Invalid status!");

        return;

    }


    // Update student status
    student.status = correctStatus;


    // Save updated data
    saveStudents(students);


    // Refresh dashboard
    displayStudents();

}



// ==========================================
// DELETE STUDENT APPLICATION
// ==========================================

function deleteStudent(id) {

    // Ask for confirmation
    let confirmDelete = confirm(
        "Are you sure you want to delete this application?"
    );


    if (!confirmDelete) return;


    // Get existing records
    let students = getStudents();


    // Remove selected student
    students = students.filter(function(student) {

        return student.id !== id;

    });


    // Save updated records
    saveStudents(students);


    // Refresh dashboard
    displayStudents();

}



// ==========================================
// SEARCH APPLICATIONS
// ==========================================

document.getElementById("searchInput")
    .addEventListener("input", function() {

        displayStudents();

    });



// ==========================================
// FILTER APPLICATIONS
// ==========================================

document.getElementById("statusFilter")
    .addEventListener("change", function() {

        displayStudents();

    });



// ==========================================
// EXPORT STUDENTS TO CSV
// ==========================================

function exportCSV() {

    let students = getStudents();


    if (students.length === 0) {

        alert("No student records available!");

        return;

    }


    // CSV column headings
    let headers = [

        "ID",
        "Full Name",
        "Email",
        "Phone",
        "Date of Birth",
        "Gender",
        "Program",
        "Qualification",
        "Address",
        "Message",
        "Submission Date",
        "Status"

    ];


    // Convert values safely for CSV
    function escapeCSV(value) {

        let text = String(value ?? "");

        // Double quotation marks inside CSV values
        return '"' + text.replace(/"/g, '""') + '"';

    }


    // Create CSV content
    let csv = [

        headers.map(escapeCSV).join(","),

        ...students.map(function(student) {

            return [

                student.id,
                student.fullName,
                student.email,
                student.phone,
                student.dateOfBirth,
                student.gender,
                student.program,
                student.qualification,
                student.address,
                student.message,
                student.submissionDate,
                student.status

            ].map(escapeCSV).join(",");

        })

    ].join("\n");


    // Create downloadable file
    let blob = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );


    // Generate download link
    let url = URL.createObjectURL(blob);

    let link = document.createElement("a");

    link.href = url;

    link.download = "DSU_Admission_Applications.csv";


    // Start download
    link.click();


    // Release temporary URL
    URL.revokeObjectURL(url);

}



window.addEventListener("storage", function(event) {

    if (event.key === "dsuStudents") {
        loadDashboard();
    }

});



// ==========================================
// DSU CONTACT ENQUIRY MANAGEMENT
// ==========================================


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

    // Automatically refresh contact dashboard
    displayContacts();

}


// ==========================================
// DISPLAY CONTACT ENQUIRIES
// ==========================================

function displayContacts() {

    let contacts = getContacts();

    let table = document.getElementById("contactTableBody");

    if (!table) return;


    // Get search and filter values
    let search = document.getElementById("contactSearch")
        ?.value.toLowerCase() || "";

    let filter = document.getElementById("contactStatusFilter")
        ?.value || "All";


    // Update contact statistics
    document.getElementById("totalContacts").textContent =
        contacts.length;

    document.getElementById("newContacts").textContent =
        contacts.filter(c => c.status === "New").length;

    document.getElementById("readContacts").textContent =
        contacts.filter(c => c.status === "Read").length;


    // Filter contact enquiries
    let filteredContacts = contacts.filter(contact => {

        let matchesSearch =
            (contact.name || "").toLowerCase().includes(search) ||
            (contact.email || "").toLowerCase().includes(search) ||
            (contact.subject || "").toLowerCase().includes(search);

        let matchesStatus =
            filter === "All" || contact.status === filter;

        return matchesSearch && matchesStatus;

    });


    // Clear table
    table.innerHTML = "";


    // Display empty message
    document.getElementById("contactEmptyMessage").style.display =
        filteredContacts.length === 0 ? "block" : "none";


    // Display contacts
    filteredContacts.forEach(contact => {

        let row = document.createElement("tr");


        // Create safe table cell
        function createCell(value) {

            let td = document.createElement("td");

            td.textContent = value ?? "-";

            return td;

        }


        row.appendChild(createCell(contact.id));
        row.appendChild(createCell(contact.name));
        row.appendChild(createCell(contact.email));
        row.appendChild(createCell(contact.subject));
        row.appendChild(createCell(contact.date));


        // Status
        let statusCell = document.createElement("td");

        let statusLabel = document.createElement("span");

        statusLabel.className =
            "status " + (contact.status || "New");

        statusLabel.textContent = contact.status || "New";

        statusCell.appendChild(statusLabel);

        row.appendChild(statusCell);


        // Actions
        let actionCell = document.createElement("td");


        // View button
        let viewButton = document.createElement("button");

        viewButton.textContent = "View";

        viewButton.className = "action-btn view-btn";

        viewButton.onclick = function() {

            viewContact(contact.id);

        };


        // Mark Read / New button
        let statusButton = document.createElement("button");

        statusButton.textContent =
            contact.status === "New" ? "Mark Read" : "Mark New";

        statusButton.className = "action-btn status-btn";

        statusButton.onclick = function() {

            toggleContactStatus(contact.id);

        };


        // Delete button
        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "action-btn delete-btn";

        deleteButton.onclick = function() {

            deleteContact(contact.id);

        };


        actionCell.appendChild(viewButton);
        actionCell.appendChild(statusButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });

}



// ==========================================
// VIEW CONTACT ENQUIRY DETAILS
// ==========================================

function viewContact(id) {

    let contacts = getContacts();

    let contact = contacts.find(c => c.id === id);

    if (!contact) return;


    let details = document.getElementById("contactDetails");

    details.innerHTML = "";


    // Contact information
    let fields = {

        "Enquiry ID": contact.id,

        "Full Name": contact.name,

        "Email Address": contact.email,

        "Subject": contact.subject,

        "Message": contact.message,

        "Submission Date": contact.date,

        "Status": contact.status

    };


    // Display details
    Object.entries(fields).forEach(function([label, value]) {

        let item = document.createElement("div");

        item.className = "detail-item";


        let heading = document.createElement("strong");

        heading.textContent = label;


        let paragraph = document.createElement("p");

        paragraph.textContent = value || "-";


        item.appendChild(heading);

        item.appendChild(paragraph);

        details.appendChild(item);

    });


    // Show modal
    document.getElementById("contactModal").style.display = "flex";

}



// ==========================================
// CLOSE CONTACT MODAL
// ==========================================

function closeContactModal() {

    document.getElementById("contactModal").style.display = "none";

}



// ==========================================
// CHANGE CONTACT STATUS
// ==========================================

function toggleContactStatus(id) {

    let contacts = getContacts();

    let contact = contacts.find(c => c.id === id);

    if (!contact) return;


    contact.status =
        contact.status === "New" ? "Read" : "New";


    // Save and refresh
    saveContacts(contacts);

}



// ==========================================
// DELETE CONTACT ENQUIRY
// ==========================================

function deleteContact(id) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this contact enquiry?"
    );

    if (!confirmDelete) return;


    let contacts = getContacts();

    contacts = contacts.filter(c => c.id !== id);


    // Save and refresh
    saveContacts(contacts);

}



// ==========================================
// SEARCH CONTACT ENQUIRIES
// ==========================================

document.getElementById("contactSearch")
    ?.addEventListener("input", function() {

        displayContacts();

    });



// ==========================================
// FILTER CONTACT ENQUIRIES
// ==========================================

document.getElementById("contactStatusFilter")
    ?.addEventListener("change", function() {

        displayContacts();

    });



// ==========================================
// EXPORT CONTACT ENQUIRIES TO CSV
// ==========================================

function exportContactsCSV() {

    let contacts = getContacts();

    if (contacts.length === 0) {

        alert("No contact enquiries available!");

        return;

    }


    let headers = [

        "ID",
        "Name",
        "Email",
        "Subject",
        "Message",
        "Date",
        "Status"

    ];


    function escapeCSV(value) {

        return '"' +
            String(value ?? "").replace(/"/g, '""') +
            '"';

    }


    let csv = [

        headers.map(escapeCSV).join(","),

        ...contacts.map(contact => [

            contact.id,
            contact.name,
            contact.email,
            contact.subject,
            contact.message,
            contact.date,
            contact.status

        ].map(escapeCSV).join(","))

    ].join("\n");


    let blob = new Blob(

        ["\uFEFF" + csv],

        { type: "text/csv;charset=utf-8;" }

    );


    let url = URL.createObjectURL(blob);

    let link = document.createElement("a");

    link.href = url;

    link.download = "DSU_Contact_Enquiries.csv";

    link.click();

    URL.revokeObjectURL(url);

}



// ==========================================
// AUTOMATIC CONTACT DASHBOARD UPDATES
// ==========================================

// Update dashboard when another browser tab
// submits or changes contact enquiries.

window.addEventListener("storage", function(event) {

    if (event.key === "dsuContacts") {

        displayContacts();

    }

});



// ==========================================
// INITIALIZE CONTACT DASHBOARD
// ==========================================

// Load contact enquiries when dashboard opens.

document.addEventListener("DOMContentLoaded", function() {

    displayContacts();

});
