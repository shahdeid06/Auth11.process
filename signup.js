function showMessage(text, color = 'red') {
  const msgDiv = document.getElementById('msg');
  msgDiv.textContent = text;
  msgDiv.style.color = color;
  msgDiv.style.display = 'block';
  setTimeout(() => { msgDiv.style.display = 'none'; }, 3000);
}

// لازم تضيفي مكتبة axios قبل أي استخدام
// <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>

const signForm = document.getElementById("signupForm");

signForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const fullName = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone-num').value.trim();
  const gender = document.getElementById('gender').value.trim();
  const password = document.getElementById('password').value.trim();
  const confirmPassword = document.getElementById('confirm-password').value.trim();

  if (!fullName || !email || !phone || !gender || !password || !confirmPassword)
    return showMessage('Please fill in all fields');
  if (password !== confirmPassword) return showMessage('Passwords do not match');

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) return showMessage('Invalid email');

  const phonePattern = /^[0-9]{10,15}$/;
  if (!phone.match(phonePattern)) return showMessage('Invalid phone number');

  try {
    const response = await axios.post('https://thetically-impressible-arla.ngrok-free.dev/auth/signup/', {
      fullName, email, phone, gender, password, confirmPassword
    });

    showMessage('Sign up successful! Check your email for OTP', 'green');
    signForm.style.display = 'none';
    document.getElementById('otpSection').style.display = 'block';

    localStorage.setItem('pendingUser', JSON.stringify({ fullName, email, phone, gender }));

  } catch (error) {
    showMessage(error.response?.data?.message || 'Something went wrong');
    console.error(error);
  }
});

document.getElementById('verifyOtpBtn').addEventListener('click', async () => {
  const otp = document.getElementById('otpInput').value.trim();
  const email = document.getElementById('email').value.trim();
  if (!otp) return showMessage('Please enter OTP');

  try {
    const response = await axios.patch('https://thetically-impressible-arla.ngrok-free.dev/auth/confirm-email', { otp, email });

    showMessage('OTP confirmed! Your account is activated', 'green');
    document.getElementById('otpSection').style.display = 'none';

    const userData = JSON.parse(localStorage.getItem('pendingUser'));
    if (userData) {
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.removeItem('pendingUser');
    }

    setTimeout(() => { window.location.href = 'index.html'; }, 2000);

  } catch (err) {
    showMessage(err.response?.data?.message || 'Invalid OTP');
    console.error(err);
  }
});
