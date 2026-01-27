import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import DocumentsPage from './pages/DocumentsPage';
import DocumentEditorPage from './pages/DocumentEditorPage';
import WorkspaceManagementPage from './pages/WorkspaceManagementPage';
import SearchPage from './pages/SearchPage';
import SettingsPage from './pages/SettingsPage';
import { useState } from 'react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? 
                <Navigate to="/dashboard" replace /> : 
                <LoginPage onLogin={() => setIsAuthenticated(true)} />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              isAuthenticated ? 
                <DashboardPage /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/documents" 
            element={
              isAuthenticated ? 
                <DocumentsPage /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/document/:id" 
            element={
              isAuthenticated ? 
                <DocumentEditorPage /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/editor" 
            element={
              isAuthenticated ? 
                <DocumentEditorPage /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/workspace" 
            element={
              isAuthenticated ? 
                <WorkspaceManagementPage /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/search" 
            element={
              isAuthenticated ? 
                <SearchPage /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route 
            path="/settings" 
            element={
              isAuthenticated ? 
                <SettingsPage /> : 
                <Navigate to="/login" replace />
            } 
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
      <Toaster position="top-right" richColors />
    </ThemeProvider>
  );
}