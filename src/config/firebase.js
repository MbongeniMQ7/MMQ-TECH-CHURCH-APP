// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNdG6mk-LFZdJ203tOUTlIewC1gV_7EgU",
  authDomain: "mmq-church-app.firebaseapp.com",
  projectId: "mmq-church-app",
  storageBucket: "mmq-church-app.firebasestorage.app",
  messagingSenderId: "384286151613",
  appId: "1:384286151613:web:b0ca78b67b861e16a778d4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export { auth };
export default app;
