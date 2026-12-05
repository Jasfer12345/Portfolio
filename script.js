
/* ==========================================
   PORTFOLIO NAVIGATION SYSTEM
========================================== */

// Get all portfolio sections
const sections = document.querySelectorAll(".page-section");

// Get all navigation links
const navLinks = document.querySelectorAll(".nav-links a");


// ==========================================
// SHOW SELECTED SECTION
// ==========================================

function showSection(sectionId) {

    // Hide all sections
    sections.forEach(section => {
        section.classList.remove("active");
    });

    // Remove active navigation style
    navLinks.forEach(link => {
        link.classList.remove("active-link");
    });

    // Find selected section
    const selectedSection = document.getElementById(sectionId);

    // Display selected section
    if (selectedSection &&
        selectedSection.classList.contains("page-section")) {

        selectedSection.classList.add("active");

    } else {
        document.getElementById("home").classList.add("active");
        sectionId = "home";
    }

    // Highlight selected navigation link
    const selectedLink = document.querySelector(
        `.nav-links a[href="#${sectionId}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active-link");
    }

    // Update website URL
    history.replaceState(null, "", "#" + sectionId);

}


// ==========================================
// NAVIGATION CLICK EVENTS
// ==========================================

navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        // Get section ID
        const sectionId = this.getAttribute("href").substring(1);

        // Display selected section
        showSection(sectionId);

    });

});


// ==========================================
// LOAD SECTION FROM URL
// ==========================================

window.addEventListener("DOMContentLoaded", function() {

    const sectionId = window.location.hash.substring(1);

    if (sectionId &&
        document.getElementById(sectionId)?.classList.contains("page-section")) {

        showSection(sectionId);

    } else {

        showSection("home");

    }

});


// ==========================================
// BROWSER BACK AND FORWARD SUPPORT
// ==========================================

window.addEventListener("popstate", function() {

    const sectionId = window.location.hash.substring(1);

    if (sectionId) {
        showSection(sectionId);
    } else {
        showSection("home");
    }

});


// ==========================================
// WELCOME MESSAGE
// ==========================================

console.log("Welcome to Dhan Jasfer's Portfolio!");
console.log("Portfolio website successfully loaded.");
