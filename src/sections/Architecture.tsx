import AnimatedContent from '../components/reactbits/AnimatedContent';
import Iridescence from '../components/reactbits/Iridescence';
import { site } from '../data/site';
import { ArrowUpRight, LockIcon } from '../components/icons';
import { useLocale } from '../i18n';

const facts = [
  '单机 Docker Compose 基线：默认启动 web、api、worker 与 PostgreSQL；Gateway 需通过独立 profile 启用。',
  'PostgreSQL 不发布宿主机端口，只在 Compose 容器网络内可达；数据卷的备份与恢复由部署方负责。',
  'Axivow 服务配置只读 YAML，密钥通过受控 Secret 文件挂载；宿主机需限制文件权限。',
  'Agent 事件先进入本地有界加密队列，按 ACK 续传；队列满时淘汰并计数，不静默丢事件。',
  'API 经 mTLS 调用 Sandbox Manager；不可信 Skill 与被测 Agent 只在隔离节点执行，默认无网络。',
  '角色权限由服务端逐请求校验；审计日志记录身份、策略、动作与数据访问，可搜索、校验与导出。',
];

export default function Architecture() {
  const { t } = useLocale();
  return (
    <section className="section arch-section" id="architecture">
      <div className="arch-bg" aria-hidden="true">
        <Iridescence
          color={[0.42, 0.4, 1]}
          speed={0.28}
          amplitude={0.07}
          scale={1.3}
          detail={8}
          brightness={1.05}
          saturation={1}
          contrast={1}
          hueShift={0.12}
          stir={0.3}
          sheen={0.2}
          fade={0.55}
          opacity={0.5}
          resolution={0.75}
        />
      </div>
      <div className="container">
        <AnimatedContent distance={44} duration={0.85} blur={8} scale={0.98}>
          <div className="section-head arch-head">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              ARCHITECTURE
            </p>
            <h2>{t('端点、控制面与独立组件')}</h2>
            <p className="section-lead">
              {t('Agent 与 Backend 是独立程序；Web 控制台只通过 REST API 访问数据。默认 Compose 只启动 web、api、worker 与 PostgreSQL；Gateway 通过独立 profile 启用，Sandbox Manager / Worker 部署在独立隔离节点。')}
            </p>
          </div>
        </AnimatedContent>

        <div className="arch-float" aria-hidden="true">
          <span className="arch-float-kicker">
            <i />
            GATEWAY · OPTIONAL
          </span>
          <strong>{t('模型流量收口')}</strong>
          <small>{t('只记录实际经过网关的请求与安全决策')}</small>
        </div>

        <AnimatedContent
          distance={46}
          duration={0.9}
          delay={0.05}
          blur={8}
          stagger={0.12}
          scale={0.95}
          className="arch-diagram"
          role="img"
          aria-label={t('Axivow 架构：端点 Agent 通过 gRPC 连接控制面；控制面包含 REST API、Worker 与 PostgreSQL；Web 控制台经 NGINX 反代 REST 访问。')}
        >
            <div className="arch-col">
              <span className="arch-label">ENDPOINT</span>
              <div className="arch-node">
                <strong>{t('端点 Agent')}</strong>
                <span>{t('macOS · Windows · Linux 原生安装')}</span>
                <ul>
                  <li>{t('Agent 服务 + 每用户 Helper')}</li>
                  <li>{t('产品 Hook 接入 / Claude Code Mods')}</li>
                  <li>{t('本地策略执行 + 有界加密队列')}</li>
                </ul>
              </div>
            </div>

            <div className="arch-link">
              <span>gRPC</span>
              <i aria-hidden="true" />
              <small>9443 · Bearer<br />{t('事件 · 策略 · 命令 · 升级')}</small>
            </div>

            <div className="arch-col">
              <span className="arch-label">CONTROL PLANE</span>
              <div className="arch-node arch-node-wide">
                <strong>{t('Go 控制面')}</strong>
                <span>{t('自托管 · PostgreSQL 权威存储')}</span>
                <div className="arch-inner">
                  <div>
                    <b>REST API</b>
                    <small>{t('浏览器请求')}</small>
                  </div>
                  <div>
                    <b>Agent gRPC</b>
                    <small>9443 · Bearer</small>
                  </div>
                  <div>
                    <b>Worker</b>
                    <small>{t('评估 · 清理 · 导出')}</small>
                  </div>
                  <div>
                    <b>PostgreSQL</b>
                    <small>{t('不发布宿主端口')}</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="arch-link">
              <span>REST</span>
              <i aria-hidden="true" />
              <small>{t('经 web 反代')}<br />{t('查询 · 发布 · 审计')}</small>
            </div>

            <div className="arch-col">
              <span className="arch-label">CONSOLE</span>
              <div className="arch-node">
                <strong>{t('Web 控制台')}</strong>
                <span>React · Ant Design Pro</span>
                <ul>
                  <li>{t('AI BOM 与风险视图')}</li>
                  <li>{t('策略与响应动作')}</li>
                  <li>{t('会话与审计检索')}</li>
                </ul>
              </div>
            </div>
        </AnimatedContent>

        <AnimatedContent distance={40} duration={0.9} delay={0.03} blur={8} scale={0.96}>
          <div className="arch-optional">
            <div className="arch-optional-head">
              <span>OPTIONAL / SEPARATE BOUNDARIES</span>
              <p>{t('以下组件不随默认 Compose 启动，按需独立部署。')}</p>
            </div>
            <div className="arch-optional-grid">
              <div className="arch-node arch-optional-node">
                <div className="arch-optional-title">
                  <strong>AI Gateway</strong>
                  <span>{t('独立 profile · :8443')}</span>
                </div>
                <ul>
                  <li>{t('同源码 / 同镜像的独立进程，从控制面拉取签名 Bundle')}</li>
                  <li>{t('代理模型请求与响应，执行 DLP、路由与访问控制')}</li>
                  <li>{t('只覆盖实际经过网关的流量')}</li>
                </ul>
              </div>
              <div className="arch-node arch-optional-node">
                <div className="arch-optional-title">
                  <strong>Sandbox Manager / Worker</strong>
                  <span>{t('独立隔离节点 · mTLS')}</span>
                </div>
                <ul>
                  <li>{t('API 经 mTLS 调用 Manager；Worker 只接受 Manager 请求')}</li>
                  <li>{t('默认 runc 容器，可按请求使用 Kata 微虚拟机')}</li>
                  <li>{t('不可信 Skill 默认无网络，任务结束即销毁')}</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimatedContent>

        <AnimatedContent distance={40} duration={0.9} blur={8} scale={0.98}>
          <div className="arch-facts">
            <ul>
              {facts.map((fact) => (
                <li key={fact}>
                  <LockIcon />
                  <span>{t(fact)}</span>
                </li>
              ))}
            </ul>
            <div className="arch-side">
              <p className="arch-local-title">{t('Compose 默认端口')}</p>
              <dl>
                <div>
                  <dt>{t('控制台')}</dt>
                  <dd>:8081</dd>
                </div>
                <div>
                  <dt>{t('API（仅内网）')}</dt>
                  <dd>:8080</dd>
                </div>
                <div>
                  <dt>Agent gRPC</dt>
                  <dd>:9443</dd>
                </div>
                <div>
                  <dt>{t('Gateway（可选）')}</dt>
                  <dd>:8443</dd>
                </div>
              </dl>
              <p className="arch-port-note">{t('以上为 Compose 端口；直接运行源码时控制台为 8000、Agent gRPC 为 9444。')}</p>
              <a href={site.deployment} target="_blank" rel="noreferrer" className="text-link">
                {t('阅读部署架构')}
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
