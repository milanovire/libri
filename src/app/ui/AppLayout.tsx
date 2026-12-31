import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '@widgets/sidebar';
import { Topbar } from '@widgets/topbar';
import './AppLayout.scss';

export function AppLayout() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  return (
    <div
      className={
        isSidebarExpanded ? 'app app--sidebar-expanded' : 'app'
      }
    >
      <Sidebar
        isExpanded={isSidebarExpanded}
        onToggle={() => setIsSidebarExpanded((value) => !value)}
      />
      <div className="app__workspace">
        <Topbar />
        <main className="app__main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
