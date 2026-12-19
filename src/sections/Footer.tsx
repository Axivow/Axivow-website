import { ArrowRight, ArrowUpRight, GithubIcon } from '../components/icons';
import { site, navLinks } from '../data/site';
import { useLocale } from '../i18n';

const resources = [
  { label: 'Claude Code 安全', href: '/claude-code-security/' },
  { label: 'MCP 安全', href: '/mcp-security/' },
  { label: 'GitHub 仓库', href: site.github },
  { label: '部署说明', href: site.deployReadme },
  { label: '使用文档', href: site.docs },
  { label: '产品功能说明', href: site.productGuide },
];

const project = [
  { label: '问题反馈', href: site.issues },
  { label: 'MIT License', href: site.license },
  { label: '部署架构', href: site.deployment },
];

export default function Footer() {
  const { t } = useLocale();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <div className="footer-cta-copy">
            <h2>{t('先在自己的环境里跑起来')}</h2>
            <p>{t('单机 Docker Compose，三步接入第一个端点；源码与部署文档都在 GitHub。')}</p>
          </div>
          <div className="footer-cta-actions">
            <a className="button footer-primary" href="#start">
              {t('开始自托管部署')}
              <ArrowRight />
            </a>
            <a className="button footer-ghost" href={site.github} target="_blank" rel="noreferrer">
              <GithubIcon />
              {t('在 GitHub 点个 Star')}
            </a>
          </div>
        </div>

        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand brand-dark" href="#top" aria-label={t('返回顶部')}>
              <img src="/logo-mark.webp" alt="" width={30} height={30} />
              <span>Axivow</span>
            </a>
            <p>{t('统一、开源自托管的 AIDR 平台。保护 Agent、Skill、MCP 集成与 Prompt。')}</p>
            <a className="footer-github" href={site.github} target="_blank" rel="noreferrer">
              <GithubIcon />
              UzJu/Axivow
            </a>
          </div>

          <div className="footer-cols">
            <div>
              <h3>{t('产品')}</h3>
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {t(link.label)}
                </a>
              ))}
            </div>
            <div>
              <h3>{t('资源')}</h3>
              {resources.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {t(link.label)}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
            <div>
              <h3>{t('项目')}</h3>
              {project.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {t(link.label)}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Axivow</span>
          <span>{t('MIT License · 自托管')}</span>
          <span>{t('本站内容依据主仓库 README、产品说明与实现文档整理。')}</span>
        </div>
      </div>
    </footer>
  );
}
