import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, googleProvider, PRIMARY_ADMIN_EMAIL } from '../firebase';

interface AuthContextValue {
  user: User | null;
  isAuthReady: boolean;
  isAdmin: boolean;
  isPrimaryAdmin: boolean;
  isCheckingRole: boolean;
  authError: string;
  signInWithGoogle: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPrimaryAdmin, setIsPrimaryAdmin] = useState(false);
  const [isCheckingRole, setIsCheckingRole] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError('');

      if (!nextUser) {
        setIsAdmin(false);
        setIsPrimaryAdmin(false);
        setIsCheckingRole(false);
        setIsAuthReady(true);
        return;
      }

      const primaryMatch =
        nextUser.emailVerified === true &&
        (nextUser.email || '').toLowerCase() === PRIMARY_ADMIN_EMAIL.toLowerCase();

      setIsPrimaryAdmin(primaryMatch);

      if (primaryMatch) {
        setIsAdmin(true);
        setIsCheckingRole(false);
        setIsAuthReady(true);
        return;
      }

      if (!nextUser.emailVerified) {
        setIsAdmin(false);
        setIsCheckingRole(false);
        setIsAuthReady(true);
        return;
      }

      setIsCheckingRole(true);
      try {
        const snap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(snap.exists());
      } catch (err) {
        console.warn('Coordinator role check skipped:', err);
        setIsAdmin(false);
      } finally {
        setIsCheckingRole(false);
        setIsAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
      return true;
    } catch (err) {
      const code =
        err && typeof err === 'object' && 'code' in err
          ? String((err as { code?: unknown }).code || '')
          : '';
      const message =
        err instanceof Error ? err.message : 'Unable to sign in with Google.';

      if (code === 'auth/popup-closed-by-user' || message.includes('popup-closed-by-user')) {
        return false;
      }

      if (
        code === 'auth/unauthorized-domain' ||
        message.includes('auth/unauthorized-domain')
      ) {
        const host =
          typeof window !== 'undefined' ? window.location.hostname : 'this domain';
        setAuthError(
          `Sign-in is blocked because "${host}" is not in Firebase Authorized domains. Open Firebase Console → Authentication → Settings → Authorized domains and add "${host}".`
        );
        return false;
      }

      if (code === 'auth/popup-blocked' || message.includes('popup-blocked')) {
        setAuthError(
          'Your browser blocked the Google sign-in popup. Please allow popups for this site and try again.'
        );
        return false;
      }

      setAuthError(message);
      return false;
    }
  }, []);

  const signOutUser = useCallback(async (): Promise<void> => {
    setAuthError('');
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign-out error:', err);
    }
  }, []);

  const clearAuthError = useCallback(() => setAuthError(''), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthReady,
        isAdmin,
        isPrimaryAdmin,
        isCheckingRole,
        authError,
        signInWithGoogle,
        signOutUser,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
