document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const status = document.getElementById("contactStatus");
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const subject = document.getElementById("contactSubject").value.trim();
  const message = document.getElementById("contactMessage").value.trim();
  if (!name || !email || !subject || !message) {
    status.className = "status error";
    status.textContent = "Please complete every field.";
    return;
  }
  status.className = "status success";
  status.textContent = "Your form is valid. Demo mode: no message has been sent.";
  event.target.reset();
});
