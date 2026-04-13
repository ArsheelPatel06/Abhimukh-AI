/**
 * AlertCard.jsx
 * --------------
 * Renders a single alert item in the AlertPanel list.
 *
 * Props:
 *   alert           – Alert object
 *   isActive        – whether this alert is currently focused
 *   onAlertClick    – (alert: Alert) => void
 */

import { getSeverityColor } from '../../utils/severityUtils.js';
import styles from './AlertCard.module.css';

function formatTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

const SEVERITY_LABELS = { critical: 'CRITICAL', high: 'HIGH', medium: 'MEDIUM', low: 'LOW' };

/**
 * @param {{
 *   alert: import('../../data/mockPollutionData').Alert,
 *   isActive: boolean,
 *   onAlertClick: (alert: object) => void,
 * }} props
 */
export default function AlertCard({ alert, isActive, onAlertClick }) {
  const { id, title, message, severity, timestamp, acknowledged } = alert;
  const color = getSeverityColor(severity);

  return (
    <button
      id={`alert-card-${id}`}
      className={`${styles.card} ${isActive ? styles.active : ''} ${acknowledged ? styles.acknowledged : ''}`}
      style={{ '--alert-color': color }}
      onClick={() => onAlertClick(alert)}
      aria-label={`Alert: ${title}`}
    >
      <div className={styles.colorBar} />
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.badge} style={{ color }}>
            {SEVERITY_LABELS[severity]}
          </span>
          <span className={styles.time}>{formatTime(timestamp)}</span>
        </div>
        <p className={styles.title}>{title}</p>
        <p className={styles.message}>{message}</p>
        {acknowledged && <span className={styles.ackBadge}>Acknowledged</span>}
      </div>
    </button>
  );
}
