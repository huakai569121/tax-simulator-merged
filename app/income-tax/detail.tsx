import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { useDataStore } from '@/store/dataStore';

export default function IncomeDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const record = useDataStore((s) => s.records.find((r) => r.id === id));

  if (!record) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.missing}>记录不存在</Text>
      </SafeAreaView>
    );
  }

  const Field = ({ label, value }: { label: string; value: string }) => (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value || '—'}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>收入纳税明细详情</Text>
        <TouchableOpacity style={styles.appeal}>
          <Text style={styles.appealText}>申诉</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.block}>
          <Text style={styles.blockTitle}>纳税明细信息</Text>
          <Field label="收入:" value={`${record.income.toFixed(2)}元`} />
          <Field label="已申报税额:" value={`${record.tax.toFixed(2)}元`} />
          <TouchableOpacity style={styles.calcLink}>
            <Text style={styles.calcText}>查看税款计算 ›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>纳税明细-基础情况</Text>
          <Field label="所得项目小类:" value={record.subType} />
          <Field label="扣缴义务人名称:" value={record.payer} />
          <Field label="扣缴义务人纳税人识别号:" value={record.payerId || '—'} />
          <Field label="主管税务机关:" value={record.taxAuthority || '—'} />
          <Field label="申报渠道:" value={record.channel || '其他'} />
          <Field label="申报日期:" value={record.reportDate || '—'} />
          <Field label="税款所属期:" value={record.taxPeriod || record.month} />
          <View style={styles.tip}>
            <Text style={styles.tipText}>
              温馨提示: 专项附加扣除和个人养老金已体现在税款计算过程中，在本期数据中不予显示。您可在"税款计算-累计收入与扣除详情"中查看。
            </Text>
          </View>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>本期收入与扣除详情</Text>
          <Field label="本期收入:" value={`${(record.income || 0).toFixed(2)}元`} />
          <Field label="本期免税收入:" value={`${(record.exemptIncome || 0).toFixed(2)}元`} />
          <Field label="本期减除费用:" value={`${(record.basicDeduction || 0).toFixed(2)}元`} />
          <Field label="本期专项扣除:" value={`${(record.specialDeduction || 0).toFixed(2)}元`} />
          <Field label="本期专项附加扣除:" value={`${(record.specialAdditional || 0).toFixed(2)}元`} />
          <Field label="本期其他扣除:" value={`${(record.otherDeduction || 0).toFixed(2)}元`} />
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
  headerTitle: { fontSize: 17, fontWeight: '600', color: Colors.textPrimary, flex: 1, textAlign: 'center' },
  appeal: { width: 50, alignItems: 'flex-end' },
  appealText: { fontSize: 15, color: Colors.primary },
  scroll: { flex: 1, padding: 12 },
  block: { backgroundColor: Colors.white, borderRadius: 12, padding: 16, marginBottom: 12 },
  blockTitle: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary, marginBottom: 14 },
  field: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingVertical: 7 },
  fieldLabel: { fontSize: 14, color: Colors.textSecondary, flex: 1 },
  fieldValue: { fontSize: 14, color: Colors.textPrimary, flex: 1, textAlign: 'right' },
  calcLink: { alignSelf: 'flex-end', paddingTop: 10 },
  calcText: { fontSize: 14, color: Colors.primary },
  tip: { backgroundColor: '#EDF3FF', borderRadius: 8, padding: 12, marginTop: 12 },
  tipText: { fontSize: 12, color: '#5B7BB0', lineHeight: 19 },
  missing: { textAlign: 'center', marginTop: 100, color: Colors.textSecondary },
});
