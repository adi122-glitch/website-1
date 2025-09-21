document.addEventListener('DOMContentLoaded', () => {
    // --- Navigation Functionality ---
    const navButtons = document.querySelectorAll('.nav-button');
    const pages = document.querySelectorAll('.page-content');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all nav buttons and pages
            navButtons.forEach(btn => btn.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));

            // Add active class to the clicked button and corresponding page
            const targetPage = button.dataset.page;
            document.getElementById(targetPage + '-page').classList.add('active');
            button.classList.add('active');
        });
    });

    // --- Home Page Button Functionality ---
    const toggleButton = document.getElementById('toggleButton');
    const message = document.getElementById('message');

    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            message.classList.toggle('visible');
        });
    }

    // --- About Us Page Button Functionality ---
    const alertButton = document.getElementById('alertButton');

    if (alertButton) {
        alertButton.addEventListener('click', () => {
            const name = "Adi Shree"; // Replace with actual name
            const regNo = "240968508"; // Replace with actual registration number
            const phoneNo = "9341664899"; // Replace with actual phone number

            alert(`Name: ${name}\nRegistration No: ${regNo}\nPhone No: ${phoneNo}`);
        });
    }
});