import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {NODE_LINE_ELEMENT_ID} from './src/clientModules/nodeLineElement.mjs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'GUARDIAN',
  tagline:
    'Green, user-guided, auditable edge AI for renewable-storage monitoring and operations-center co-piloting',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    faster: {
      // The site is built from a clean checkout (in CI, and locally after
      // `npm run clear`), so an on-disk bundler cache is not reused; disabling
      // it cuts peak build memory by roughly 90 MB and keeps the build within
      // a 512 MB container.
      rspackPersistentCache: false,
    },
  },

  // Set the production url of this site here
  url: 'https://edge-guardian.eu',
  // Set the /<baseUrl>/ pathname under which the site is served
  baseUrl: '/',

  organizationName: 'Ratio1',
  projectName: 'GUARDIAN-ELIAS-pub',

  // Broken internal links fail the build; external links are not checked by these settings.
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    mermaid: true,
    // Documented replacement for the deprecated top-level
    // `onBrokenMarkdownLinks` config option (Docusaurus 3.10).
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  // Even if this site doesn't use internationalization, this field sets
  // useful metadata like html lang.
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  clientModules: ['./src/clientModules/nodeLine.mjs'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: {
          blogTitle: 'News',
          blogDescription: 'News and articles from the GUARDIAN project.',
          blogSidebarTitle: 'All news',
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      // Fully local search index, built at compile time — no external
      // service, no tracking, no network calls at runtime.
      {
        hashed: true,
        language: ['en'],
        indexDocs: true,
        indexBlog: true,
        indexPages: false,
        docsRouteBasePath: '/docs',
        blogRouteBasePath: '/blog',
      },
    ],
  ],

  themeConfig: {
    // No analytics, no external fonts, no tracking of any kind.
    image: 'img/social-card.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'GUARDIAN',
      // The visible title already names the link, so the mark is decorative.
      logo: {
        alt: '',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/docs/about', label: 'About', position: 'left'},
        {to: '/docs/project/deliverables', label: 'Deliverables', position: 'left'},
        {to: '/docs/results', label: 'Results', position: 'left'},
        {to: '/blog', label: 'News', position: 'left'},
        {href: 'https://app.edge-guardian.eu/app', label: 'Test app', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Project',
          items: [
            {label: 'About GUARDIAN', to: '/docs/about'},
            {label: 'ELIAS & The Open Call', to: '/docs/elias'},
            {label: 'Work Plan', to: '/docs/project/work-plan'},
            {label: 'Technology', to: '/docs/technology/ratio1-platform'},
            {label: 'Use Cases', to: '/docs/use-cases/energy-monitoring'},
            {label: 'Results', to: '/docs/results'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'News', to: '/blog'},
            {label: 'Test app', href: 'https://app.edge-guardian.eu/app'},
            {label: 'Contact & Imprint', to: '/docs/contact'},
            {
              label: 'GitHub',
              href: 'https://github.com/Ratio1/GUARDIAN-ELIAS-pub',
            },
          ],
        },
      ],
      // The European Union emblem (the official "Funded by the European Union"
      // file in its version for dark backgrounds) and the ELIAS project logo,
      // as article 6.1 of the funding agreement asks. Both are used unmodified
      // and without a link. The ELIAS logo has dark colors, so it sits on its
      // own small white panel. The marks are plain images in the footer text,
      // above the funding statement (see src/css/custom.css).
      copyright: [
        '<div class="footer__marks">' +
          '<img class="footer__eu-emblem" src="/img/eu-emblem-funded-by-the-eu.png" alt="European Union emblem with the statement “Funded by the European Union”" width="251" height="56">' +
          '<span class="footer__elias-panel"><img class="footer__elias-logo" src="/img/elias-logo.svg" alt="ELIAS project logo" width="104" height="45"></span>' +
          '</div>',
        '<p class="footer__eu-disclaimer">The GUARDIAN project has indirectly received funding from the European Union’s Horizon Europe research and innovation action programme, via the ELIAS – Open Call #2 issued and executed under the ELIAS project (Grant Agreement no. 101120237). Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union. Neither the European Union nor the granting authority can be held responsible for them.</p>',
        '<p class="footer__eu-disclaimer">This website reflects only the authors’ views; the European Commission and the ELIAS Consortium are not liable for any use that may be made of the information contained therein.</p>',
        `<p class="footer__licence">Copyright © 2026 Naeural SRL. Site content licensed under CC BY 4.0, excluding the EU emblem and other names, logos and marks (see LICENSE-content.md); site configuration code licensed under MIT (see LICENSE).</p>`,
        // Empty in the built pages. The server answers /node-line.json when it
        // knows the node's id, and src/clientModules/nodeLine.mjs fills this
        // paragraph with it (see scripts/node-id.mjs and DEPLOY.md).
        `<p class="footer__node" id="${NODE_LINE_ELEMENT_ID}" hidden></p>`,
      ].join(''),
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    // The defaults of the docs, blog and Mermaid themes, written out in a fixed
    // order. Left implicit, the order in which the themes add them to the
    // configuration can vary between builds, and with it the name of the main
    // script, which would make two builds of the same sources differ.
    docs: {
      versionPersistence: 'localStorage',
      sidebar: {hideable: false, autoCollapseCategories: false},
    },
    blog: {
      sidebar: {groupByYear: true},
    },
    mermaid: {
      theme: {dark: 'dark', light: 'default'},
      options: {},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
