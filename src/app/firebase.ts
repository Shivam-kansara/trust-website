
import { initializeApp } from 'firebase/app';

import { getFirestore } from 'firebase/firestore';

import { getStorage } from 'firebase/storage';


const firebaseConfig = {

  apiKey: "AIzaSyDYcDIMr1f6Hm76fUKyoDp6481dvgFhd0E",

  authDomain: "trust-website-3ec14.firebaseapp.com",

  projectId: "trust-website-3ec14",

  storageBucket: "trust-website-3ec14.firebasestorage.app",

  messagingSenderId: "293249309782",

  appId: "1:293249309782:web:65f2871f7edfe9d5582ff7",

  measurementId: "G-BXHYJCSC48"

};


const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);

export const storage = getStorage(app);

