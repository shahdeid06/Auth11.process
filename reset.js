function showMessage(text, color = 'red') {
  const msgDiv = document.getElementById('msg');
  msgDiv.textContent = text;
  msgDiv.style.color = color;
  msgDiv.style.display = 'block';
}

const email = localStorage.getItem('resetEmail');
console.log("Email from localStorage:", email);

document.getElementById('otpForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const otp = document.getElementById('otp').value.trim();

  try {
    const res = await axios.patch('https://thetically-impressible-arla.ngrok-free.dev/auth/verify-forget-code', {
      email,
      otp
    });

    console.log("Server response (verify):", res.data);
    showMessage('OTP verified successfully!', 'green');

    document.getElementById('otpForm').style.display = 'none';
    document.getElementById('resetForm').style.display = 'flex';
    document.getElementById('formTitle').textContent = 'Reset Password';

  } catch (err) {
    console.error(err.response || err);
    showMessage(err.response?.data?.message || 'Invalid OTP');
  }
});

document.getElementById('resetForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const otp = document.getElementById('otp').value.trim();
  const password = document.getElementById('password').value.trim();
  const confirmPassword = document.getElementById('confirmPassword').value.trim();

  try {
    const res = await axios.patch('https://thetically-impressible-arla.ngrok-free.dev/auth/reset-password', {
      email,
      otp,
      password,
      confirmPassword
    });

    console.log("Server response (reset):", res.data);
    showMessage('Password reset successfully!', 'green');
    setTimeout(() => window.location.href = 'index.html', 2000);

  } catch (err) {
    console.error(err.response || err);
    showMessage(err.response?.data?.message || 'Password reset failed');
  }
});

