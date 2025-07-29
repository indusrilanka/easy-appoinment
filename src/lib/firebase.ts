

import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getAuth, 
  onAuthStateChanged, 
  signInWithEmailAndPassword as firebaseSignIn,
  signOut as firebaseSignOut,
  User 
} from "firebase/auth";
import { useState, useEffect } from 'react';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

// Custom hook to manage auth state
export function useAuth() {
  // Mock user for development
  const mockUser = {
    email: "test@example.com",
    uid: "12345",
  };

  return { 
    user: mockUser as User, 
    loading: false, 
    auth: null 
  };
}


// Sign in function
export const signInWithEmailAndPassword = async (email, password) => {
    // This is mocked, so we don't need the actual firebase call for now
    return Promise.resolve();
};

// Sign out function
export const signOut = async () => {
    // This is mocked
    return Promise.resolve();
};
