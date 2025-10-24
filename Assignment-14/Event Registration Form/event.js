const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    message.textContent = "❌ Invalid email format.";
    return;
  }

  if (phone.length !== 10 || isNaN(phone)) {
    message.textContent = "❌ Phone number must be 10 digits.";
    return;
  }

  message.textContent = `✅ Registration successful! Welcome, ${name}.`;
  form.reset();
});
