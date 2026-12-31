import { Link, useLocation } from 'react-router-dom';
import { getPageTitle } from '../model/pageTitles';
import './Topbar.scss';

export function Topbar() {
  const { pathname } = useLocation();
  const pageTitle = getPageTitle(pathname);

  return (
    <header className="topbar">
      <nav className="topbar__breadcrumb" aria-label="Breadcrumb">
        <ol className="topbar__list">
          <li>
            <Link to="/" className="topbar__root">
              Libri
            </Link>
          </li>
          <li className="topbar__separator" aria-hidden="true">
            /
          </li>
          <li>
            <span className="topbar__current" aria-current="page">
              {pageTitle}
            </span>
          </li>
        </ol>
      </nav>
    </header>
  );
}
