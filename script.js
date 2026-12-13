
/* =================================
   LENAH AUMA - PROFESSIONAL PORTFOLIO
================================= */

// 1. AUTOMATICALLY DISPLAY CURRENT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 2. SMOOTH NAVIGATION

const navigationLinks = document.querySelectorAll(".navbar a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = link.getAttribute("href");

        if (targetId && targetId.startsWith("#")) {

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

    });

});


// 3. PROJECT CARD INTERACTIONS

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function(card) {

    card.addEventListener("mouseenter", function() {
        card.style.cursor = "default";
    });

});


// 4. CHECK PROFILE PHOTO

const profilePhoto = document.querySelector(".profile-photo");

if (profilePhoto) {

    profilePhoto.addEventListener("error", function() {
        console.log("Profile photo could not be loaded.");
    });

    profilePhoto.addEventListener("load", function() {
        console.log("Profile photo loaded successfully.");
    });

}


// 5. WELCOME MESSAGE

console.log("Welcome to Lenah Auma's Professional Portfolio!");


// 6. CONFIRM WEBSITE IS READY

console.log("Portfolio website is ready.");
