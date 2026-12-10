import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Animated,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import PressableItem from '@/components/PressableItem';
import { useDataStore } from '@/store/dataStore';

const TAX_KINDS = [
  { id: 'individual', label: '个人所得税' },
  { id: 'vat', label: '增值税及附加税费' },
];

const INCOME_TYPES = ['工资薪金', '劳务报酬', '稿酬', '特许权使用费'];
const ALL_YEARS = Array.from({ length: 36 }, (_, i) => 2035 - i);

export default function IncomeTaxQueryScreen() {
  const router = useRouter();
  const { yearStart, yearEnd, save } = useDataStore();
  const [year, setYear] = useState(yearEnd);
  const [kinds, setKinds] = useState<string[]>(['individual', 'vat']);
  const [types, setTypes] = useState<string[]>(INCOME_TYPES);
  const [rangeOpen, setRangeOpen] = useState(false);
  const [wheelOpen, setWheelOpen] = useState(false);
  const [rangeFrom, setRangeFrom] = useState(String(yearStart));
  const [rangeTo, setRangeTo] = useState(String(yearEnd));

  const toggle = (list: string[], set: (v: string[]) => void, id: string) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const query = () =>
    router.push({
      pathname: '/income-tax/results',
      params: {
        year: String(year),
        kinds: kinds.join(','),
        types: types.join(','),
      },
    });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>收入纳税明细</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.blueBar} />
            <Text style={styles.sectionTitle}>请选择纳税年度</Text>
          </View>
          <View style={styles.rowBetween}>
            <PressableItem onLongPress={() => setRangeOpen(true)} style={styles.yearLabelBox}>
              <Text style={styles.label}>年度</Text>
            </PressableItem>
            <PressableItem onPress={() => setWheelOpen(true)} style={styles.yearValueBox}>
              <Text style={styles.yearValue}>{year}</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
            </PressableItem>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.blueBar} />
            <Text style={styles.sectionTitle}>请选择税种</Text>
          </View>
          {TAX_KINDS.map((k) => (
            <PressableItem key={k.id} onPress={() => toggle(kinds, setKinds, k.id)} style={styles.checkRow}>
              <View style={[styles.checkbox, kinds.includes(k.id) && styles.checkboxOn]}>
                {kinds.includes(k.id) && <Ionicons name="checkmark" size={15} color={Colors.white} />}
              </View>
              <Text style={styles.checkLabel}>{k.label}</Text>
            </PressableItem>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <View style={styles.blueBar} />
            <Text style={styles.sectionTitle}>请选择个人所得税所得类型</Text>
          </View>
          {INCOME_TYPES.map((t) => (
            <PressableItem key={t} onPress={() => toggle(types, setTypes, t)} style={styles.checkRow}>
              <View style={[styles.checkbox, types.includes(t) && styles.checkboxOn]}>
                {types.includes(t) && <Ionicons name="checkmark" size={15} color={Colors.white} />}
              </View>
              <Text style={styles.checkLabel}>{t}</Text>
            </PressableItem>
          ))}
          <Text style={styles.otherTypes}>其他类型 ∨</Text>
        </View>

        <View style={styles.buttonWrap}>
          <TouchableOpacity style={styles.queryBtn} onPress={query}>
            <Text style={styles.queryBtnText}>查询</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <RangeModal
        visible={rangeOpen}
        from={rangeFrom}
        to={rangeTo}
        setFrom={setRangeFrom}
        setTo={setRangeTo}
        onClose={() => setRangeOpen(false)}
        onSave={() => {
          const a = Math.min(Number(rangeFrom) || 2000, Number(rangeTo) || 2035);
          const b = Math.max(Number(rangeFrom) || 2000, Number(rangeTo) || 2035);
          save({ yearStart: a, yearEnd: b });
          setYear(b);
          setRangeOpen(false);
        }}
      />

      <Modal visible={wheelOpen} transparent animationType="fade" onRequestClose={() => setWheelOpen(false)}>
        <TouchableOpacity style={styles.modalMask} onPress={() => setWheelOpen(false)}>
          <View style={styles.wheelSheet}>
            <View style={styles.wheelHeader}>
              <Text style={styles.wheelTitle}>请选择纳税年度</Text>
              <TouchableOpacity onPress={() => setWheelOpen(false)}>
                <Ionicons name="close" size={24} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.wheelList}>
              {ALL_YEARS.filter((y) => y >= yearStart && y <= yearEnd).map((y) => (
                <TouchableOpacity
                  key={y}
                  style={[styles.wheelItem, y === year && styles.wheelItemOn]}
                  onPress={() => { setYear(y); setWheelOpen(false); }}
                >
                  <Text style={[styles.wheelItemText, y === year && styles.wheelItemTextOn]}>{y}年</Text>
                  {y === year && <Ionicons name="checkmark" size={20} color={Colors.primary} />}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

function RangeModal({ visible, from, to, setFrom, setTo, onClose, onSave }: any) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.modalMask} onPress={onClose}>
        <View style={styles.rangeBox}>
          <Text style={styles.rangeTitle}>设置年份范围</Text>
          <Text style={styles.rangeHint}>可填 2000–2035</Text>
          <View style={styles.rangeRow}>
            <Text style={styles.rangeLabel}>起始年份</Text>
            <Text style={styles.rangeInput} onPress={() => setFrom(String((Number(from) || 2000) - 1))}>{from}</Text>
          </View>
          <View style={styles.rangeRow}>
            <Text style={styles.rangeLabel}>结束年份</Text>
            <Text style={styles.rangeInput} onPress={() => setTo(String((Number(to) || 2035) + 1))}>{to}</Text>
          </View>
          <TouchableOpacity style={styles.rangeSave} onPress={onSave}>
            <Text style={styles.queryBtnText}>保存</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F3F7' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 13, backgroundColor: Colors.white },
  back: { flexDirection: 'row', alignItems: 'center', width: 70 },
  backText: { fontSize: 16, color: Colors.primary, marginLeft: -5 },
  headerTitle: { fontSize: 18, fontWeight: '600', color: Colors.textPrimary, flex: 1, textAlign: 'center' },
  headerRight: { width: 70 },
  scroll: { flex: 1 },
  section: { backgroundColor: Colors.white, marginTop: 10, paddingBottom: 6 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 15 },
  blueBar: { width: 4, height: 18, backgroundColor: Colors.primary, borderRadius: 2, marginRight: 9 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: Colors.border, marginHorizontal: 16, paddingVertical: 15 },
  yearLabelBox: { flex: 1 },
  label: { fontSize: 16, color: Colors.textSecondary },
  yearValueBox: { flexDirection: 'row', alignItems: 'center' },
  yearValue: { fontSize: 16, color: Colors.textPrimary, marginRight: 6 },
  checkRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderTopWidth: 1, borderTopColor: Colors.border },
  checkbox: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#C9D4E4', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  checkboxOn: { backgroundColor: '#3D7BF6' },
  checkLabel: { fontSize: 16, color: Colors.textPrimary },
  otherTypes: { textAlign: 'center', color: Colors.primary, fontSize: 15, paddingVertical: 16 },
  buttonWrap: { paddingHorizontal: 16, paddingVertical: 30 },
  queryBtn: { backgroundColor: '#2E7CF6', borderRadius: 8, paddingVertical: 15, alignItems: 'center' },
  queryBtnText: { fontSize: 17, color: Colors.white, fontWeight: '500' },
  modalMask: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  wheelSheet: { backgroundColor: Colors.white, borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: '55%' },
  wheelHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: Colors.border },
  wheelTitle: { fontSize: 17, fontWeight: '600', color: Colors.textPrimary },
  wheelList: { paddingVertical: 8 },
  wheelItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 },
  wheelItemOn: { backgroundColor: Colors.primaryLight },
  wheelItemText: { fontSize: 16, color: Colors.textPrimary },
  wheelItemTextOn: { color: Colors.primary, fontWeight: '500' },
  rangeBox: { backgroundColor: Colors.white, borderRadius: 16, margin: 24, padding: 20, justifyContent: 'center' },
  rangeTitle: { fontSize: 18, fontWeight: '600', textAlign: 'center', color: Colors.textPrimary },
  rangeHint: { fontSize: 13, color: Colors.textSecondary, textAlign: 'center', marginBottom: 16 },
  rangeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  rangeLabel: { fontSize: 15, color: Colors.textSecondary },
  rangeInput: { fontSize: 17, color: Colors.primary, fontWeight: '500' },
  rangeSave: { backgroundColor: Colors.primary, borderRadius: 8, paddingVertical: 13, alignItems: 'center', marginTop: 20 },
});
