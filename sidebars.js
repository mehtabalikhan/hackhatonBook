// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  modulesSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      items: ['intro'],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 1: ROS 2 Middleware & URDFs',
      items: [
        'modules/module-1/index',
        'modules/module-1/chapter-1',
        'modules/module-1/chapter-2',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 2: Physics Simulation & Digital Twins',
      items: [
        'modules/module-2/index',
        'modules/module-2/chapter-1',
        'modules/module-2/chapter-2',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 3: Perception & VSLAM',
      items: [
        'modules/module-3/index',
        'modules/module-3/chapter-1',
        'modules/module-3/chapter-2',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action & Workflows',
      items: [
        'modules/module-4/index',
        'modules/module-4/chapter-1',
        'modules/module-4/chapter-2',
      ],
      collapsed: false,
    },
  ],
};

module.exports = sidebars;