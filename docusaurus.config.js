// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import { themes as prismThemes } from "prism-react-renderer";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "mcenahle.dev",
  tagline: "My dev journey",
  favicon: "favicon.ico",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://mcenahle.dev",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "mcenahle", // Usually your GitHub org/user name.
  projectName: "mcenahle.dev", // Usually your repo name.

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "zh-Hans",
    locales: ["zh-Hans"],
  },

  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        language: ["en", "zh"],
        docsRouteBasePath: "/",
        blogRouteBasePath: "/posts",
      },
    ],
  ],

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: "./sidebars.js",
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: "https://github.com/mcenahle/mcenahle.dev/tree/main/",
          routeBasePath: "/",
        },
        blog: {
          blogTitle: "开发博客",
          routeBasePath: "posts",
          showReadingTime: true,
          blogSidebarTitle: "所有开发博客文章",
          blogSidebarCount: "ALL",
          postsPerPage: 5,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: "https://github.com/mcenahle/mcenahle.dev/tree/main/",
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: "img/docusaurus-social-card.jpg",
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: "mcenahle.dev",
        logo: {
          alt: "My Site Logo",
          src: "favicon.svg",
        },
        items: [
          /* {
            type: "docSidebar",
            sidebarId: "tutorialSidebar",
            position: "left",
            label: "关于我",
          }, */
          { to: "/my/", label: "关于我", position: "left" },
          { to: "/projects/", label: "作品展示", position: "left" },
          { to: "/site-development/", label: "网站建设", position: "left" },
          {
            to: "/contributing-community/",
            label: "贡献社区",
            position: "left",
          },
          { to: "/signature/", label: "SSH Key", position: "left" },
          { to: "/posts/", label: "开发博客", position: "left" },
          {
            href: "https://github.com/mcenahle/mcenahle.dev/",
            label: "本网站源代码",
            position: "right",
          },
        ],
      },
      footer: {
        style: "dark",
        links: [
          {
            title: "关于我本人",
            items: [
              {
                label: "关于我",
                to: "/my/",
              },
            ],
          },
          {
            title: "网站开发和建设",
            items: [
              {
                label: "我的 vibe coding 思想",
                to: "/my-vibe-coding/",
              },
              {
                label: "开发博客",
                to: "/posts/",
              },
            ],
          },
          {
            title: "贡献社区",
            items: [
              {
                label: "提出的合并的 pr",
                to: "/contributing-community/pr/",
              },
              {
                label: "提出的采纳的 issues",
                to: "/contributing-community/issue/",
              },
            ],
          },
          {
            title: "资源",
            items: [
              {
                label: "mozilla 开发者",
                href: "https://developer.mozilla.org/zh-CN/",
              },
              {
                label: "GitHub",
                href: "https://github.com",
              },
              {
                label: "linux.do",
                href: "https://linux.do",
              },
            ],
          },
        ],
        copyright: `<a href="https://icp.gov.moe/20270443.html" target="_blank" class="no-underline"><img src="/img/moeicp-logo.svg" alt="萌ICP备案徽标" />&nbsp;<u>萌ICP备20270443号</u></a><br />Copyright © 2026-2027 mcenahle. Built with <a href="https://docusaurus.io" target="_blank"><u>Docusaurus</u></a>.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ["diff"],
      },
    }),
};

export default config;
