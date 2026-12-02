import "./style.css";
import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

const listEl = document.getElementById("list");
const emailEl = document.getElementById("user-email");
const titleEl = document.getElementById("new-title");
let uid = null;
let filter = "all";

// ユーザごとのコレクション: users/{uid}/todos
const todosRef = () => collection(db, "users", uid, "todos");

// 未サインインならサインインページへ
onAuthStateChanged(auth, (user) => {
  if (!user) {
    location.href = "index.html";
    return;
  }
  uid = user.uid;
  emailEl.textContent = user.email;
  loadTodos();
});

document.getElementById("signout").addEventListener("click", async () => {
  await signOut(auth);
  location.href = "index.html";
});

// フィルタに応じてクエリを作り、DBから取得しなおす
async function loadTodos() {
  let q;
  if (filter === "active") q = query(todosRef(), where("done", "==", false));
  else if (filter === "done") q = query(todosRef(), where("done", "==", true));
  else q = query(todosRef());

  const snap = await getDocs(q);
  const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  // 複合インデックス不要にするため、並べ替えはクライアント側で行う
  items.sort(
    (a, b) =>
      (a.createdAt?.toMillis?.() ?? Infinity) - (b.createdAt?.toMillis?.() ?? Infinity),
  );

  listEl.innerHTML = "";
  items.forEach((t) => listEl.appendChild(createItem(t)));
}

// TODOアイテムのHTML要素を作る
function createItem(todo) {
  const li = document.createElement("li");

  const check = document.createElement("input");
  check.type = "checkbox";
  check.checked = todo.done;

  const title = document.createElement("input");
  title.type = "text";
  title.value = todo.title;
  title.classList.toggle("done", todo.done);

  const del = document.createElement("button");
  del.className = "delete";
  del.textContent = "×";

  // チェック → DB更新
  check.addEventListener("change", async () => {
    title.classList.toggle("done", check.checked);
    await updateDoc(doc(db, "users", uid, "todos", todo.id), { done: check.checked });
  });

  // タイトル変更 → DB更新（空にした場合は元に戻す）
  title.addEventListener("change", async () => {
    const newTitle = title.value.trim();
    if (!newTitle) {
      title.value = todo.title;
      return;
    }
    todo.title = newTitle;
    await updateDoc(doc(db, "users", uid, "todos", todo.id), { title: newTitle });
  });

  // 削除 → HTMLとDBから削除
  del.addEventListener("click", async () => {
    await deleteDoc(doc(db, "users", uid, "todos", todo.id));
    li.remove();
  });

  li.append(check, title, del);
  return li;
}

// 追加 → DBに保存し、HTMLにも反映
document.getElementById("add-form").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const title = titleEl.value.trim();
  if (!title) return;
  const ref = await addDoc(todosRef(), { title, done: false, createdAt: serverTimestamp() });
  titleEl.value = "";
  // 新規アイテムは未完了なので、「完了」表示のとき以外はリストに追加
  if (filter !== "done") {
    listEl.appendChild(createItem({ id: ref.id, title, done: false }));
  }
});

// フィルタボタン
document.querySelectorAll(".filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    loadTodos();
  });
});
