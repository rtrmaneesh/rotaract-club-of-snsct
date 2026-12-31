import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { ClubDataProvider } from './context/ClubDataContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <ClubDataProvider>
          <App />
        </ClubDataProvider>
      </AuthProvider>
    </ErrorBoundary>
  </StrictMode>
);
