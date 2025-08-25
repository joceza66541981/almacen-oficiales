import { onAuthStateChanged, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { auth } from "./firebase-init.js";

onAuthStateChanged(auth, (user) => {
  const path = window.location.pathname;
  if (!user && !path.includes("login.html")) {
    window.location.href = "login.html";
  } else if (user && path.includes("login.html")) {
    window.location.href = "index.html";
  }
});

window.login = () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "index.html";
    })
    .catch((err) => {
      error.style.display = "block";
      error.textContent = "Error: " + err.message;
    });
};

window.logout = () => {
  auth.signOut().then(() => {
    window.location.href = "login.html";
  });
};