// 产品仓库 main 分支目前仍落后于文档分支；main 合并最新代码后切回 main。
const docsRef = 'phase-1-detailed-plans';

export const site = {
  name: 'Axivow',
  url: 'https://axivow.io',
  github: 'https://github.com/Axivow/Axivow',
  issues: 'https://github.com/Axivow/Axivow/issues',
  license: 'https://github.com/Axivow/Axivow/blob/main/LICENSE',
  docs: `https://github.com/Axivow/Axivow/tree/${docsRef}/docs`,
  productGuide: `https://github.com/Axivow/Axivow/blob/${docsRef}/docs/product/axivow-product-guide.md`,
  deployment: `https://github.com/Axivow/Axivow/blob/${docsRef}/docs/architecture/deployment.md`,
  deployReadme: `https://github.com/Axivow/Axivow/blob/${docsRef}/deployments/docker/README.md`,
} as const;

export const navLinks = [
  { label: '产品演示', href: '#demo' },
  { label: '快速开始', href: '#start' },
  { label: '能力与适配', href: '#capabilities' },
  { label: '架构', href: '#architecture' },
] as const;
