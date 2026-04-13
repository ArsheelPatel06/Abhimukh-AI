/**
 * Sidebar.jsx
 * ------------
 * Left-side panel housing LayerControls and AlertPanel.
 * Collapsible on smaller screens (toggle handled internally).
 */

import LayerControls from '../map/LayerControls.jsx';
import AlertPanel from './AlertPanel.jsx';
import styles from './Sidebar.module.css';

/**
 * @param {{
 *   activeLayers: Set<string>,
 *   onToggleLayer: (type: string) => void,
 *   alerts: object[],
 *   activeAlertId: string | null,
 *   onAlertClick: (alert: object) => void,
 * }} props
 */
export default function Sidebar({
  activeLayers,
  onToggleLayer,
  alerts,
  activeAlertId,
  onAlertClick,
}) {
  return (
    <aside className={styles.sidebar} aria-label="Dashboard sidebar">
      {/* Logo / Brand */}
      <div className={styles.brand}>
        <span className={styles.brandIcon}>🌫️</span>
        <div>
          <span className={styles.brandName}>Abhimukh</span>
          <span className={styles.brandSub}>Pollution Monitor</span>
        </div>
      </div>

      {/* Layer toggles */}
      <LayerControls activeLayers={activeLayers} onToggleLayer={onToggleLayer} />

      {/* Alert list */}
      <AlertPanel
        alerts={alerts}
        activeAlertId={activeAlertId}
        onAlertClick={onAlertClick}
      />
    </aside>
  );
}
