import { Link, NavLink } from 'react-router-dom';
import { ChevronLeftIcon, ChevronRightIcon, Logo } from '@shared/ui';
import { navigationItems } from '../model/navigation';
import './Sidebar.scss';

interface SidebarProps {
  isExpanded: boolean;
  onToggle: () => void;
}

export function Sidebar({ isExpanded, onToggle }: SidebarProps) {
  const ToggleIcon = isExpanded ? ChevronLeftIcon : ChevronRightIcon;

  return (
    <aside className={isExpanded ? 'sidebar sidebar--expanded' : 'sidebar'}>
      <div className="sidebar__header">
        <Link to="/" className="sidebar__brand" aria-label="Libri home">
          <Logo className="sidebar__logo" />
        </Link>
        <button
          type="button"
          className="sidebar__toggle"
          aria-expanded={isExpanded}
          aria-label={isExpanded ? 'Collapse navigation' : 'Expand navigation'}
          onClick={onToggle}
        >
          <ToggleIcon />
        </button>
      </div>

      <nav className="sidebar__nav" aria-label="Primary navigation">
        <ul className="sidebar__list">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <>
                <span className="sidebar__icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="sidebar__text">
                  <span className="sidebar__label">{item.label}</span>
                  {item.soon && <span className="sidebar__soon">Very soon</span>}
                </span>
              </>
            );

            if (item.soon || !item.to) {
              return (
                <li key={item.id}>
                  <span
                    className="sidebar__item sidebar__item--soon"
                    aria-disabled="true"
                    title={`${item.label} — very soon`}
                  >
                    {content}
                  </span>
                </li>
              );
            }

            return (
              <li key={item.id}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive
                      ? 'sidebar__item sidebar__item--active'
                      : 'sidebar__item'
                  }
                >
                  {content}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <span className="sidebar__meta">Literary space — 2027</span>
      </div>
    </aside>
  );
}
