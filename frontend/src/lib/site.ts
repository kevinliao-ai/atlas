export const siteConfig = {
  // 基础信息
  name: 'ChatGPT Atlas',
  title:
    'ChatGPT Atlas - The Browser with ChatGPT Built In',
  description:
    'ChatGPT Atlas is a new web browser built with ChatGPT at its core. AI gives us a rare moment to rethink what it means to use the web. Experience seamless AI integration with your browsing.',

  // 多语言支持
  locales: ['en'],
  defaultLocale: 'en',

  // 关键词优化
  keywords: [
    // 主关键词
    'ChatGPT Atlas',
    'AI Browser',
    'ChatGPT Browser',
    'AI Web Browser',
    // 长尾关键词
    'Browser with AI',
    'Intelligent Browser',
    'ChatGPT Integration',
    'AI Assistant Browser',
    'Smart Web Browser',
    'Agent Mode Browser',
    'AI-Powered Browsing',
    'ChatGPT Built-in',
    // 英文关键词
    'AI Browser',
    'ChatGPT Atlas',
    'Intelligent Web Browser',
    'AI Assistant',
    'Browser Agent',
    'AI Navigation',
  ],

  // 网站基础信息
  url: 'https://chatgpt.com/atlas',
  siteName: 'ChatGPT Atlas - The Browser with ChatGPT Built In',
  locale: 'en',
  themeColor: '#10A37F',
  backgroundColor: '#FFFFFF',

  // 社交媒体配置
  social: {
    twitter: {
      card: 'summary_large_image',
      site: '@OpenAI',
      creator: '@OpenAI',
      image: '/images/og-image.jpg',
    },
    openGraph: {
      type: 'website',
      locale: 'en',
      url: 'https://chatgpt.com/atlas',
      title: 'ChatGPT Atlas - The Browser with ChatGPT Built In',
      description:
        'A new web browser built with ChatGPT at its core. Experience AI-powered browsing with agent mode, browser memories, and intelligent assistance.',
      siteName: 'ChatGPT Atlas',
      images: [
        {
          url: '/images/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'ChatGPT Atlas - The Browser with ChatGPT Built In',
          type: 'image/jpeg',
        },
      ],
    },
  },

  // 外部链接
  links: {
    github: 'https://github.com/openai',
    twitter: 'https://twitter.com/OpenAI',
    discord: 'https://discord.gg/openai',
    documentation: 'https://help.openai.com',
    download: 'https://chatgpt.com/atlas',
  },

  // SEO 元数据
  metadata: {
    // 爬虫指令
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    // 规范链接
    canonical: 'https://chatgpt.com/atlas',
    alternates: {
      canonical: '/',
      languages: {
        'en-US': 'https://chatgpt.com/atlas',
      },
    },

    // 版权信息
    authors: [
      { name: 'OpenAI Team' },
      { name: 'OpenAI', url: 'https://openai.com' },
    ],
    publisher: 'OpenAI',
    copyright: `© ${new Date().getFullYear()} OpenAI. All rights reserved.`,

    // 内容分级
    rating: 'general',

    // 其他元数据
    applicationName: 'ChatGPT Atlas',
    generator: 'Next.js',
    referrer: 'origin-when-cross-origin',
    keywords: ['AI', 'Browser', 'ChatGPT', 'Agent Mode'],

    // 社交媒体卡片
    twitter: {
      card: 'summary_large_image',
      title: 'ChatGPT Atlas - The Browser with ChatGPT Built In',
      description: 'A new web browser built with ChatGPT at its core',
      images: ['/images/og-image.jpg'],
    },

    // 结构化数据
    other: {
      'google-site-verification': 'your-google-verification-code',
      'msvalidate.01': 'your-bing-verification-code',
      'yandex-verification': 'your-yandex-verification-code',
    },
  },

  // 结构化数据 (JSON-LD)
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ChatGPT Atlas',
    applicationCategory: 'Web Browser',
    operatingSystem: 'macOS, Windows, iOS, Android',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: 'The browser with ChatGPT built in',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '10000',
    },
  },
};

export type SiteConfig = typeof siteConfig;
