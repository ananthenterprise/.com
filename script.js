// ANANTH ENTERPRISES Website JavaScript


// Navbar color change on scroll

window.addEventListener("scroll", function() {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#081528";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
    } 
    else {
        header.style.background = "rgba(11,31,58,0.95)";
        header.style.boxShadow = "none";
    }

});




// Reveal animation while scrolling

const sections = document.querySelectorAll("section");


function revealSections() {

    const triggerPoint = window.innerHeight * 0.85;


    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;


        if(sectionTop < triggerPoint) {

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";

        }

    });

}



// Initial style for animation

sections.forEach(section => {

    if(section.id !== "home") {

        section.style.opacity = "0";
        section.style.transform = "translateY(80px)";
        section.style.transition = "all 1s ease";

    }

});




// Activate animations when scrolling

window.addEventListener("scroll", revealSections);


// Run once when page loads

revealSections();





// Smooth button click effect

const buttons = document.querySelectorAll(".btn, button");


buttons.forEach(btn => {

    btn.addEventListener("click", function(){

        this.style.transform = "scale(0.95)";

        setTimeout(() => {

            this.style.transform = "";

        }, 150);

    });

});




// Console message for developers

console.log(
    "🏗️ ANANTH ENTERPRISES Website Loaded Successfully"
);