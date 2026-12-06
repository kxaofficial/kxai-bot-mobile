import React from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import SiteView from '../components/SiteView';

const APP_URL = 'https://doable-web.onrender.com';

export default function Index() {
  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <StatusBar style="auto" />
      <SiteView url={APP_URL} />
    </View>View>
    );
}
