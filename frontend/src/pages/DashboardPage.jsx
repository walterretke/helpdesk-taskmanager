import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { chamadoService } from '../services/chamadoService';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import Button from '../components/Button';
import styles from './DashboardPage.module.css';

const STATUS_OPTIONS = ['', 'ABERTO', 'EM_ANDAMENTO', 'CONCLUIDO'];
const STATUS_LABELS = { '': 'Todos', ABERTO: 'Aberto', EM_ANDAMENTO: 'Em Andamento', CONCLUIDO: 'Concluído' };

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [chamados, setChamados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtroTitulo, setFiltroTitulo] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [statusEditId, setStatusEditId] = useState(null);

  const fetchChamados = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filtroTitulo) params.titulo = filtroTitulo;
      if (filtroStatus) params.status = filtroStatus;
      const data = await chamadoService.listar(params);
      setChamados(data);
    } catch {
      setError('Falha ao carregar chamados. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }, [filtroTitulo, filtroStatus]);

  useEffect(() => {
    const timer = setTimeout(fetchChamados, 300);
    return () => clearTimeout(timer);
  }, [fetchChamados]);

  const handleDelete = async (id) => {
    if (!window.confirm('Deseja excluir este chamado?')) return;
    setDeletingId(id);
    try {
      await chamadoService.excluir(id);
      setChamados((prev) => prev.filter((c) => c.id !== id));
    } catch {
      setError('Erro ao excluir chamado.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleStatusChange = async (id, status) => {
    setStatusEditId(id);
    try {
      const updated = await chamadoService.atualizarStatus(id, status);
      setChamados((prev) => prev.map((c) => (c.id === id ? updated : c)));
    } catch {
      setError('Erro ao atualizar status.');
    } finally {
      setStatusEditId(null);
    }
  };

  const isAtendente = user?.role === 'ATENDENTE';

  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.topBar}>
          <div>
            <h1 className={styles.pageTitle}>Chamados</h1>
            <p className={styles.pageSubtitle}>
              {isAtendente ? 'Gerencie todos os chamados do sistema' : 'Acompanhe seus chamados de suporte'}
            </p>
          </div>
          <Button id="btn-novo-chamado" onClick={() => navigate('/chamados/novo')}>
            + Novo Chamado
          </Button>
        </div>

        <div className={styles.filters}>
          <input
            id="filtro-titulo"
            className={styles.searchInput}
            type="text"
            placeholder="Buscar por título..."
            value={filtroTitulo}
            onChange={(e) => setFiltroTitulo(e.target.value)}
          />
          <div className={styles.statusFilters}>
            {STATUS_OPTIONS.map((s) => (
              <button
                key={s}
                id={`filtro-status-${s || 'todos'}`}
                className={[styles.statusBtn, filtroStatus === s ? styles.statusBtnActive : ''].join(' ')}
                onClick={() => setFiltroStatus(s)}
              >
                {STATUS_LABELS[s]}
              </button>
            ))}
          </div>
        </div>

        {error && <div className={styles.errorBanner}>{error}</div>}

        {loading ? (
          <div className={styles.loadingState}>
            <div className={styles.spinner} />
            <span>Carregando chamados...</span>
          </div>
        ) : chamados.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>📋</span>
            <p>Nenhum chamado encontrado</p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Título</th>
                  <th>Status</th>
                  {isAtendente && <th>Cliente</th>}
                  <th>Criado em</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {chamados.map((chamado) => (
                  <tr key={chamado.id} className={styles.row}>
                    <td className={styles.idCell}>#{chamado.id}</td>
                    <td className={styles.titleCell}>{chamado.titulo}</td>
                    <td>
                      {isAtendente ? (
                        <select
                          id={`status-select-${chamado.id}`}
                          className={styles.statusSelect}
                          value={chamado.status}
                          disabled={statusEditId === chamado.id}
                          onChange={(e) => handleStatusChange(chamado.id, e.target.value)}
                        >
                          <option value="ABERTO">Aberto</option>
                          <option value="EM_ANDAMENTO">Em Andamento</option>
                          <option value="CONCLUIDO">Concluído</option>
                        </select>
                      ) : (
                        <StatusBadge status={chamado.status} />
                      )}
                    </td>
                    {isAtendente && (
                      <td className={styles.clienteCell}>
                        {chamado.usuarioCliente?.username ?? '—'}
                      </td>
                    )}
                    <td className={styles.dateCell}>
                      {new Date(chamado.dataCriacao).toLocaleDateString('pt-BR')}
                    </td>
                    <td>
                      <div className={styles.actions}>
                        <Button
                          id={`btn-editar-${chamado.id}`}
                          size="sm"
                          variant="secondary"
                          onClick={() => navigate(`/chamados/${chamado.id}/editar`)}
                        >
                          Editar
                        </Button>
                        <Button
                          id={`btn-excluir-${chamado.id}`}
                          size="sm"
                          variant="danger"
                          loading={deletingId === chamado.id}
                          onClick={() => handleDelete(chamado.id)}
                        >
                          Excluir
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
