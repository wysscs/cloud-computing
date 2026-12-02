import "./style.css";
import { auth } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";

const emailEl = document.getElementById("email");
const passEl = document.getElementById("password");
const errorEl = document.getElementById("error");

// すでにサインイン済みならTODOページへ
onAuthStateChanged(auth, (user) => {
  if (user) location.href = "todo.html";
});

function showError(e) {
  const messages = {
    "auth/invalid-credential": "メールアドレスまたはパスワードが違います。",
    "auth/invalid-email": "メールアドレスの形式が正しくありません。",
    "auth/weak-password": "パスワードは6文字以上にしてください。",
    "auth/email-already-in-use": "このメールアドレスはすでに登録されています。",
  };
  errorEl.textContent = messages[e.code] || e.message;
}

document.getElementById("form").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  errorEl.textContent = "";
  try {
    await signInWithEmailAndPassword(auth, emailEl.value, passEl.value);
  } catch (e) {
    showError(e);
  }
});

document.getElementById("signup").addEventListener("click", async () => {
  errorEl.textContent = "";
  try {
    await createUserWithEmailAndPassword(auth, emailEl.value, passEl.value);
  } catch (e) {
    showError(e);
  }
});
