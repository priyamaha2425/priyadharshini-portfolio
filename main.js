
  // Mobile Menu Toggle
  const toggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  toggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Scroll Button
  function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  }

  // Contact Form
  function submitForm(event) {
    event.preventDefault();
    document.getElementById("formMessage").innerText = 
      "Thank you! Your message has been sent.";
    return false;
  }