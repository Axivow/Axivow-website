import { useEffect, useRef, useState } from 'react';
import { GithubIcon, MenuIcon, CloseIcon } from './icons';
import { site, navLinks } from '../data/site';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a className="brand" href="#top" aria-label="Axivow 首页">
          <img src="/logo-mark.webp" alt="" width={30} height={30} />
          <span>Axivow</span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-tail">
          <a className="nav-github" href={site.github} target="_blank" rel="noreferrer">
            <GithubIcon />
            <span>GitHub</span>
          </a>
          <button
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{open ? '关闭菜单' : '打开菜单'}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`mobile-menu${open ? ' is-open' : ''}`}
        hidden={!open}
      >
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href={site.github} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          GitHub 源码
        </a>
        <a href={site.deployReadme} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          部署说明
        </a>
      </div>
    </header>
  );
}
