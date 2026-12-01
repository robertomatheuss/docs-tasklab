import {themes as prismThemes} from 'prism-react-renderer';
export default {
  title: 'TaskLab', tagline: 'Um pequeno laboratório para criar e consultar tarefas',
  favicon: 'img/favicon.ico', url: 'https://robertomatheuss.github.io', baseUrl: '/docs-tasklab/',
  organizationName: 'robertomatheuss', projectName: 'docs-tasklab', trailingSlash: false,
  onBrokenLinks: 'throw', i18n: {defaultLocale: 'pt-BR', locales: ['pt-BR']},
  markdown: {mermaid: true}, themes: ['@docusaurus/theme-mermaid'],
  presets: [['classic', {docs: {sidebarPath: './sidebars.js', editUrl: 'https://github.com/robertomatheuss/docs-tasklab/tree/main/'},
    blog: {showReadingTime: true, editUrl: 'https://github.com/robertomatheuss/docs-tasklab/tree/main/'},
    theme: {customCss: './src/css/custom.css'}}]],
  themeConfig: {navbar: {title: 'TaskLab', logo: {alt: 'Símbolo TaskLab', src: 'img/tasklab.svg'}, items: [
    {type: 'docSidebar', sidebarId: 'tutorialSidebar', position: 'left', label: 'Documentação'},
    {to: '/blog', label: 'Novidades', position: 'left'}, {to: '/sobre', label: 'Sobre', position: 'left'},
    {href: 'https://github.com/robertomatheuss/docs-tasklab', label: 'GitHub', position: 'right'}]},
    footer: {style: 'dark', links: [{title: 'Projeto', items: [{label: 'Documentação', to: '/docs/intro'}, {label: 'Código do TaskLab', href: 'https://github.com/ZeNeto1/cucumber-e2e-ifal'}]}], copyright: `Documentação acadêmica • IFAL • ${new Date().getFullYear()}`},
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula}}
};
