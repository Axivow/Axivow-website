import AnimatedContent from '../components/reactbits/AnimatedContent';
import DecryptedText from '../components/reactbits/DecryptedText';
import SplitText from '../components/reactbits/SplitText';
import StarBorder from '../components/reactbits/StarBorder';
import TiltedCard from '../components/reactbits/TiltedCard';
import WebThreads from '../components/reactbits/WebThreads';
import HeroConsole from '../components/HeroConsole';
import SignalRail from '../components/SignalRail';
import { ArrowRight, PulseIcon } from '../components/icons';
import { useLocale } from '../i18n';

const titleFrom = { opacity: 0, y: 46, filter: 'blur(10px)' };
const titleTo = { opacity: 1, y: 0, filter: 'blur(0px)' };

export default function Hero() {
  const { t } = useLocale();
  return (
    <section className="hero" id="top">
      <div className="hero-aurora" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="hero-bg" aria-hidden="true">
        <WebThreads
          colors={['#6a5cff', '#2fd4b5', '#b9a6ff']}
          coreColor="#eafff9"
          threadCount={14}
          speed={0.22}
          frequency={3.2}
          spread={0.3}
          taper={1.25}
          pinch={0.52}
          nodes={2}
          angle={-22}
          glow={0.04}
          falloff={0.45}
          thickness={1.25}
          brightness={1.03}
          opacity={1}
          depth={0.5}
          pulses={3.2}
          mirror
          shimmer
          fade={0.06}
          grain={0.02}
          intro
          mouseInteraction
          mouseStrength={0.9}
          pulseOnClick
          dpr={1.6}
        />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <AnimatedContent trigger="mount" distance={18} duration={0.6} blur={4}>
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <DecryptedText
                text="AXIVOW // AIDR PLATFORM"
                speed={26}
                maxIterations={16}
                animateOn="view"
                effect="scramble"
                scrambleColor="#2fd4b5"
                className="eyebrow-text"
              />
            </p>
          </AnimatedContent>

          <h1 className="hero-title" aria-label={t('让 AI 放手去做，让风险止步于前。')}>
            <span className="hero-line" aria-hidden="true">
              <SplitText
                text={t('让 AI 放手去做')}
                tag="span"
                splitType="chars"
                effect="blur"
                trigger="load"
                delay={42}
                duration={1.05}
                from={titleFrom}
                to={titleTo}
                textAlign="left"
                staggerFrom="start"
                accentColor="#2fd4b5"
              />
            </span>
            <span className="hero-line hero-line-accent" aria-hidden="true">
              <SplitText
                text={t('让风险止步于前。')}
                tag="span"
                splitType="chars"
                effect="blur"
                trigger="load"
                delay={38}
                duration={1.05}
                from={titleFrom}
                to={titleTo}
                textAlign="left"
                staggerFrom="start"
                accentColor="#e8fff8"
              />
            </span>
          </h1>

          <AnimatedContent trigger="mount" distance={26} duration={0.8} delay={0.55} blur={5}>
            <p className="hero-sub">
              {t('Axivow 是开源自托管的 AIDR（AI 检测与响应）平台，面向企业 AI 安全治理：统一发现 Agent、Skill、MCP 与 Prompt，覆盖静态安全检测、运行时行为分析与高风险调用实时阻断。所有安全判定与审计数据留存在企业自有环境，实现 AI 风险可见、可控、可追溯。')}
            </p>

            <div className="hero-actions">
              <StarBorder
                as="a"
                href="#start"
                className="hero-cta"
                color="#8df3dc"
                trailColor="#8b87ff"
                duration={5}
                thickness={1}
                radius={10}
                trailLength={0.32}
                stars={2}
                glow={0.75}
                sparkle
                direction="clockwise"
                hover="lap"
                theme="dark"
                backgroundColor="rgba(13, 22, 48, 0.72)"
                textColor="#f4f8ff"
                borderColor="rgba(141, 243, 220, 0.28)"
              >
                {t('开始自托管部署')}
                <ArrowRight />
              </StarBorder>
              <a className="button hero-ghost" href="#demo">
                <PulseIcon />
                {t('看一个真实场景')}
              </a>
            </div>

            <ul className="hero-meta" aria-label={t('产品要点')}>
              <li>{t('Docker Compose 自托管')}</li>
              <li>{t('数据留在自己环境')}</li>
              <li>macOS / Windows / Linux</li>
              <li>{t('审计日志可查询')}</li>
            </ul>
          </AnimatedContent>
        </div>

        <AnimatedContent
          trigger="mount"
          distance={40}
          duration={0.95}
          delay={0.15}
          blur={6}
          className="hero-visual"
        >
          <TiltedCard
            autoHeight
            containerWidth="100%"
            className="hero-tilt"
            rotateAmplitude={7}
            perspective={1500}
            scaleOnHover={1.012}
            smoothness={0.55}
            glare={0.48}
            glareColor="#a9c6ff"
            radius={16}
            shadow={0.55}
            floating
            trackWindow
            gyroscope={false}
            intro
            introDelay={0.2}
          >
            <HeroConsole />
          </TiltedCard>
        </AnimatedContent>
      </div>

      <div className="container hero-rail">
        <SignalRail />
      </div>
    </section>
  );
}
