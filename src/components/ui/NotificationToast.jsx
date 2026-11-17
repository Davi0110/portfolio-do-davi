import { useEffect } from 'react';
import './notification-toast.css';

export default function NotificationToast({ message, onDismiss }) {
  useEffect(() => {
    if (!message) return undefined;
    const timeoutId = window.setTimeout(onDismiss, 3500);
    return () => window.clearTimeout(timeoutId);
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div className="notification-toast" role="status" aria-live="polite">
      <div className="notification-heading">
        <strong><span aria-hidden="true">ℹ️</span> Notificação do Sistema</strong>
        <button onClick={onDismiss} type="button" aria-label="Fechar notificação">×</button>
      </div>
      <p>{message}</p>
    </div>
  );
}
