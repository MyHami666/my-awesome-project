/**
 * Hero 组件 - 首页首屏区域
 * 包含大标题、简介和头像，使用深色主题和渐变色强调
 */

interface HeroProps {
  /** 主标题 */
  title?: string;
  /** 副标题或简介 */
  subtitle?: string;
  /** 头像图片地址，不传则显示渐变占位 */
  avatarSrc?: string;
  /** 头像 alt 文本 */
  avatarAlt?: string;
}

export default function Hero({
  title = '你好，我是创作者',
  subtitle = '欢迎来到我的作品集。这里展示我的项目与技能，期待与你交流。',
  avatarSrc,
  avatarAlt = '头像',
}: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      {/* 背景渐变光晕 */}
      <div
        className="absolute inset-0 -z-10 opacity-30"
        aria-hidden
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99, 102, 241, 0.4), transparent), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(236, 72, 153, 0.2), transparent)',
        }}
      />

      {/* 头像 */}
      <div className="mb-8">
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt={avatarAlt}
            loading="lazy"
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover ring-4 ring-white/10 shadow-2xl"
          />
        ) : (
          <div
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center text-4xl sm:text-5xl font-bold text-white/90 shadow-2xl ring-4 ring-white/10"
            style={{
              background:
                'linear-gradient(135deg, #6366f1 0%, #ec4899 50%, #22c55e 100%)',
            }}
          >
            {title.charAt(0)}
          </div>
        )}
      </div>

      {/* 大标题 - 渐变色文字 */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-6 max-w-4xl">
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(90deg, #6366f1, #ec4899, #22c55e)',
            WebkitBackgroundClip: 'text',
          }}
        >
          {title}
        </span>
      </h1>

      {/* 简介 */}
      <p className="text-lg sm:text-xl text-white/80 text-center max-w-2xl leading-relaxed">
        {subtitle}
      </p>
    </section>
  );
}
