import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import styles from './LoginPage.module.css';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.username.trim()) next.username = 'Usuário é obrigatório';
    if (!form.password.trim()) next.password = 'Senha é obrigatória';
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate('/chamados');
    } catch {
      setApiError('Credenciais inválidas. Verifique usuário e senha.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.glow} />
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.icon}>⚡</span>
          <h1 className={styles.title}>HelpDesk</h1>
          <p className={styles.subtitle}>Acesse sua conta para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <Input
            id="login-username"
            name="username"
            label="Usuário"
            placeholder="seu.usuario"
            value={form.username}
            onChange={handleChange}
            error={errors.username}
            autoComplete="username"
          />
          <Input
            id="login-password"
            name="password"
            label="Senha"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            autoComplete="current-password"
          />
          {apiError && <p className={styles.apiError}>{apiError}</p>}
          <Button
            type="submit"
            loading={loading}
            fullWidth
            size="lg"
            id="btn-login-submit"
          >
            Entrar
          </Button>
        </form>
      </div>
    </div>
  );
}
