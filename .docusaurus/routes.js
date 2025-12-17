import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/hackhatonBook/__docusaurus/debug',
    component: ComponentCreator('/hackhatonBook/__docusaurus/debug', 'c1a'),
    exact: true
  },
  {
    path: '/hackhatonBook/__docusaurus/debug/config',
    component: ComponentCreator('/hackhatonBook/__docusaurus/debug/config', '20a'),
    exact: true
  },
  {
    path: '/hackhatonBook/__docusaurus/debug/content',
    component: ComponentCreator('/hackhatonBook/__docusaurus/debug/content', '316'),
    exact: true
  },
  {
    path: '/hackhatonBook/__docusaurus/debug/globalData',
    component: ComponentCreator('/hackhatonBook/__docusaurus/debug/globalData', '3b4'),
    exact: true
  },
  {
    path: '/hackhatonBook/__docusaurus/debug/metadata',
    component: ComponentCreator('/hackhatonBook/__docusaurus/debug/metadata', '891'),
    exact: true
  },
  {
    path: '/hackhatonBook/__docusaurus/debug/registry',
    component: ComponentCreator('/hackhatonBook/__docusaurus/debug/registry', '445'),
    exact: true
  },
  {
    path: '/hackhatonBook/__docusaurus/debug/routes',
    component: ComponentCreator('/hackhatonBook/__docusaurus/debug/routes', 'fe1'),
    exact: true
  },
  {
    path: '/hackhatonBook/docs',
    component: ComponentCreator('/hackhatonBook/docs', 'ab1'),
    routes: [
      {
        path: '/hackhatonBook/docs',
        component: ComponentCreator('/hackhatonBook/docs', '1da'),
        routes: [
          {
            path: '/hackhatonBook/docs',
            component: ComponentCreator('/hackhatonBook/docs', '06b'),
            routes: [
              {
                path: '/hackhatonBook/docs/intro',
                component: ComponentCreator('/hackhatonBook/docs/intro', '437'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-1/',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-1/', '220'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-1/chapter-1',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-1/chapter-1', 'a08'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-1/chapter-2',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-1/chapter-2', '177'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-2/',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-2/', '20c'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-2/chapter-1',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-2/chapter-1', '234'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-2/chapter-2',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-2/chapter-2', 'b4a'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-3/',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-3/', 'e57'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-3/chapter-1',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-3/chapter-1', '109'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-3/chapter-2',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-3/chapter-2', '29b'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-4/',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-4/', '0d4'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-4/chapter-1',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-4/chapter-1', '472'),
                exact: true,
                sidebar: "modulesSidebar"
              },
              {
                path: '/hackhatonBook/docs/modules/module-4/chapter-2',
                component: ComponentCreator('/hackhatonBook/docs/modules/module-4/chapter-2', 'a2f'),
                exact: true,
                sidebar: "modulesSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/hackhatonBook/',
    component: ComponentCreator('/hackhatonBook/', '6a3'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
