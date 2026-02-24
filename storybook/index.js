import AsyncStorage from '@react-native-async-storage/async-storage';
import { configure, getStorybookUI } from '@storybook/react-native/dist/V6';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.hideAsync();

const storyFiles = [
  require('../App.stories.js'),
  require('../src/components/Button.stories.js'),
];

configure(() => {
  storyFiles.forEach(f => f);
}, module);

const StorybookUIRoot = getStorybookUI({
  storage: {
    getItem: AsyncStorage.getItem,
    setItem: AsyncStorage.setItem,
  },
});

export default StorybookUIRoot;
