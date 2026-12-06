import React, { useRef, useState, useEffect } from 'react';
import { BackHandler, Platform, ActivityIndicator, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function SiteView({ url }) {
  const ref = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  if (Platform.OS !== 'android') return undefined;
  const sub = BackHandler.addEventListener('hardwareBackPress', () => {
    if (canGoBack && ref.current) {
      ref.current.goBack();
      return true;
    }
    return false;
  });
  return () => sub.remove();
}, [canGoBack]);

return (
  <SafeAreaView style={styles.container}>
<WebView
  ref={ref}
  source={{ uri: url }}
onNavigationStateChange={(s) => setCanGoBack(s.canGoBack)}
onLoadStart={() => setLoading(true)}
onLoadEnd={() => setLoading(false)}
javaScriptEnabled
domStorageEnabled
sharedCookiesEnabled
thirdPartyCookiesEnabled
allowsBackForwardNavigationGestures
pullToRefreshEnabled
setSupportMultipleWindows={false}
/>
{loading && (
  <View style={styles.loader}>
<ActivityIndicator size="large" />
  </View>
 )}
</SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  loader: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center' },
});
