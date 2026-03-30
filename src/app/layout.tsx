import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Pacer | 企业 Agent 一站式解决方案',
    template: '%s | Pacer',
  },
  description:
    'Pacer 是专业的企业 AI 智能体解决方案提供商，致力于帮助企业快速实现 AI 转型，打造专属智能体生态。',
  keywords: [
    'Pacer',
    'AI Agent',
    '企业智能体',
    'AI 解决方案',
    '智能客服',
    '知识库',
    '流程自动化',
    '企业 AI',
    '数字化转型',
  ],
  authors: [{ name: 'Pacer Team', url: 'https://pacer.ai' }],
  generator: 'Pacer',
  icons: {
    icon: '/logo.png',
  },
  openGraph: {
    title: 'Pacer | 企业 Agent 一站式解决方案',
    description:
      '以速度定义未来，用智能领跑时代。Pacer 助力企业 AI 转型。',
    url: 'https://pacer.ai',
    siteName: 'Pacer',
    locale: 'zh_CN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh-CN" className="dark">
      <body className={`antialiased`}>
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
