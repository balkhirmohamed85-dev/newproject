 // GET ELEMENTS
const modal = document.getElementById("loginModal");
const btn = document.querySelector(".action_btn");
const span = document.querySelector(".close");
const form = document.getElementById("loginForm");

// OPEN MODAL
btn.addEventListener("click", function(e){
    e.preventDefault();
    modal.classList.add("active");
});

// CLOSE MODAL
span.addEventListener("click", function(){
    modal.classList.remove("active");
});

// CLOSE IF CLICK OUTSIDE MODAL CONTENT
window.addEventListener("click", function(e){
    if(e.target == modal){
        modal.classList.remove("active");
    }
});

// FORM SUBMIT
form.addEventListener("submit", function(e){
    e.preventDefault();
    const fname = document.getElementById("fname").value;
    const lname = document.getElementById("lname").value;
    alert(`Bienvenue ${fname} ${lname}!`);
    modal.classList.remove("active");
});
 document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  let index = 0;

  function changeSlide() {
    slides.forEach(slide => slide.classList.remove("active")); // تمسح جميع الصور
    slides[index].classList.add("active"); // كتبين الصورة الحالية
    index = (index + 1) % slides.length;   // من بعد آخر صورة، ترجع الأولى
  }

  changeSlide();              // تعرض أول صورة مباشرة
  setInterval(changeSlide, 4000); // تبدل الصور كل 4 ثواني
});