import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import Layout from './components/layout/Layout.jsx';

import Login from './pages/Auth/Login.jsx';
import Signup from './pages/Auth/Signup.jsx';
import ProfileSetup from './pages/Auth/ProfileSetup.jsx';
import Dashboard from './pages/Dashboard/Dashboard.jsx';
import FoodLog from './pages/Food/FoodLog.jsx';
import Recommendations from './pages/Recommendations/Recommendations.jsx';
import Analytics from './pages/Analytics/Analytics.jsx';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/setup" element={<ProfileSetup />} />
          
          {/* Dashboard Routes with Shared Layout */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="log" element={<FoodLog />} />
            <Route path="recommendations" element={<Recommendations />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
