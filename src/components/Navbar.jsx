import { NavLink } from 'react-router-dom';
import { STUDENT_INFO } from '../context/ProjectContext';
import { useProjects } from '../hooks/useProjects';

/**
 * Top navigation bar showing routes, student identity, and live project count from Context.
 */
export function Navbar() {
  const { stats } = useProjects();
  console.log('[Render] Navbar - total projects:', stats.totalCount);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="brand">
          <span className="brand-badge">LAB 02</span>
          <div>
            <div className="brand-title">Project Showcase</div>
            <div className="brand-subtitle">
              {STUDENT_INFO.name} ({STUDENT_INFO.studentId})
            </div>
          </div>
        </div>

        <nav className="nav-links" aria-label="Main Navigation">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/items"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Items <span className="count-pill">{stats.totalCount}</span>
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
