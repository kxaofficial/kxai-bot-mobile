import React from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import SiteView from './components/SiteView';

const APP_URL = 'https://doable-web.onrender.com';

export default function App() {
    return (
          <View style={styles.container}>
      <StatusBar style="auto" />
            <SiteView url={APP_URL} />
      </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#ffffff' },
});
