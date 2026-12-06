import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { en } from './i18n.en';

export type Locale = 'zh' | 'en';

const STORAGE_KEY = 'axivow-locale';

type MetaCopy = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImageAlt: string;
  ogLocale: string;
};

const metaCopy: Record<Locale, MetaCopy> = {
  zh: {
    title: 'Axivow — 开源、自托管的 AI 安全平台',
    description:
      'Axivow 是开源自托管的 AI 安全平台，面向企业 AI 安全治理：统一发现 Agent、Skill、MCP 与 Prompt，覆盖静态安全检测、运行时行为分析与高风险调用实时阻断，所有安全判定与审计数据留存在企业自有环境。',
    ogTitle: 'Axivow — 开源、自托管的 AI 安全平台',
    ogDescription:
      '面向企业 AI 安全治理，统一发现 Agent、Skill、MCP 与 Prompt，覆盖静态安全检测、运行时行为分析与高风险调用实时阻断；开源自托管，安全判定与审计数据留在企业自有环境。',
    ogImageAlt: 'Axivow 首屏：让 AI 放手去做，让风险止步于前。',
    ogLocale: 'zh_CN',
  },
  en: {
    title: 'Axivow — Open-source, self-hosted AI security platform',
    description:
      'Axivow is an open-source, self-hosted AI security platform for enterprise AI security governance: discover Agents, Skills, MCP servers, and Prompts, with static security scanning, runtime behavior analysis, and real-time blocking of high-risk calls. All security decisions and audit data stay in your own environment.',
    ogTitle: 'Axivow — Open-source, self-hosted AI security platform',
    ogDescription:
      'Enterprise AI security governance: discover Agents, Skills, MCP servers, and Prompts, with static scanning, runtime behavior analysis, and real-time blocking. Open-source and self-hosted, with security decisions and audit data kept in your environment.',
    ogImageAlt: 'Axivow hero: Let AI go all out. Keep risk at bay.',
    ogLocale: 'en_US',
  },
};

function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null;
  const lower = value.toLowerCase();
  if (lower === 'en' || lower.startsWith('en-')) return 'en';
  if (lower === 'zh' || lower.startsWith('zh-')) return 'zh';
  return null;
}

function detectLocale(): Locale {
  if (typeof window === 'undefined') return 'zh';

  const fromQuery = normalizeLocale(new URLSearchParams(window.location.search).get('lang'));
  if (fromQuery) return fromQuery;

  try {
    const saved = normalizeLocale(window.localStorage.getItem(STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // Storage can be unavailable in private or restricted contexts.
  }

  const languages =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
  return languages.some((language) => language.toLowerCase().startsWith('zh')) ? 'zh' : 'en';
}

function setMeta(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) element.setAttribute('content', content);
}

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (source: string, context?: string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore unavailable storage; the choice still applies to this visit.
    }
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url);
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'zh' ? 'en' : 'zh');
  }, [locale, setLocale]);

  useEffect(() => {
    const copy = metaCopy[locale];
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-CN';
    document.title = copy.title;
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
      skipLink.textContent = locale === 'en' ? 'Skip to main content' : '跳到主要内容';
    }
    setMeta('meta[name="description"]', copy.description);
    setMeta('meta[property="og:locale"]', copy.ogLocale);
    setMeta('meta[property="og:title"]', copy.ogTitle);
    setMeta('meta[property="og:description"]', copy.ogDescription);
    setMeta('meta[property="og:image:alt"]', copy.ogImageAlt);
    setMeta('meta[name="twitter:title"]', copy.ogTitle);
    setMeta('meta[name="twitter:description"]', copy.ogDescription);
    setMeta('meta[name="twitter:image:alt"]', copy.ogImageAlt);
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: (source: string, context?: string) => {
        if (locale !== 'en') return source;
        const key = context ? `${source}::${context}` : source;
        return en[key] ?? en[source] ?? source;
      },
    }),
    [locale, setLocale, toggleLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used inside LocaleProvider');
  return context;
}
