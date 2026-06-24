import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { chamadoService } from '../services/chamadoService';
import Navbar from '../components/Navbar';
import Input from '../components/Input';
import Button from '../components/Button';
import styles from './ChamadoFormPage.module.css';

const STATUS_OPTIONS = [
  { value: 'ABERTO', label: 'Aberto' },
  { value: 'EM_ANDAMENTO', label: 'Em Andamento' },
  { value: 'CONCLUIDO', label: 'Concluído' },
];

export default function ChamadoFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditing = Boolean(id);
  const isAtendente = user?.role === 'ATENDENTE';

  const [form, setForm] = useState({ titulo: '', descricao: '', status: 'ABERTO' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);

  useEffect(() => {
    if (!isEditing) return;
    chamadoService
      .buscarPorId(id)
      .then((data) => setForm({ titulo: data.titulo, descricao: data.descricao, status: data.status }))
      .catch(() => setApiError('Chamado não encontrado.'))
      .finally(() => setFetching(false));
  }, [id, isEditing]);

  const validate = () => {
    const next = {};
    if (!form.titulo.trim()) next.titulo = 'Título é obrigatório';
    if (!form.descricao.trim()) next.descricao = 'Descrição é obrigatória';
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
      if (isEditing) {
        await chamadoService.atualizar(id, form);
      } else {
        await chamadoService.criar(form);
      }
      navigate('/chamados');
    } catch (err) {
      setApiError(err.response?.data?.message ?? 'Erro ao salvar chamado. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.card}>
          <div className={styles.header}>
            <button
              id="btn-voltar"
              className={styles.backBtn}
              onClick={() => navigate('/chamados')}
            >
              ← Voltar
            </button>
            <h1 className={styles.title}>
              {isEditing ? 'Editar Chamado' : 'Novo Chamado'}
            </h1>
            <p className={styles.subtitle}>
              {isEditing
                ? 'Atualize os dados do chamado abaixo'
                : 'Preencha os dados para abrir um novo chamado'}
            </p>
          </div>

          {fetching ? (
            <div className={styles.loadingState}>
              <div className={styles.spinner} />
              <span>Carregando dados...</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <Input
                id="chamado-titulo"
                name="titulo"
                label="Título"
                placeholder="Descreva brevemente o problema"
                value={form.titulo}
                onChange={handleChange}
                error={errors.titulo}
                maxLength={120}
              />
              <Input
                id="chamado-descricao"
                name="descricao"
                label="Descrição"
                as="textarea"
                placeholder="Detalhe o problema encontrado..."
                value={form.descricao}
                onChange={handleChange}
                error={errors.descricao}
                rows={5}
              />
              {(isEditing && isAtendente) && (
                <div className={styles.selectGroup}>
                  <label htmlFor="chamado-status" className={styles.selectLabel}>
                    Status
                  </label>
                  <select
                    id="chamado-status"
                    name="status"
                    className={styles.select}
                    value={form.status}
                    onChange={handleChange}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              {apiError && <p className={styles.apiError}>{apiError}</p>}
              <div className={styles.formActions}>
                <Button
                  id="btn-cancelar"
                  type="button"
                  variant="secondary"
                  onClick={() => navigate('/chamados')}
                >
                  Cancelar
                </Button>
                <Button
                  id="btn-salvar"
                  type="submit"
                  loading={loading}
                >
                  {isEditing ? 'Salvar Alterações' : 'Abrir Chamado'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
