// Contact Sidebar Toggle Function
function toggleContact() {
    const sidebar = document.getElementById('contactSidebar');
    const overlay = document.getElementById('contactOverlay');
    
    // Check if the sidebar is currently hidden off-screen
    if (sidebar.classList.contains('translate-x-full')) {
        // Open the sidebar
        sidebar.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
    } else {
        // Close the sidebar
        sidebar.classList.add('translate-x-full');
        overlay.classList.add('hidden');
    }
}

// Typewriter Effect Variables
const words = ["Web Developer", "UI Designer", "IT Student"];
let i = 0;
let isDeleting = false;
let wordIndex = 0;
const speed = 100; // Speed of typing
const pause = 2000; // Pause at the end of a word

// Typewriter Logic Function
function typeWriter() {
    const currentWord = words[wordIndex];
    const textElement = document.getElementById("typewriter");
    
    if (isDeleting) {
        // Remove a character
        textElement.textContent = currentWord.substring(0, i - 1);
        i--;
    } else {
        // Add a character
        textElement.textContent = currentWord.substring(0, i + 1);
        i++;
    }

    // Set typing speed (faster when deleting)
    let typeSpeed = speed;
    if (isDeleting) { typeSpeed /= 2; }

    // Logic to switch between typing, pausing, and deleting
    if (!isDeleting && i === currentWord.length) {
        // Word is finished, pause before deleting
        typeSpeed = pause;
        isDeleting = true;
    } else if (isDeleting && i === 0) {
        // Word is fully deleted, move to the next word
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Slight pause before starting new word
    }

    // Call the function recursively
    setTimeout(typeWriter, typeSpeed);
}

// Initialize the typing effect when the document is fully loaded
document.addEventListener("DOMContentLoaded", function() {
    setTimeout(typeWriter, 1000);
});