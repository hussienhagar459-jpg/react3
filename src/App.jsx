import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import CreateNewPassword from './pages/CreateNewPassword';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="reset-password" element={<ResetPassword />} />
          <Route path="create-new-password" element={<CreateNewPassword />} />
          <Route path="books" element={<div className="text-center py-20">Books Page Placeholder</div>} />
          <Route path="about" element={<div className="text-center py-20">About Us Placeholder</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
