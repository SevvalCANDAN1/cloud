import { LogOut, Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  if (!token) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{ padding: '1rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }} className="glass-panel">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary)' }}>
        <Wallet />
        Expense Tracker
      </div>
      <button onClick={handleLogout} className="btn-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <LogOut size={16} /> Logout
      </button>
    </nav>
  );
};

export default Navbar;
