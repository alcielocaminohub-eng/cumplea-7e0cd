const firebaseConfig = {
  apiKey: "AIzaSyCXsESZkwJ72RrI34AxX2DrgXL4Q7SJ4UI",
  authDomain: "cumplea-7e0cd.firebaseapp.com",
  projectId: "cumplea-7e0cd",
  storageBucket: "cumplea-7e0cd.firebasestorage.app",
  messagingSenderId: "868620658600",
  appId: "1:868620658600:web:b6c5945417b6e1d96ddf9d"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();