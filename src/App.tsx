import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { TaskView } from './components/TaskView';

// Pokety Juice imports
import { PublicLayout } from './components/public/PublicLayout';
import { Home } from './pages/public/Home';
import { PrivacyPolicy } from './pages/public/PrivacyPolicy';
import { Terms } from './pages/public/Terms';
import { RefundPolicy } from './pages/public/RefundPolicy';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* Pokety Juice Public Routes */}
            <Route path="/pokety" element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="terms-and-conditions" element={<Terms />} />
              <Route path="refund-policy" element={<RefundPolicy />} />
            </Route>

            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="folder/:folderId" element={<TaskView />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
