
const btn = document.getElementById("hamburger");
const navList = document.getElementById("nav-list");
btn.addEventListener("click", function ()
{
navList.classList.toggle("open");
if (navList.classList.contains("open")
){
    document.querySelector(".hamburger img").src="./images/close.png"
}else{
    document.querySelector(".hamburger img").src="./images/hamburger.png"
}
});

const sections = document.querySelectorAll("div[id]");
const navLinks = document.querySelectorAll(".nav-list li a");
window.addEventListener("scroll", function(){
sections.forEach(function(section){
const rect = section.getBoundingClientRect();
const id = section.getAttribute("id");
if (rect.top <= 150  && rect.bottom >= 150){

navLinks.forEach(function(link) {
    link.classList.remove("active");
});
const activeLink = document.querySelector(".nav-list li a[href='#" + id + "']");
if (activeLink) {
    activeLink.classList.add("active");
}
}
})
    
});

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
        }
    });
    
});
const hiddenSections = document.querySelectorAll(".hidden");
hiddenSections.forEach(function(section) {
    observer.observe(section);
});

const fullName = "Odunayo Pelumi"
let displayName = ""
let index = 0
const typedName = document.getElementById("typed-name");
const timer = setInterval(function() {
    displayName = displayName + fullName[index]
    typedName.textContent = displayName
    index = index + 1
    if (index === fullName.length) {
        clearInterval(timer)
    }
}, 500);









