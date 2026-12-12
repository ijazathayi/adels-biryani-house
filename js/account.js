/* =============================================
   ACCOUNT PAGE JS
   ============================================= */

// Auth Tabs
document.querySelectorAll('.auth-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById('tab-' + tab.dataset.tab);
    if (target) target.classList.add('active');
  });
});

// Toggle password visibility
document.querySelectorAll('.toggle-pass').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    const isPass = input.type === 'password';
    input.type = isPass ? 'text' : 'password';
    btn.querySelector('i').className = isPass ? 'fas fa-eye-slash' : 'fas fa-eye';
  });
});

// Password strength indicator
document.getElementById('reg-pass')?.addEventListener('input', function() {
  const val = this.value;
  const bar = document.getElementById('pass-strength');
  if (!bar) return;
  if (val.length === 0) { bar.className = 'pass-strength'; return; }
  if (val.length < 6) { bar.className = 'pass-strength weak'; return; }
  const hasUpper = /[A-Z]/.test(val);
  const hasNum = /\d/.test(val);
  const hasSpecial = /[^a-zA-Z0-9]/.test(val);
  const score = [val.length >= 8, hasUpper, hasNum, hasSpecial].filter(Boolean).length;
  if (score <= 2) bar.className = 'pass-strength medium';
  else bar.className = 'pass-strength strong';
});

// Login Form
document.getElementById('login-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('login-email')?.value.trim();
  const pass = document.getElementById('login-pass')?.value;
  const msg = document.getElementById('login-msg');

  if (!email || !pass) {
    showMsg(msg, 'Please fill in all fields.', 'error');
    return;
  }
  // Simulate login
  const btn = this.querySelector('.auth-submit-btn');
  btn.textContent = 'Logging in...';
  btn.disabled = true;
  setTimeout(() => {
    showMsg(msg, '✓ Welcome back! Logged in successfully.', 'success');
    btn.textContent = 'Log In';
    btn.disabled = false;
  }, 1200);
});

// Register Form
document.getElementById('register-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const pass = document.getElementById('reg-pass')?.value;
  const pass2 = document.getElementById('reg-pass2')?.value;
  const msg = document.getElementById('reg-msg');

  if (pass !== pass2) {
    showMsg(msg, 'Passwords do not match.', 'error');
    return;
  }
  if (pass.length < 6) {
    showMsg(msg, 'Password must be at least 6 characters.', 'error');
    return;
  }

  const btn = this.querySelector('.auth-submit-btn');
  btn.textContent = 'Creating account...';
  btn.disabled = true;
  setTimeout(() => {
    showMsg(msg, '✓ Account created! Welcome to Quality Vapes.', 'success');
    btn.textContent = 'Create Account';
    btn.disabled = false;
  }, 1200);
});

function showMsg(el, text, type) {
  if (!el) return;
  el.textContent = text;
  el.className = 'form-msg ' + type;
}
