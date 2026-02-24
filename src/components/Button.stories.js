import React from 'react';
import { storiesOf } from '@storybook/react-native/dist/V6';
import { Button } from './Button.js';

storiesOf('Button', module)
  .add('Default', () => <Button title="Test button so please click me if you dare" />);
