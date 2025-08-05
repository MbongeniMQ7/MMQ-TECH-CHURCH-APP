import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../config/firebase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        // Check if user is admin based on email
        checkAdminStatus(firebaseUser);
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const checkAdminStatus = (firebaseUser) => {
    // Simple admin check based on email
    const adminEmails = ['admin@mmq.org', 'pastor.johnson@mmq.org'];
    setIsAdmin(adminEmails.includes(firebaseUser.email));
  };

  const signUp = async (email, password, userData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update display name
      if (userData.firstName && userData.lastName) {
        await updateProfile(userCredential.user, {
          displayName: `${userData.firstName} ${userData.lastName}`
        });
      }
      
      return { success: true, user: userCredential.user };
    } catch (error) {
      console.error('Sign up error:', error);
      throw new Error(error.message);
    }
  };

  const signIn = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCredential.user };
    } catch (error) {
      console.error('Sign in error:', error);
      throw new Error(error.message);
    }
  };

  const adminSignIn = async (email, password, adminCode) => {
    try {
      // Verify admin code first
      const validAdminCodes = ['MMQ2024', 'ADMIN123'];
      if (!validAdminCodes.includes(adminCode)) {
        throw new Error('Invalid admin code');
      }

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if email is in admin list
      const adminEmails = ['admin@mmq.org', 'pastor.johnson@mmq.org'];
      if (!adminEmails.includes(email)) {
        throw new Error('This account does not have admin privileges');
      }

      return { success: true, user: userCredential.user };
    } catch (error) {
      console.error('Admin sign in error:', error);
      throw new Error(error.message);
    }
  };

  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (error) {
      console.error('Reset password error:', error);
      throw new Error(error.message);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setIsAdmin(false);
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      throw new Error(error.message);
    }
  };

  const updateUserProfile = async (updates) => {
    try {
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, updates);
        return { success: true };
      }
      throw new Error('No user logged in');
    } catch (error) {
      console.error('Update profile error:', error);
      throw new Error(error.message);
    }
  };

  const value = {
    user,
    loading,
    isAdmin,
    signUp,
    signIn,
    adminSignIn,
    resetPassword,
    logout,
    updateUserProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext };
export default AuthContext;
