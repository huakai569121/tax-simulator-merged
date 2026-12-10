import { Stack, useLocalSearchParams } from 'expo-router';
import { WebView } from 'react-native-webview';
import { StyleSheet, View } from 'react-native';
import { Colors } from '@/constants/colors';

/**
 * Vue 版页面承载容器。
 * vue-src 构建产物在 CI 中注入 android/app/src/main/assets/vue-dist，
 * 这里用 file:// 直接加载本地 index.html，配合 Vue 的 hash 路由进入具体页面。
 */
export default function VueWebScreen() {
  const { path } = useLocalSearchParams<{ path?: string }>();
  const hash = path ? `#${path}` : '';
  const uri = `file:///android_asset/vue-dist/index.html${hash}`;

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Vue 版功能',
          headerShown: true,
          headerTintColor: Colors.textPrimary,
          headerStyle: { backgroundColor: Colors.white },
        }}
      />
      <WebView
        source={{ uri }}
        style={styles.webview}
        javaScriptEnabled
        domStorageEnabled
        allowFileAccess
        allowFileAccessFromFileURLs
        allowUniversalAccessFromFileURLs
        originWhitelist={['*']}
        startInLoadingState
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  webview: { flex: 1, backgroundColor: Colors.white },
});
