import './style.css';

import { initializeApp } from 'firebase/app';

import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyDntOO64XV4i-y-GqgAzuYDmzKywRw6bWY',
  authDomain: 'seika-cc-4q-011.firebaseapp.com',
  projectId: 'seika-cc-4q-011',
  storageBucket: 'seika-cc-4q-011.firebasestorage.app',
  messagingSenderId: '553622434342',
  appId: '1:553622434342:web:987641dd43243869e8ace7',
  measurementId: 'G-3FLPXKHRNN',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const formSignOut = document.getElementById('form-sign-out');

formSignOut.onsubmit = (event) => {
  event.preventDefault();

  signOut(auth)
    .then(() => {
      window.location.assign('index.html');
    })
    .catch((error) => {
      console.log('サインアウト失敗:', error.code);
    });
};

onAuthStateChanged(auth, (user) => {
  if (user != null) {
    console.log('サインイン');

    formSignOut.elements.email.value = user.email || '';
  } else {
    console.log('サインアウト');

    window.location.assign('index.html');
  }
});
