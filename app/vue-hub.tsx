import { useRouter } from 'expo-router';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

/** Vue 版页面集中入口，从「我的 → Vue 版功能」进入，不影响官方 1:1 界面。 */
const VUE_PAGES = [
  { title: '收入纳税明细查询', path: '/tax-deatils-search' },
  { title: '纳税记录开具', path: '/ht-records-opener' },
  { title: '税款计算', path: '/tax-jisuan' },
  { title: '申报查询', path: '/declaration-query' },
  { title: '家庭成员信息', path: '/family-information' },
  { title: '银行卡', path: '/bank-card' },
  { title: '个人信息', path: '/my-info' },
  { title: '任职受雇信息', path: '/company-list' },
  { title: 'Vue 首页', path: '/home' },
];

export default function VueHubScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Vue 版功能</Text>
        <View style={styles.headerRight} />
      </View>
      <ScrollView style={styles.scroll}>
        {VUE_PAGES.map((p) => (
          <TouchableOpacity
            key={p.path}
            style={styles.row}
            onPress={() => router.push({ pathname: '/vue-web', params: { path: p.path } })}
          >
            <Text style={styles.rowText}>{p.title}</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
          </TouchableOpacity>
        ))}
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
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.white, padding: 16, borderRadius: 10, marginBottom: 8 },
  rowText: { fontSize: 15, color: Colors.textPrimary },
});
