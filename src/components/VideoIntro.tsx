import { useLocale } from '../i18n';

const SRC = '/axivow-intro.mp4';

export default function VideoIntro() {
  const { locale, t } = useLocale();
  const zh = locale === 'zh';

  return (
    <section className="section video-section" id="intro">
      <div className="container">
        <div className="section-head video-head">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            INTRO FILM · 47s
          </p>
          <h2 style={{ wordBreak: 'keep-all', textWrap: 'balance' }}>
            {zh ? '47 秒看懂 Axivow 在拦什么' : 'See what Axivow blocks in 47 seconds'}
          </h2>
        </div>

        <div className="video-frame">
          <video
            className="intro-video"
            controls
            playsInline
            preload="metadata"
            poster="/og.jpg"
            aria-label={t('Axivow 产品介绍视频')}
          >
            <source src={SRC} type="video/mp4" />
            <track
              kind="subtitles"
              src="/axivow-intro.zh-CN.vtt"
              srcLang="zh-CN"
              label="中文"
              default
            />
          </video>
          <div className="video-meta">
            <span>{zh ? '产品介绍 · 中文配音 + 中文字幕' : 'Product intro · Chinese narration, Chinese subtitles'}</span>
            <a className="video-download" href={SRC} download="Axivow-Vivian.mp4">
              {zh ? '下载视频' : 'Download video'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
