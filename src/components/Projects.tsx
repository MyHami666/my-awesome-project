/**
 * Projects 组件 - 项目展示列表。
 * 使用项目数据数组渲染卡片列表，每个卡片包含截图、标题、描述和技术栈标签。
 */

import type { Project } from '../data/projects';
import { projects } from '../data/projects';

interface ProjectsProps {
  /** 如果传入则覆盖默认项目列表，方便复用组件 */
  items?: Project[];
  /** 可选标题，默认值为“项目展示” */
  title?: string;
}

export default function Projects({
  items = projects,
  title = '项目展示',
}: ProjectsProps) {
  return (
    <section className="px-6 py-16 sm:py-20 max-w-6xl mx-auto" id="projects">
      {/* 标题 */}
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">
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
        </h2>
        <p className="text-sm sm:text-base text-white/70">
          精选项目，展示我的设计与开发能力。
        </p>
      </div>

      {/* 项目卡片网格 */}
      <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((project) => (
          <article
            key={project.id}
            className="group relative overflow-hidden rounded-2xl bg-[#111111] border border-white/5 shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl"
          >
            {/* 渐变边框光晕 */}
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-hidden
              style={{
                background:
                  'linear-gradient(135deg, rgba(99,102,241,0.35), rgba(236,72,153,0.35), rgba(34,197,94,0.35))',
                maskImage:
                  'radial-gradient(circle at 0 0, transparent 0, transparent 40%, black 60%)',
              }}
            />

            {/* 截图 */}
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* 顶部渐变遮罩，提升文字可读性（保留扩展空间） */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                aria-hidden
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                }}
              />
            </div>

            {/* 文本内容 */}
            <div className="p-5 sm:p-6 flex flex-col gap-3">
              <header>
                <h3 className="text-lg sm:text-xl font-semibold mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  {project.description}
                </p>
              </header>

              {/* 技术栈标签 */}
              {project.techStack?.length ? (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.techStack.map((tag) => (
                    <li
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/80 border border-white/10"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              ) : null}

              {/* 底部链接（如果有） */}
              {project.link ? (
                <div className="mt-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-sm font-medium text-white/80 hover:text-white transition-colors"
                  >
                    查看项目
                    <span className="ml-1 text-base" aria-hidden>
                      ↗
                    </span>
                  </a>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

