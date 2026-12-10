import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

export default function FeedbackScreen() {
  const router = useRouter();
  const [text, setText] = useState('');
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>我要咨询</Text>
        <View style={styles.headerRight} />
      </View>
      <ScrollView style={styles.scroll}>
        <View style={styles.block}>
          <Text style={styles.tip}>有问题或建议？在这里留言，内容仅保存在本机演示。</Text>
          <TextInput
            style={styles.input}
            multiline
            placeholder="请输入咨询内容"
            value={text}
            onChangeText={setText}
          />
          <TouchableOpacity style={styles.submit} onPress={() => setText('')}>
            <Text style={styles.submitText}>提交</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F3F7' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 13, backgroundColor: Colors.white },
  back: { flexDirection: 'row', alignItems: 'center', width: 70 },
  backText: { fontSize: 16, color: Colors.primary },
  headerTitle: { fontSize: 18, fontWeight: '600', color: Colors.textPrimary, flex: 1, textAlign: 'center' },
  headerRight: { width: 70 },
  scroll: { flex: 1, padding: 12 },
  block: { backgroundColor: Colors.white, borderRadius: 12, padding: 16 },
  tip: { fontSize: 14, color: Colors.textSecondary, marginBottom: 14 },
  input: { borderWidth: 1, borderColor: Colors.border, borderRadius: 8, padding: 12, minHeight: 160, fontSize: 15, color: Colors.textPrimary, textAlignVertical: 'top' },
  submit: { backgroundColor: Colors.primary, borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginTop: 16 },
  submitText: { fontSize: 16, color: Colors.white },
});
