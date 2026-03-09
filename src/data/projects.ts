/**
 * 项目数据定义与示例列表。
 * 后续可以在此文件中自由增删项目。
 */

/** 单个项目的结构定义 */
export interface Project {
  /** 项目唯一标识，用于渲染 key */
  id: string;
  /** 项目标题 */
  title: string;
  /** 简短项目描述 */
  description: string;
  /** 项目截图地址（可为本地 /public 路径或外链） */
  image: string;
  /** 技术栈标签，例如 ['React', 'TypeScript'] */
  techStack: string[];
  /** 可选：项目链接（GitHub / Demo 等） */
  link?: string;
}

/** 示例项目列表，可根据需要替换为真实数据 */
export const projects: Project[] = [
  {
    id: 'portfolio-site',
    title: '个人作品集网站',
    description: '使用 React、TypeScript 和 Tailwind CSS 构建的个人作品集网站，展示项目与技能。',
    image: '/images/projects/portfolio.png',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    link: '#',
  },
  {
    id: 'design-system',
    title: 'UI 组件库 / Design System',
    description: '一套可复用的前端组件库，支持深色模式与无障碍访问。',
    image: '/images/projects/design-system.png',
    techStack: ['React', 'Storybook', 'Tailwind CSS'],
    link: '#',
  },
  {
    id: 'dashboard',
    title: '数据可视化仪表盘',
    description: '实时展示关键指标的管理后台仪表盘，支持响应式布局和图表交互。',
    image: '/images/projects/dashboard.png',
    techStack: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS'],
    link: '#',
  },
];

