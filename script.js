const password = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const message = document.getElementById("strengthMessage");

// Requirements
const reqs = {
  len: document.getElementById("len"),
  upper: document.getElementById("upper"),
  lower: document.getElementById("lower"),
  num: document.getElementById("num"),
  special: document.getElementById("special")
};

password.addEventListener("input", () => {
  let val = password.value;
  let strength = 0;

  // Check conditions
  if (val.length >= 8) { strength++; reqs.len.textContent = "✅ At least 8 characters"; }
  else reqs.len.textContent = "❌ At least 8 characters";

  if (/[A-Z]/.test(val)) { strength++; reqs.upper.textContent = "✅ At least 1 uppercase letter"; }
  else reqs.upper.textContent = "❌ At least 1 uppercase letter";

  if (/[a-z]/.test(val)) { strength++; reqs.lower.textContent = "✅ At least 1 lowercase letter"; }
  else reqs.lower.textContent = "❌ At least 1 lowercase letter";

  if (/[0-9]/.test(val)) { strength++; reqs.num.textContent = "✅ At least 1 number"; }
  else reqs.num.textContent = "❌ At least 1 number";

  if (/[@$!%*?&]/.test(val)) { strength++; reqs.special.textContent = "✅ At least 1 special character"; }
  else reqs.special.textContent = "❌ At least 1 special character";

  // Strength levels
  switch (strength) {
    case 0:
      strengthBar.style.width = "0%";
      message.textContent = "";
      break;
    case 1:
      strengthBar.style.width = "20%";
      strengthBar.style.background = "red";
      message.textContent = "Very Weak ❌";
      break;
    case 2:
      strengthBar.style.width = "40%";
      strengthBar.style.background = "orange";
      message.textContent = "Weak ⚠️";
      break;
    case 3:
      strengthBar.style.width = "60%";
      strengthBar.style.background = "yellow";
      message.textContent = "Medium 🙂";
      break;
    case 4:
      strengthBar.style.width = "80%";
      strengthBar.style.background = "blue";
      message.textContent = "Strong 💪";
      break;
    case 5:
      strengthBar.style.width = "100%";
      strengthBar.style.background = "green";
      message.textContent = "Very Strong 🔒";
      break;
  }
});
