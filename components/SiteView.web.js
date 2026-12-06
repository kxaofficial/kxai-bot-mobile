import React from 'react';
import { View } from 'react-native';

export default function SiteView({ url }) {
  return (
    <View style={{ flex: 1 }}>
<iframe src={url} title="Kxai bot" style={{ border: 0, width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }} allow="clipboard-write; microphone; camera" />
  </View>
);
}
