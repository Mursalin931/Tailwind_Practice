
const showNav = document.querySelector(".show")
const navbar = document.querySelector(".navshow")
const nav = document.querySelector(".navbar")

showNav.addEventListener("click", showNavbar)

function showNavbar() {
    if (navbar.classList.contains("hidden")) {
        navbar.classList.remove("hidden")
    } else {
        navbar.classList.add("hidden")
    }
}

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.classList.add("md:h-[50px]");
    } else {
        nav.classList.remove("md:h-[50px]");
    }
})