// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCr2nwoy1oucmXdHPh-YQuogeobych-XfI",
  authDomain: "lavarapido-da25d.firebaseapp.com",
  projectId: "lavarapido-da25d",
  storageBucket: "lavarapido-da25d.firebasestorage.app",
  messagingSenderId: "861587335846",
  appId: "1:861587335846:web:d53f3855cef88d19c1e267",
  measurementId: "G-43CWTDQNQS"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
