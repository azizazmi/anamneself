'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from './Icons';
import { clearAuthStorage } from '@/lib/authClient';

export function AppShell({
  portalLabel = 'Portal Pasien',
  navItems = [],
  bottomNavItems = [],
  user = { initials: 'US', name: 'Pengguna', sub: '', avatarBlue: false },
  topbarCenter = null,
  topbarRight = null,
  children,
}) {
  const router = useRouter();

  const handleLogout = (e) => {
    e.preventDefault();
    clearAuthStorage();
    router.push('/login');
  };

  return (
    <>
      <div className="app">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark">
              <Icon name="clipboard" className="ic ic-lg" />
            </div>
            <div>
              AnamneSelf<small>{portalLabel}</small>
            </div>
          </div>

          <nav className="nav">
            <span className="nav-label">Menu</span>
            {navItems.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className={item.active ? 'active' : ''}
              >
                <Icon name={item.icon} />
                {item.label}
                {item.badge !== undefined && item.badge !== null && (
                  <span className={`badge ${item.badgeClass || 'badge-warn'} count`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          <div className="side-foot">
            <div className="user-chip">
              <div className={`avatar ${user.avatarBlue ? 'blue' : ''}`}>
                {user.initials}
              </div>
              <div style={{ minWidth: 0 }}>
                <b
                  className="small"
                  style={{
                    display: 'block',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {user.name}
                </b>
                <div
                  className="xs muted"
                  style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {user.sub}
                </div>
              </div>
            </div>
            <button type="button" onClick={handleLogout} className="btn btn-outline btn-sm">
              <Icon name="logout" className="ic ic-sm" />
              Keluar
            </button>
          </div>
        </aside>

        <div className="main">
          <header className="topbar">
            <div className="brand">
              <div className="brand-mark">
                <Icon name="clipboard" className="ic ic-lg" />
              </div>
              AnamneSelf
            </div>
            {topbarCenter}
            {topbarRight || (
              <div className="row">
                <button className="icon-btn" aria-label="Notifikasi" type="button">
                  <Icon name="bell" />
                  <span className="pip" />
                </button>
                <div className={`avatar ${user.avatarBlue ? 'blue' : ''}`}>
                  {user.initials}
                </div>
              </div>
            )}
          </header>

          <main className="content">{children}</main>
        </div>
      </div>

      {bottomNavItems.length > 0 && (
        <nav className="bottom-nav" aria-label="Navigasi utama">
          {bottomNavItems.map((item) =>
            item.href === '/login' ? (
              <button
                key={item.href + item.label}
                type="button"
                onClick={handleLogout}
                style={{
                  background: 'transparent',
                  border: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '.15rem',
                  padding: '.4rem',
                  fontSize: '.7rem',
                  fontWeight: 700,
                  color: 'var(--muted)',
                  borderRadius: '10px',
                  cursor: 'pointer',
                }}
              >
                <Icon name={item.icon} />
                {item.label}
              </button>
            ) : (
              <Link
                key={item.href + item.label}
                href={item.href}
                className={item.active ? 'active' : ''}
              >
                <Icon name={item.icon} />
                {item.label}
              </Link>
            )
          )}
        </nav>
      )}
    </>
  );
}
