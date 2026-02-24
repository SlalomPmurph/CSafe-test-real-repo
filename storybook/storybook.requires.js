import { start } from '@storybook/react-native';

const annotations = [
  require('@storybook/react-native/dist/preview'),
];

const storyEntries = [
  {
    titlePrefix: '',
    directory: '..',
    files: '**/*.stories.?(js|jsx)',
    importPathMatcher: /^\.\.\/.*\.stories\.(js|jsx)$/,
    req: {
      keys: () => ['../App.stories.js'],
      resolve: (key) => key,
      id: '../App.stories.js',
      '../App.stories.js': require('../App.stories.js'),
    },
  },
];

const view = start({
  annotations,
  storyEntries,
});

export { view };
