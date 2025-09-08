// Contact Form Handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const formMessage = document.getElementById('formMessage');
  formMessage.innerText = "✅ Thank you! Your message has been sent successfully.";

  this.reset();
});