import styles from './StatusBadge.module.css';

const STATUS_MAP = {
  ABERTO: { label: 'Aberto', cls: styles.aberto },
  EM_ANDAMENTO: { label: 'Em Andamento', cls: styles.emAndamento },
  CONCLUIDO: { label: 'Concluído', cls: styles.concluido },
};

export default function StatusBadge({ status }) {
  const { label, cls } = STATUS_MAP[status] ?? { label: status, cls: '' };
  return <span className={[styles.badge, cls].join(' ')}>{label}</span>;
}
