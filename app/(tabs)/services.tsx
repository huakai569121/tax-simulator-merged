import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

/** Vue 版业务页面入口，对应 vue-src/src/router/modules 下的路由。 */
const VUE_PAGES = [
  { title: '收入纳税明细查询', desc: '年度 / 税种 / 所得类型筛选', path: '/tax-deatils-search', icon: 'list-outline' as const },
  { title: '纳税记录开具', desc: '生成并查看纳税记录', path: '/ht-records-opener', icon: 'document-text-outline' as const },
  { title: '税款计算', desc: '年度应纳税额试算', path: '/tax-jisuan', icon: 'calculator-outline' as const },
  { title: '申报查询', desc: '查询申报记录', path: '/declaration-query', icon: 'checkmark-done-outline' as const },
  { title: '家庭成员信息', desc: '专项附加扣除家庭成员', path: '/family-information', icon: 'people-outline' as const },
  { title: '银行卡', desc: '银行卡维护', path: '/bank-card', icon: 'card-outline' as const },
  { title: '个人信息', desc: '基本信息 / 证件信息', path: '/my-info', icon: 'person-outline' as const },
  { title: '任职受雇信息', desc: '任职单位列表与详情', path: '/company-list', icon: 'business-outline' as const },
  { title: 'Vue 首页', desc: '浏览 Vue 版完整首页', path: '/home', icon: 'home-outline' as const },
];

export default function ServicesScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>办&amp;查</Text>
        <Text style={styles.subtitle}>Vue 版业务页面（共 {VUE_PAGES.length} 项）</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {VUE_PAGES.map((item) => (
          <TouchableOpacity
            key={item.path}
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => router.push({ pathname: '/vue-web', params: { path: item.path } })}
          >
            <View style={styles.iconBox}>
              <Ionicons name={item.icon} size={22} color={Colors.primary} />
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc}>{item.desc}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.pageBg },
  header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 10 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.textPrimary },
  subtitle: { fontSize: 13, color: Colors.textSecondary, marginTop: 4 },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 14,
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.iconBlueBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBody: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: Colors.textPrimary },
  cardDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 3 },
});
