import { useState } from 'react';
import AnimatedContent from '../components/reactbits/AnimatedContent';
import { ArrowUpRight, CopyIcon, CheckIcon } from '../components/icons';
import { site } from '../data/site';
import { useLocale } from '../i18n';

const deployCommand = `git clone https://github.com/UzJu/Axivow.git
cd Axivow
bash scripts/deploy-local.sh`;

const buildCommand = `make build-agent build-backend build-worker
cd frontend && npm ci && npm run dev`;

const steps = [
  {
    num: '01',
    title: '启动控制面',
    body: '准备 Docker Engine 与 Compose v2（部署基线为单机 Linux），克隆源码并运行本地部署脚本。脚本会生成缺失的 Secret 文件，启动 web、api、worker 与 PostgreSQL。',
  },
  {
    num: '02',
    title: '接入端点',
    body: '打开控制台「AI BOM → 终端」，获取安装密钥（也可生成一次性注册码，默认 15 分钟有效），在 macOS、Windows 或 Linux 上安装 Agent。Agent 通过 gRPC 9443 接入控制面。',
  },
  {
    num: '03',
    title: '发布第一条策略',
    body: '在「安全防护」配置规则与 Observe / Block 模式，在「运行时安全」核对告警、响应动作和会话记录，再到「系统管理 → 审计日志」查发布与访问记录。',
  },
];

const deployFacts = [
  {
    label: '部署方式',
    value: '单机 Docker Compose',
    note: 'web / api / worker / PostgreSQL',
  },
  {
    label: '外部依赖',
    value: 'Docker Engine + Compose v2',
    note: '部署基线为 Linux 主机',
  },
  {
    label: '数据位置',
    value: '本机 PostgreSQL 数据卷',
    note: '数据库不对外发布；Agent 事件先写本地加密队列',
  },
  {
    label: '可选组件',
    value: 'Gateway / 评测节点',
    note: 'Gateway 独立 profile；Manager / Worker 独立节点',
  },
];

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const { t } = useLocale();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="copy-button" onClick={copy} aria-label={label}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{copied ? t('已复制') : t('复制')}</span>
    </button>
  );
}

export default function QuickStart() {
  const { t } = useLocale();
  return (
    <section className="section start-section" id="start">
      <div className="container">
        <AnimatedContent distance={44} duration={0.85} blur={8} scale={0.98}>
          <div className="section-head">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              QUICK START
            </p>
            <h2>{t('三步跑通控制面、端点与第一条策略')}</h2>
            <p className="section-lead">
              {t('当前可用的自托管方式是单机 Docker Compose：web、api、worker 与 PostgreSQL 在本机启动，控制台默认运行在 http://localhost:8081。端点 Agent 以原生包接入 macOS、Windows 或 Linux。')}
            </p>
          </div>
        </AnimatedContent>

        <div className="start-grid">
          <AnimatedContent distance={80} direction="horizontal" reverse duration={0.95} blur={10} scale={0.96}>
            <ol className="start-steps">
              {steps.map((step) => (
                <li key={step.num}>
                  <span className="start-num">{step.num}</span>
                  <div>
                    <h3>{t(step.title)}</h3>
                    <p>{t(step.body)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </AnimatedContent>

          <AnimatedContent distance={80} direction="horizontal" duration={0.95} blur={10} scale={0.96} delay={0.1}>
            <div className="start-card">
              <div className="start-card-head">
                <span>{t('启动控制面')}</span>
                <CopyButton text={deployCommand} label={t('复制部署命令')} />
              </div>
              <pre className="code-block">
                <code>{deployCommand}</code>
              </pre>
              <div className="start-card-foot">
                <span>{t('控制台 · http://localhost:8081')}</span>
                <span>{t('首次登录强制改密')}</span>
              </div>

              <details className="build-details">
                <summary>{t('从源码构建（开发环境）')}</summary>
                <p>{t('需要 Go 1.26.10、Node.js ≥22（官方镜像使用 26）与 npm；前端控制台在 frontend/ 目录运行，开发态默认 8000，Compose 部署为 8081。')}</p>
                <div className="start-card-head">
                  <span>{t('构建 Agent 与 Backend')}</span>
                  <CopyButton text={buildCommand} label={t('复制构建命令')} />
                </div>
                <pre className="code-block">
                  <code>{buildCommand}</code>
                </pre>
              </details>
            </div>
          </AnimatedContent>
        </div>

        <AnimatedContent distance={44} duration={0.9} blur={8} stagger={0.11} scale={0.96} className="deploy-facts">
            {deployFacts.map((item) => (
              <div className="deploy-fact" key={item.label}>
                <span>{t(item.label)}</span>
                <strong>{t(item.value)}</strong>
                <small>{t(item.note)}</small>
              </div>
            ))}
        </AnimatedContent>

        <AnimatedContent distance={36} duration={0.8} blur={6}>
          <div className="start-links">
            <a href={site.deployReadme} target="_blank" rel="noreferrer">
              {t('部署说明')}
              <ArrowUpRight />
            </a>
            <a href={site.deployment} target="_blank" rel="noreferrer">
              {t('部署架构')}
              <ArrowUpRight />
            </a>
            <a href={site.productGuide} target="_blank" rel="noreferrer">
              {t('产品功能说明')}
              <ArrowUpRight />
            </a>
            <a href={site.github} target="_blank" rel="noreferrer">
              {t('GitHub 仓库')}
              <ArrowUpRight />
            </a>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
