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
    const adminEmails = ['admin@afmchurch.org', 'pastor@afmchurch.org'];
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

  const adminSignIn = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if email is in admin list
      const adminEmails = ['admin@afmchurch.org', 'pastor@afmchurch.org'];
      if (!adminEmails.includes(email)) {
        throw new Error('This account does not have admin privileges');
      }

      // Set admin status
      setIsAdmin(true);
      setUser(userCredential.user);

      return { success: true, user: userCredential.user };
    } catch (error) {
      console.error('Admin sign in error:', error);
      
      // Better error messages
      if (error.code === 'auth/user-not-found') {
        throw new Error('Admin account not found. Please contact system administrator.');
      } else if (error.code === 'auth/wrong-password') {
        throw new Error('Invalid password for admin account.');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email format.');
      } else {
        throw new Error(error.message);
      }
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

  const createAdminAccount = async () => {
    try {
      const adminEmail = 'admin@afmchurch.org';
      const adminPassword = 'AFM2024Admin!';
      
      const userCredential = await createUserWithEmailAndPassword(auth, adminEmail, adminPassword);
      
      // Update the admin user's display name
      await updateProfile(userCredential.user, {
        displayName: 'System Administrator'
      });

      console.log('Admin account created successfully');
      return { success: true };
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        console.log('Admin account already exists');
        return { success: true };
      } else {
        console.error('Error creating admin account:', error);
        throw new Error(error.message);
      }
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
    createAdminAccount,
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
