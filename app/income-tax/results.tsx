import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import PressableItem from '@/components/PressableItem';
import ActionSheet from '@/components/ActionSheet';
import { useDataStore } from '@/store/dataStore';
import { IncomeRecord } from '@/types';

export default function IncomeTaxResultsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ year?: string; kinds?: string; types?: string }>();
  const year = Number(params.year) || 2026;
  const kinds = (params.kinds || 'individual,vat').split(',');
  const types = (params.types || '').split(',').filter(Boolean);

  const {
    records, vatIncomeManual, vatTaxManual, save,
    duplicateRecord, deleteRecord, recalcRecord,
  } = useDataStore();

  const list = records.filter(
    (r) => r.month.startsWith(String(year)) && (types.length === 0 || types.includes(r.incomeType))
  );
  const individual = list.filter((r) => r.kind === 'individual');
  const vat = list.filter((r) => r.kind === 'vat');
  const sum = (arr: IncomeRecord[], key: 'income' | 'tax') => arr.reduce((a, r) => a + (r[key] || 0), 0);

  const totalIndividualIncome = sum(individual, 'income');
  const totalIndividualTax = sum(individual, 'tax');
  const totalVatIncome = vatIncomeManual ?? sum(vat, 'income');
  const totalVatTax = vatTaxManual ?? sum(vat, 'tax');

  const [sheetRecord, setSheetRecord] = useState<IncomeRecord | null>(null);
  const [infoModal, setInfoModal] = useState<'income' | 'tax' | null>(null);
  const [vatModal, setVatModal] = useState<'income' | 'tax' | null>(null);
  const [vatValue, setVatValue] = useState('');
  const [formOpen, setFormOpen] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <PressableItem style={styles.headerTitleBox} onLongPress={() => setFormOpen(true)}>
          <Text style={styles.headerTitle}>收入纳税明细</Text>
        </PressableItem>
        <TouchableOpacity style={styles.appeal}>
          <Text style={styles.appealText}>批量申诉</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        onScrollBeginDrag={() => {}}
      >
        <View style={styles.summary}>
          <PressableItem style={styles.summaryRow} onLongPress={() => setInfoModal('income')}>
            <View style={styles.summaryLabelWrap}>
              <Text style={styles.summaryLabel}>个人所得税申报收入</Text>
              <Ionicons name="help-circle-outline" size={16} color={Colors.primary} />
            </View>
            <Text style={styles.summaryValue}>{totalIndividualIncome.toFixed(2)}元</Text>
          </PressableItem>
          {kinds.includes('individual') && (
            <PressableItem style={styles.summaryRow} onLongPress={() => setInfoModal('tax')}>
              <Text style={styles.summaryLabel}>已申报个人所得税税额：</Text>
              <Text style={styles.summaryValue}>{totalIndividualTax.toFixed(2)}元</Text>
            </PressableItem>
          )}
          {kinds.includes('vat') && (
            <>
              <PressableItem
                style={styles.summaryRow}
                onLongPress={() => { setVatValue(String(totalVatIncome)); setVatModal('income'); }}
              >
                <Text style={styles.summaryLabel}>增值税申报收入：</Text>
                <Text style={styles.summaryValue}>{totalVatIncome.toFixed(2)}元</Text>
              </PressableItem>
              <PressableItem
                style={styles.summaryRow}
                onLongPress={() => { setVatValue(String(totalVatTax)); setVatModal('tax'); }}
              >
                <Text style={styles.summaryLabel}>已申报增值税及附加税费额：</Text>
                <Text style={styles.summaryValue}>{totalVatTax.toFixed(2)}元</Text>
              </PressableItem>
            </>
          )}
        </View>

        {list.length === 0 ? (
          <PressableItem style={styles.emptyArea} onLongPress={() => setFormOpen(true)} longMs={500}>
            <Text style={styles.emptyText}>暂无数据</Text>
          </PressableItem>
        ) : (
          list.map((r) => (
            <PressableItem
              key={r.id}
              style={styles.card}
              onPress={() => router.push({ pathname: '/income-tax/detail', params: { id: r.id } })}
              onLongPress={() => setSheetRecord(r)}
            >
              <View style={styles.cardHead}>
                <Text style={styles.cardType}>{r.incomeType}</Text>
                <Text style={styles.cardMonth}>{r.month}</Text>
              </View>
              <Text style={styles.cardLine}>所得项目小类：{r.subType}</Text>
              <Text style={styles.cardLine}>扣缴义务人：{r.payer}</Text>
              <View style={styles.cardLineRow}>
                <Text style={styles.cardLine}>收入：</Text>
                <Text style={styles.cardAmount}>{r.income.toFixed(2)}元</Text>
              </View>
              <View style={styles.cardLineRow}>
                <Text style={styles.cardLine}>已申报税额：</Text>
                <Text style={styles.cardAmount}>{r.tax.toFixed(2)}元</Text>
              </View>
              <Ionicons style={styles.cardArrow} name="chevron-forward" size={18} color={Colors.textTertiary} />
            </PressableItem>
          ))
        )}
      </ScrollView>

      <ActionSheet
        visible={!!sheetRecord}
        title={sheetRecord ? `${sheetRecord.incomeType} · ${sheetRecord.month}` : ''}
        onClose={() => setSheetRecord(null)}
        actions={[
          { label: '修改', onPress: () => sheetRecord && router.push({ pathname: '/income-tax/form', params: { id: sheetRecord.id } }) },
          { label: '复制', onPress: () => sheetRecord && duplicateRecord(sheetRecord.id) },
          {
            label: '按算法重算本年度税额',
            onPress: () => {
              if (!sheetRecord) return;
              const yearTax = sum(list, 'tax');
              recalcRecord(sheetRecord.id, Number((yearTax / (list.length || 1)).toFixed(2)));
            },
          },
          { label: '删除', danger: true, onPress: () => sheetRecord && deleteRecord(sheetRecord.id) },
        ]}
      />

      <Modal visible={!!infoModal} transparent animationType="fade" onRequestClose={() => setInfoModal(null)}>
        <TouchableOpacity style={styles.modalMask} onPress={() => setInfoModal(null)}>
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>来源说明</Text>
            <Text style={styles.infoText}>
              当前年度共 {list.length} 条记录，{infoModal === 'income' ? '收入' : '税额'}合计{' '}
              {(infoModal === 'income' ? totalIndividualIncome : totalIndividualTax).toFixed(2)} 元。
              数据随记录实时重算。
            </Text>
            <TouchableOpacity style={styles.infoBtn} onPress={() => setInfoModal(null)}>
              <Text style={styles.queryBtnText}>知道了</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal visible={!!vatModal} transparent animationType="fade" onRequestClose={() => setVatModal(null)}>
        <TouchableOpacity style={styles.modalMask} onPress={() => setVatModal(null)}>
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>手动改数</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={vatValue}
              onChangeText={setVatValue}
              placeholder="留空恢复自动汇总"
            />
            <TouchableOpacity
              style={styles.clearBtn}
              onPress={() => {
                save(vatModal === 'income' ? { vatIncomeManual: null } : { vatTaxManual: null });
                setVatModal(null);
              }}
            >
              <Text style={styles.clearText}>清除手动值</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.infoBtn}
              onPress={() => {
                const v = vatValue === '' ? null : Number(vatValue);
                save(vatModal === 'income' ? { vatIncomeManual: v } : { vatTaxManual: v });
                setVatModal(null);
              }}
            >
              <Text style={styles.queryBtnText}>保存</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal visible={formOpen} animationType="slide" onRequestClose={() => setFormOpen(false)}>
        <RecordForm year={year} onClose={() => setFormOpen(false)} />
      </Modal>
    </SafeAreaView>
  );
}

export function RecordForm({ year, onClose, recordId }: { year: number; onClose: () => void; recordId?: string }) {
  const { records, upsertRecord } = useDataStore();
  const existing = records.find((r) => r.id === recordId);
  const [form, setForm] = useState({
    incomeType: existing?.incomeType || '工资薪金',
    month: existing?.month || `${year}-01`,
    payer: existing?.payer || '',
    subType: existing?.subType || '正常工资薪金',
    income: existing ? String(existing.income) : '',
    tax: existing ? String(existing.tax) : '',
    payerId: existing?.payerId || '',
    taxAuthority: existing?.taxAuthority || '',
    channel: existing?.channel || '其他',
    reportDate: existing?.reportDate || '',
    taxPeriod: existing?.taxPeriod || '',
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    upsertRecord({
      id: existing?.id || String(Date.now()),
      kind: 'individual',
      incomeType: form.incomeType as any,
      subType: form.subType,
      month: form.month,
      payer: form.payer,
      payerId: form.payerId,
      taxAuthority: form.taxAuthority,
      channel: form.channel,
      reportDate: form.reportDate,
      taxPeriod: form.taxPeriod,
      income: Number(form.income) || 0,
      tax: Number(form.tax) || 0,
    });
    onClose();
  };

  return (
    <SafeAreaView style={styles.formContainer}>
      <View style={styles.formHeader}>
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.backText}>取消</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{existing ? '修改申报记录' : '新增申报记录'}</Text>
        <TouchableOpacity onPress={save}>
          <Text style={styles.saveText}>保存</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.formScroll}>
        <Text style={styles.formGroup}>基本信息</Text>
        {[
          ['所得类型', 'incomeType'],
          ['所属月份（如 2026-11）', 'month'],
          ['扣缴义务人（单位名称）', 'payer'],
          ['所得项目小类', 'subType'],
          ['收入金额（元）', 'income'],
          ['已申报税额（元）', 'tax'],
        ].map(([label, key]) => (
          <View key={key} style={styles.formField}>
            <Text style={styles.fieldLabel}>{label}</Text>
            <TextInput style={styles.fieldInput} value={(form as any)[key]} onChangeText={(v) => set(key, v)} />
          </View>
        ))}
        <Text style={styles.formGroup}>详情信息（选填）</Text>
        {[
          ['扣缴义务人纳税人识别号', 'payerId'],
          ['主管税务机关', 'taxAuthority'],
          ['申报渠道', 'channel'],
          ['申报日期', 'reportDate'],
          ['税款所属期', 'taxPeriod'],
        ].map(([label, key]) => (
          <View key={key} style={styles.formField}>
            <Text style={styles.fieldLabel}>{label}</Text>
            <TextInput style={styles.fieldInput} value={(form as any)[key]} onChangeText={(v) => set(key, v)} />
          </View>
        ))}
      </ScrollView>
      <TouchableOpacity style={styles.formSave} onPress={save}>
        <Text style={styles.queryBtnText}>保存</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F3F7' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 13, backgroundColor: Colors.white },
  back: { flexDirection: 'row', alignItems: 'center', width: 70 },
  backText: { fontSize: 16, color: Colors.primary },
  headerTitleBox: { flex: 1 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: Colors.textPrimary, textAlign: 'center' },
  appeal: { width: 70, alignItems: 'flex-end' },
  appealText: { fontSize: 15, color: Colors.primary },
  scroll: { flex: 1 },
  summary: { backgroundColor: Colors.white, paddingHorizontal: 16, paddingVertical: 6, marginBottom: 10 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  summaryLabelWrap: { flexDirection: 'row', alignItems: 'center' },
  summaryLabel: { fontSize: 15, color: Colors.textPrimary, flexShrink: 1 },
  summaryValue: { fontSize: 16, fontWeight: '500', color: Colors.textPrimary, marginLeft: 12 },
  card: { backgroundColor: Colors.white, padding: 16, marginBottom: 9 },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  cardType: { fontSize: 17, fontWeight: '600', color: Colors.textPrimary },
  cardMonth: { fontSize: 15, color: Colors.textSecondary },
  cardLine: { fontSize: 13, color: Colors.textSecondary, marginBottom: 6 },
  cardLineRow: { flexDirection: 'row', alignItems: 'center' },
  cardAmount: { fontSize: 14, color: Colors.textPrimary },
  cardArrow: { position: 'absolute', right: 14, top: 76 },
  emptyArea: { height: 320, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: Colors.textTertiary, fontSize: 15 },
  modalMask: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  infoBox: { width: '84%', backgroundColor: Colors.white, borderRadius: 16, padding: 22 },
  infoTitle: { fontSize: 18, fontWeight: '600', textAlign: 'center', marginBottom: 14, color: Colors.textPrimary },
  infoText: { fontSize: 14, color: Colors.textSecondary, lineHeight: 22 },
  infoBtn: { backgroundColor: Colors.primary, borderRadius: 8, paddingVertical: 13, alignItems: 'center', marginTop: 18 },
  queryBtnText: { fontSize: 16, color: Colors.white },
  input: { borderWidth: 1, borderColor: Colors.border, borderRadius: 8, padding: 12, fontSize: 16, marginTop: 10 },
  clearBtn: { alignItems: 'center', paddingVertical: 12 },
  clearText: { fontSize: 14, color: Colors.primary },
  formContainer: { flex: 1, backgroundColor: Colors.pageBg },
  formHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: Colors.white },
  saveText: { fontSize: 16, color: Colors.primary },
  formScroll: { flex: 1, padding: 16 },
  formGroup: { fontSize: 15, fontWeight: '600', color: Colors.primary, paddingVertical: 12 },
  formField: { backgroundColor: Colors.white, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8, marginBottom: 8 },
  fieldLabel: { fontSize: 13, color: Colors.textSecondary, marginBottom: 5 },
  fieldInput: { fontSize: 15, color: Colors.textPrimary },
  formSave: { backgroundColor: Colors.primary, margin: 16, borderRadius: 8, paddingVertical: 14, alignItems: 'center' },
});
