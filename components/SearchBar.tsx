import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SearchBar() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.searchBox} onPress={() => router.push('/vue-hub' as any)}>
        <Ionicons name="search" size={18} color="#9AA8B8" />
        <Text style={styles.placeholder}>请输入您想搜索的功能/服务</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.scanBtn} onPress={() => router.push('/vue-hub' as any)}>
        <Ionicons name="scan-outline" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 10, gap: 12 },
  searchBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#EEF4FD', borderRadius: 20,
    paddingHorizontal: 14, height: 38, gap: 8,
  },
  placeholder: { fontSize: 14, color: '#9AA8B8' },
  scanBtn: { width: 30, height: 38, justifyContent: 'center', alignItems: 'center' },
});
