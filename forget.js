function showMessage(text, color = 'red') {
  const msgDiv = document.getElementById('msg');
  msgDiv.textContent = text;
  msgDiv.style.color = color;
  msgDiv.style.display = 'block';
}

document.getElementById("forgotForm").addEventListener('submit', async function (e) {
  e.preventDefault();

  const email = document.getElementById('forgotEmail').value.trim();

  try {
    const response = await axios.patch(
      'https://thetically-impressible-arla.ngrok-free.dev/auth/forgot-password',
      { email },
      { headers: { 'Content-Type': 'application/json' } }
    );
    showMessage('OTP sent to your email', 'green');

    localStorage.setItem('resetEmail', email);
    window.location.href = 'reset.html';
  } catch (error) {
    const msg = error.response?.data?.message || 'Email not found or failed to send OTP';
    showMessage(msg);
  }
});
