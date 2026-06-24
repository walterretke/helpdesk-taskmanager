import styles from './Input.module.css';

export default function Input({
  label,
  id,
  error,
  as: Tag = 'input',
  ...props
}) {
  return (
    <div className={styles.group}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <Tag
        id={id}
        className={[styles.input, error ? styles.hasError : ''].join(' ')}
        {...props}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
