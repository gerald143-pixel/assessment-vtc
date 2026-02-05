import React, { useState, useEffect } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { LoginForm } from './auth/LoginForm';
import { RegisterForm } from './auth/RegisterForm';
import { Dashboard } from './dashboard/Dashboard';
import { LoadingSpinner } from './common/LoadingSpinner';
import ErrorBoundary from './common/ErrorBoundary';

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #f5f5f5;
    line-height: 1.6;
  }

  html, body, #app {
    height: 100%;
  }
`;

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  background: #2c3e50;
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
`;

const LogoutButton = styled.button`
  background: #e74c3c;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background 0.2s;

  &:hover {
    background: #c0392b;
  }
`;

const Main = styled.main`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const AuthContainer = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
  box-sizing: border-box;
  margin: 0 1rem;

  @media (max-width: 480px) {
    padding: 1.5rem;
    margin: 0 0.5rem;
  }
`;

const AuthToggle = styled.div`
  text-align: center;
  margin-top: 1rem;
`;

const AuthLink = styled.button`
  background: none;
  border: none;
  color: #3498db;
  cursor: pointer;
  text-decoration: underline;
  font-size: 0.9rem;

  &:hover {
    color: #2980b9;
  }
`;

const AppContent: React.FC = () => {
  const { user, logout, loading } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  if (loading) {
    return (
      <AppContainer>
        <Main>
          <LoadingSpinner />
        </Main>
      </AppContainer>
    );
  }

  if (!user) {
    return (
      <AppContainer>
        <Header>
          <HeaderContent>
            <Logo>VTC Challenge</Logo>
          </HeaderContent>
        </Header>
        <Main>
          <AuthContainer>
            {authMode === 'login' ? (
              <>
                <LoginForm />
                <AuthToggle>
                  Don't have an account?{' '}
                  <AuthLink onClick={() => setAuthMode('register')}>
                    Sign up
                  </AuthLink>
                </AuthToggle>
              </>
            ) : (
              <>
                <RegisterForm />
                <AuthToggle>
                  Already have an account?{' '}
                  <AuthLink onClick={() => setAuthMode('login')}>
                    Sign in
                  </AuthLink>
                </AuthToggle>
              </>
            )}
          </AuthContainer>
        </Main>
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <Header>
        <HeaderContent>
          <Logo>VTC Challenge - Notes</Logo>
          <div>
            <span style={{ marginRight: '1rem' }}>
              Welcome, {user.firstName}!
            </span>
            <LogoutButton onClick={logout}>
              Logout
            </LogoutButton>
          </div>
        </HeaderContent>
      </Header>
      <Dashboard />
    </AppContainer>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <GlobalStyle />
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
};
