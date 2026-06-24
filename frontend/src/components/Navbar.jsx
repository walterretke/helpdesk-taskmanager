import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.brand}>
        <span className={styles.logo}>⚡</span>
        <span className={styles.title}>HelpDesk</span>
      </div>
      <div className={styles.right}>
        <div className={styles.userInfo}>
          <span className={styles.username}>{user?.username}</span>
          <span className={styles.role}>{user?.role === 'ATENDENTE' ? 'Atendente' : 'Cliente'}</span>
        </div>
        <button className={styles.logoutBtn} onClick={handleLogout} id="btn-logout">
          Sair
        </button>
      </div>
    </header>
  );
}
