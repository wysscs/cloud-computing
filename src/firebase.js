import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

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
export const auth = getAuth(app);
export const db = getFirestore(app);
