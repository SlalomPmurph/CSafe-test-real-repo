import React from 'react';
import { Text, View } from 'react-native';
import { storiesOf } from '@storybook/react-native/dist/V6';

storiesOf('App', module)
  .add('Default', () => (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Hello Storybook!</Text>
    </View>
  ));
