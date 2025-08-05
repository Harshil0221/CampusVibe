document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("book-event-form");
  
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      submitButton.textContent = "Processing...";

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          alert("Registration submitted successfully!");
          form.reset();
          window.location.href = "index.html"; // Redirect to events page
        } else {
          throw new Error('Failed to submit form');
        }
      } catch (error) {
        console.error('Error:', error);
        alert("Registration failed. Please try again later.");
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Registration";
      }
    });
  }
});
