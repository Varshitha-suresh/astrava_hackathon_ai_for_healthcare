
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { User, UserRole, MoodLog, RiskLevel } from './types';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { ForgotPassword } from './pages/ForgotPassword';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Assessment } from './pages/Assessment';
import { Chatbot } from './pages/Chatbot';
import { Therapists } from './pages/Therapists';
import { AdminDashboard } from './pages/AdminDashboard';

// Mock Auth Context
interface AuthContextType {
  user: User | null;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
  moodLogs: MoodLog[];
  addMoodLog: (log: MoodLog) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([]);

  // Load from local storage for persistence across reloads
  useEffect(() => {
    const storedUser = localStorage.getItem('mindwell_user');
    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }
    
    // Load mood logs
    const storedLogs = localStorage.getItem('mindwell_mood_logs');
    if (storedLogs) {
        setMoodLogs(JSON.parse(storedLogs));
    }
  }, []);

  const login = (email: string, role: UserRole) => {
    const name = email.split('@')[0];
    const newUser: User = {
      id: Date.now().toString(),
      name: name.charAt(0).toUpperCase() + name.slice(1), // Capitalize
      email,
      role
    };
    setUser(newUser);
    localStorage.setItem('mindwell_user', JSON.stringify(newUser));

    // CRITICAL FIX: If it's a student, save them to a "database" list so Admin can see them
    if (role === UserRole.STUDENT) {
      const storedStudents = localStorage.getItem('mindwell_all_students');
      let studentsList = storedStudents ? JSON.parse(storedStudents) : [];
      
      // Check if student already exists
      const existingIndex = studentsList.findIndex((s: any) => s.email === email);
      
      const studentData = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        lastAssessment: new Date().toISOString().split('T')[0],
        riskLevel: RiskLevel.LOW, // Default for new users
        status: 'Active'
      };

      if (existingIndex >= 0) {
        // Update existing login time/details if needed
        studentsList[existingIndex] = { ...studentsList[existingIndex], ...studentData, id: studentsList[existingIndex].id }; 
      } else {
        studentsList.push(studentData);
      }
      
      localStorage.setItem('mindwell_all_students', JSON.stringify(studentsList));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mindwell_user');
  };

  const addMoodLog = (log: MoodLog) => {
    setMoodLogs(prev => {
        const newLogs = [...prev, log];
        localStorage.setItem('mindwell_mood_logs', JSON.stringify(newLogs));
        return newLogs;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, moodLogs, addMoodLog }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

// Protected Route Component
const ProtectedRoute: React.FC<{ children: ReactNode; allowedRoles?: UserRole[] }> = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/" replace />;
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === UserRole.ADMIN ? '/admin' : '/dashboard'} replace />;
  }

  return <Layout>{children}</Layout>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login/student" element={<Login initialRole={UserRole.STUDENT} />} />
          <Route path="/login/admin" element={<Login initialRole={UserRole.ADMIN} />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Student Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={[UserRole.STUDENT]}>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/assessment" element={
            <ProtectedRoute allowedRoles={[UserRole.STUDENT]}>
              <Assessment />
            </ProtectedRoute>
          } />
           <Route path="/chat" element={
            <ProtectedRoute allowedRoles={[UserRole.STUDENT]}>
              <Chatbot />
            </ProtectedRoute>
          } />
           <Route path="/therapists" element={
            <ProtectedRoute allowedRoles={[UserRole.STUDENT]}>
              <Therapists />
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
              <AdminDashboard />
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
