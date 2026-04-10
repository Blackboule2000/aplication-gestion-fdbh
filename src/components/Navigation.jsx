import { NavLink } from 'react-router-dom'

const styles = {
  nav: {
    backgroundColor: '#1e40af',
    color: '#fff',
    padding: '0 1rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  inner: {
    maxWidth: '768px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    height: '56px',
  },
  brand: {
    fontWeight: '700',
    fontSize: '1.1rem',
    flex: 1,
    letterSpacing: '0.5px',
  },
  link: {
    color: 'rgba(255,255,255,0.8)',
    padding: '0.4rem 0.7rem',
    borderRadius: '6px',
    fontSize: '0.9rem',
    transition: 'background 0.15s',
  },
  activeLink: {
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
}

export default function Navigation() {
  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <span style={styles.brand}>FDBH</span>
        <NavLink
          to="/"
          end
          style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}
        >
          Accueil
        </NavLink>
        <NavLink
          to="/adherents"
          style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.activeLink : {}) })}
        >
          Adhérents
        </NavLink>
      </div>
    </nav>
  )
}
