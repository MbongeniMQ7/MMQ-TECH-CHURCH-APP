import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc 
} from 'firebase/firestore';
import { auth, db } from '../config/firebase';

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
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        // Check if user is admin based on email or other criteria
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
    // Admin emails for The Apostolic Faith Mission of Africa
    const adminEmails = [
      'admin@afm.org.za', 
      'pastor@afm.org.za',
      'ministry@afm.org.za',
      'leadership@afm.org.za'
    ];
    setIsAdmin(adminEmails.includes(firebaseUser.email));
  };

  const createAdminAccount = async (email, password) => {
    try {
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password);
      
      // Create admin profile
      const adminProfile = {
        uid: firebaseUser.uid,
        name: 'Admin',
        email: firebaseUser.email,
        phone: '',
        location: '',
        role: 'admin',
        status: 'active',
        joinDate: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        isAdmin: true,
        emailVerified: firebaseUser.emailVerified,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'users', firebaseUser.uid), adminProfile);
      return { success: true, user: firebaseUser };
    } catch (error) {
      console.error('Admin account creation error:', error);
      return { success: false, error: error.message };
    }
  };

  const signUp = async (email, password, userData) => {
    try {
      setLoading(true);
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update display name
      if (userData.name) {
        await updateProfile(firebaseUser, {
          displayName: userData.name
        });
      }

      // Create user profile in Firestore
      const userProfile = {
        uid: firebaseUser.uid,
        name: userData.name || '',
        email: firebaseUser.email,
        phone: userData.phone || '',
        location: userData.location || '',
        role: 'member',
        status: 'active',
        joinDate: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        isAdmin: false,
        emailVerified: firebaseUser.emailVerified,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await setDoc(doc(db, 'users', firebaseUser.uid), userProfile);
      setUserProfile(userProfile);
      setIsAdmin(false);
      
      return { success: true, user: firebaseUser };
    } catch (error) {
      console.error('Sign up error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email, password) => {
    try {
      setLoading(true);
      const { user: firebaseUser } = await signInWithEmailAndPassword(auth, email, password);
      
      // Update last active time
      if (firebaseUser) {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          lastActive: new Date().toISOString()
        });
      }
      
      return { success: true, user: firebaseUser };
    } catch (error) {
      console.error('Sign in error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const adminSignIn = async (email, password) => {
    try {
      setLoading(true);
      const { user: firebaseUser } = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if user is admin
      const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
      if (userDoc.exists()) {
        const profile = userDoc.data();
        if (profile.role === 'admin' || profile.isAdmin === true) {
          // Update last active time
          await updateDoc(doc(db, 'users', firebaseUser.uid), {
            lastActive: new Date().toISOString()
          });
          setUserProfile(profile);
          return { success: true, user: firebaseUser };
        } else {
          await signOut(auth);
          return { success: false, error: 'Access denied. Admin privileges required.' };
        }
      } else {
        // Create admin profile if user exists but no profile
        const adminProfile = {
          uid: firebaseUser.uid,
          name: 'Admin',
          email: firebaseUser.email,
          phone: '',
          location: '',
          role: 'admin',
          status: 'active',
          joinDate: new Date().toISOString(),
          lastActive: new Date().toISOString(),
          isAdmin: true,
          emailVerified: firebaseUser.emailVerified,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        await setDoc(doc(db, 'users', firebaseUser.uid), adminProfile);
        setUserProfile(adminProfile);
        return { success: true, user: firebaseUser };
      }
    } catch (error) {
      console.error('Admin sign in error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (error) {
      console.error('Password reset error:', error);
      return { success: false, error: error.message };
    }
  };

  const updateUserProfile = async (updates) => {
    try {
      if (!user) throw new Error('No user signed in');
      
      // Update Firebase auth profile if name is being updated
      if (updates.name && updates.name !== user.displayName) {
        await updateProfile(user, { displayName: updates.name });
      }

      // Update Firestore profile
      const updatedProfile = {
        ...updates,
        updatedAt: new Date().toISOString()
      };

      await updateDoc(doc(db, 'users', user.uid), updatedProfile);
      
      // Update local state
      setUserProfile(prev => ({ ...prev, ...updatedProfile }));
      
      return { success: true };
    } catch (error) {
      console.error('Profile update error:', error);
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setUserProfile(null);
      setIsAdmin(false);
      return { success: true };
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    userProfile,
    loading,
    isAdmin,
    signUp,
    signIn,
    adminSignIn,
    createAdminAccount,
    resetPassword,
    updateUserProfile,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
