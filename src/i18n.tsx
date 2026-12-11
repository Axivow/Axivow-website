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
    title: 'Axivow — 开源自托管的 AIDR 平台｜AI 安全检测与响应',
    description:
      'Axivow 是开源自托管的 AIDR（AI 检测与响应）平台，统一发现并检测 Agent、Skill、MCP 与 Prompt 风险，在运行时阻断高风险调用，数据留在企业自有环境。',
    ogTitle: 'Axivow — 开源自托管的 AIDR 平台｜AI 安全检测与响应',
    ogDescription:
      '开源自托管的 AIDR（AI 检测与响应）平台，统一发现并检测 Agent、Skill、MCP 与 Prompt 风险，运行时阻断高风险调用；安全判定与审计数据留在企业自有环境。',
    ogImageAlt: 'Axivow 首屏：开源自托管的 AIDR 平台。让 AI 放手去做，让风险止步于前。',
    ogLocale: 'zh_CN',
  },
  en: {
    title: 'Axivow — Open-source, self-hosted AIDR platform',
    description:
      'Axivow is an open-source, self-hosted AIDR platform: discover AI Agents, Skills, MCP servers, and Prompts, detect risk, and block high-risk calls at runtime.',
    ogTitle: 'Axivow — Open-source, self-hosted AIDR platform',
    ogDescription:
      'Open-source, self-hosted AIDR for AI security: discover Agents, Skills, MCP servers, and Prompts, detect risk, and block high-risk calls at runtime—with audit data kept in your environment.',
    ogImageAlt: 'Axivow: an open-source, self-hosted AIDR platform. Let AI go all out. Keep risk at bay.',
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
    setMeta(
      'meta[property="og:locale:alternate"]',
      locale === 'en' ? 'zh_CN' : 'en_US',
    );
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
