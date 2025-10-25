const form = document.getElementById('registerForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const responseMsg = document.getElementById('responseMsg');

// Regex same as backend
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  emailError.textContent = '';
  passwordError.textContent = '';
  responseMsg.textContent = '';

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  let valid = true;

  // Client-side validation
  if (!emailRegex.test(email)) {
    emailError.textContent = 'Invalid email format';
    valid = false;
  }

  if (!passwordRegex.test(password)) {
    passwordError.textContent = 'Must have 1 uppercase letter, 1 number, and min 6 chars';
    valid = false;
  }

  if (!valid) return;

  // If valid, send to backend
  try {
    const res = await fetch('http://localhost:5000/api/form/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.success) {
      responseMsg.textContent = data.message;
      responseMsg.className = 'success';
      form.reset();
    } else {
      responseMsg.textContent = data.message;
      responseMsg.className = 'error';
    }
  } catch (err) {
    console.error('Error:', err);
    responseMsg.textContent = 'Server error. Please try again later.';
    responseMsg.className = 'error';
  }
});
