
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// Contact Form Validation

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = form.querySelector('input[type="text"]').value;
  const email = form.querySelector('input[type="email"]').value;

  if (name.trim() === "" || email.trim() === "") {
    alert("Please fill all required fields.");
    return;
  }

  alert("Thank you! Your message has been submitted.");

  form.reset();
});



const cards = document.querySelectorAll(".card, .teacher, .event");

function reveal() {
  cards.forEach((card) => {
    const windowHeight = window.innerHeight;

    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < windowHeight - 100) {
      card.style.opacity = "1";

      card.style.transform = "translateY(0)";
    }
  });
}

cards.forEach((card) => {
  card.style.opacity = "0";

  card.style.transform = "translateY(50px)";

  card.style.transition = ".8s";
});

window.addEventListener("scroll", reveal);

reveal();



const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "30px";
topBtn.style.right = "30px";
topBtn.style.padding = "12px 18px";
topBtn.style.fontSize = "20px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#0b3d91";
topBtn.style.color = "white";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});


// Welcome Message


window.onload = function () {
  console.log("Welcome to ABC College Website");

  function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
  }
};
