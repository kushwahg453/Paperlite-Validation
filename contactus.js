document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
  
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const mobile = document.getElementById("mobile").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;
  
    if (name && email && mobile && message) {
      alert(`Thank you for contacting us, ${name}!\nWe will get back to you shortly.`);
      // Here you can send form data to the server using fetch or AJAX
    } else {
      alert("Please fill out all required fields.");
    }
  });
  