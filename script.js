const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Scroll Reveal Animation

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
},{
  threshold:0.1
});

document.querySelectorAll(
".card,.project,.experience-card,.stat-card,.section-header"
).forEach(el=>{

  el.style.opacity="0";
  el.style.transform="translateY(40px)";
  el.style.transition="all .8s ease";

  observer.observe(el);
});