import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchBar() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.searchBox} onPress={() => router.push('/vue-hub' as any)}>
        <Ionicons name="search" size={18} color="rgba(255,255,255,0.9)" />
        <Text style={styles.placeholder}>请输入您想搜索的功能/服务</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.scanBtn} onPress={() => router.push('/vue-hub' as any)}>
        <Ionicons name="scan-outline" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, gap: 12 },
  searchBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.22)', borderRadius: 20,
    paddingHorizontal: 14, height: 38, gap: 8,
    borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.4)',
  },
  placeholder: { fontSize: 14, color: 'rgba(255,255,255,0.95)' },
  scanBtn: { width: 34, height: 38, justifyContent: 'center', alignItems: 'center' },
});
