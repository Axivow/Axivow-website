import { useLocale } from '../i18n';

const nodes = [
  { num: '01', title: '发现', desc: 'Agent、Skill、MCP、Prompt 与模型地址进入 AI BOM' },
  { num: '02', title: '检测', desc: '规则、AST 与 AI 语义分析，结论带行级证据' },
  { num: '03', title: '防护', desc: 'Observe 记录，Block 在同步控制点拒绝执行' },
  { num: '04', title: '治理', desc: 'Gateway、审计与响应记录串成同一条证据链' },
];

export default function SignalRail() {
  const { t } = useLocale();
  return (
    <ol className="signal-rail" aria-label={t('Axivow 工作链路')}>
      {nodes.map((node) => (
        <li key={node.num}>
          <span className="signal-num">{node.num}</span>
          <strong>{t(node.title)}</strong>
          <span className="signal-desc">{t(node.desc)}</span>
        </li>
      ))}
    </ol>
  );
}
