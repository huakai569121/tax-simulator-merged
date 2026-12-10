import { useRouter } from 'expo-router';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

export default function AboutScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>关于&更新</Text>
        <View style={styles.headerRight} />
      </View>
      <ScrollView style={styles.scroll}>
        <View style={styles.brand}>
          <Text style={styles.appName}>个人所得税</Text>
          <Text style={styles.version}>版本 V2.1.5（1:1 复刻版）</Text>
        </View>
        <View style={styles.block}>
          <Text style={styles.blockTitle}>这是什么</Text>
          <Text style={styles.text}>按个人所得税 App 的界面与操作习惯制作的非官方本地练习工具。所有数据均为演示样例，保存在本机，不连接税务系统，不提供报税或申报流程。</Text>
        </View>
        <View style={styles.block}>
          <Text style={styles.blockTitle}>免责声明</Text>
          <Text style={styles.text}>本软件与任何政府机关或官方 App 无关联。所有明细、纳税记录均为演示数据，不具官方效力，不能用于贷款、购房、入职、申报等正式用途。</Text>
        </View>
        <View style={styles.block}>
          <Text style={styles.blockTitle}>更新说明</Text>
          <Text style={styles.text}>· 首页 / 我的 / 收入纳税明细界面复刻{'\n'}· 单击看、长按改的完整手势{'\n'}· 收入记录新增 / 修改 / 复制 / 删除 / 重算{'\n'}· 专项附加扣除、任职受雇、家庭成员、银行卡</Text>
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
  brand: { backgroundColor: Colors.white, borderRadius: 12, padding: 24, alignItems: 'center', marginBottom: 12 },
  appName: { fontSize: 20, fontWeight: '600', color: Colors.textPrimary },
  version: { fontSize: 13, color: Colors.textSecondary, marginTop: 8 },
  block: { backgroundColor: Colors.white, borderRadius: 12, padding: 16, marginBottom: 12 },
  blockTitle: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary, marginBottom: 10 },
  text: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22 },
});
