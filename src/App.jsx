import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AuthModal } from './components/AuthModal';
import { Toast } from './components/Toast';
import { Landing } from './pages/Landing';
import { AppLayout } from './components/app/AppLayout';
import { ProtectedRoute } from './components/app/ProtectedRoute';
import { Dashboard } from './pages/app/Dashboard';
import { Practice } from './pages/app/Practice';
import { Challenges } from './pages/app/Challenges';
import { Interview } from './pages/app/Interview';
import { Notes } from './pages/app/Notes';
import { Resume } from './pages/app/Resume';
import { ProgressPage } from './pages/app/ProgressPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="practice" element={<Practice />} />
            <Route path="challenges" element={<Challenges />} />
            <Route path="interview" element={<Interview />} />
            <Route path="notes" element={<Notes />} />
            <Route path="resume" element={<Resume />} />
            <Route path="progress" element={<ProgressPage />} />
          </Route>
        </Routes>
        <AuthModal />
        <Toast />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
