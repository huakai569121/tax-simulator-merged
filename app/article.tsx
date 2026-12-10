import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

/** 首页新闻/公告/专题的通用详情页，让每个入口点进去都有内容。 */
export default function ArticleScreen() {
  const router = useRouter();
  const { title, date } = useLocalSearchParams<{ title?: string; date?: string }>();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>详情</Text>
        <View style={styles.headerRight} />
      </View>
      <ScrollView style={styles.scroll}>
        <Text style={styles.title}>{title || '功能介绍'}</Text>
        {date && <Text style={styles.date}>{date}</Text>}
        <View style={styles.body}>
          <Text style={styles.para}>
            本页为演示内容。个人所得税 App 界面复刻工具仅供学习与界面练习使用，所有数据均为虚构样例，不连接税务系统，不产生真实申报。
          </Text>
          <Text style={styles.para}>
            您可以在「收入纳税明细」中新增、修改、复制演示记录；在「专项附加扣除」中填报子女教育、住房贷款利息等项目；在「我的」中维护家庭成员、任职受雇与银行卡信息。所有修改仅保存在本机。
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.pageBg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 13, backgroundColor: Colors.white },
  back: { flexDirection: 'row', alignItems: 'center', width: 70 },
  backText: { fontSize: 16, color: Colors.primary },
  headerTitle: { fontSize: 18, fontWeight: '600', color: Colors.textPrimary, flex: 1, textAlign: 'center' },
  headerRight: { width: 70 },
  scroll: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', color: Colors.textPrimary, lineHeight: 28 },
  date: { fontSize: 13, color: Colors.textTertiary, marginTop: 10 },
  body: { backgroundColor: Colors.white, borderRadius: 12, padding: 16, marginTop: 18 },
  para: { fontSize: 15, color: Colors.textSecondary, lineHeight: 24, marginBottom: 14 },
});
