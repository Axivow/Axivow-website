import { useEffect, useRef, useState } from 'react';
import { GithubIcon, MenuIcon, CloseIcon } from './icons';
import { site, navLinks } from '../data/site';
import { useLocale } from '../i18n';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { locale, toggleLocale, t } = useLocale();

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
        <a className="brand" href="#top" aria-label={t('Axivow 首页')}>
          <img src="/logo-mark.webp" alt="" width={30} height={30} />
          <span>Axivow</span>
        </a>

        <nav className="nav-links" aria-label={t('主导航')}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {t(link.label)}
            </a>
          ))}
        </nav>

        <div className="nav-tail">
          <button
            className="lang-toggle"
            type="button"
            onClick={toggleLocale}
            aria-label={locale === 'zh' ? 'Switch to English' : '切换到中文'}
          >
            {locale === 'zh' ? 'EN' : '中文'}
          </button>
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
            <span className="sr-only">{open ? t('关闭菜单') : t('打开菜单')}</span>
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
            {t(link.label)}
          </a>
        ))}
        <a href={site.github} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          {t('GitHub 源码')}
        </a>
        <a href={site.deployReadme} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          {t('部署说明')}
        </a>
      </div>
    </header>
  );
}
