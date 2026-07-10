// ===========================
// MOBILE MENU
// ===========================

const menuIcon = document.querySelector(".menu-icon");
const nav = document.querySelector("nav");

menuIcon.addEventListener("click", () => {

    if(nav.style.display === "block"){
        nav.style.display = "none";
    }
    else{
        nav.style.display = "block";
    }

});


// ===========================
// CLOSE MENU AFTER CLICK
// ===========================

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if(window.innerWidth <= 768){

            nav.style.display = "none";

        }

    });

});


// ===========================
// ADD TO CART BUTTON
// ===========================

const cartButtons = document.querySelectorAll(".card button");


cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        button.innerHTML = "Added ✓";

        button.style.background = "#ffffff";


        setTimeout(() => {

            button.innerHTML = "Add to Cart";

            button.style.background = "#D4AF37";

        },2000);


    });

});


// ===========================
// FORM MESSAGE
// ===========================

const form = document.querySelector(".contact form");


form.addEventListener("submit",(e)=>{

    e.preventDefault();


    alert("Thank you! Your table reservation request has been received.");

    form.reset();


});


// ===========================
// HEADER SCROLL EFFECT
// ===========================

window.addEventListener("scroll",()=>{


    const header = document.querySelector("header");


    if(window.scrollY > 50){

        header.style.background = "#080808";

    }
    else{

        header.style.background = "rgba(0,0,0,.85)";

    }


});
// ===== Sticky Navbar =====

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});
// ===== Active Navigation =====

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });
});
// ===== Back To Top Button =====

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});