import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import PressableItem from '@/components/PressableItem';
import ActionSheet from '@/components/ActionSheet';
import { useDataStore } from '@/store/dataStore';
import { DeductionRecord, DeductionType } from '@/types';

const TYPES: { type: DeductionType; desc: string; standard: string }[] = [
  { type: '子女教育', desc: '每孩每月 2000 元', standard: '2000' },
  { type: '继续教育', desc: '每月 400 元 / 每年 3600 元', standard: '400' },
  { type: '住房贷款利息', desc: '每月 1000 元', standard: '1000' },
  { type: '住房租金', desc: '按城市每月 800 / 1100 / 1500 元', standard: '1500' },
  { type: '赡养老人', desc: '每月 3000 元', standard: '3000' },
  { type: '婴幼儿照护', desc: '每孩每月 2000 元', standard: '2000' },
  { type: '大病医疗', desc: '年度限额 80000 元', standard: '80000' },
];

export default function DeductionsScreen() {
  const router = useRouter();
  const { deductions, upsertDeduction, deleteDeduction } = useDataStore();
  const [target, setTarget] = useState<DeductionRecord | null>(null);

  const add = (type: DeductionType, standard: string) => {
    upsertDeduction({
      id: String(Date.now()),
      type,
      subject: type,
      amount: Number(standard),
      startDate: '',
      endDate: '',
      detail: {},
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>专项附加扣除</Text>
        <View style={styles.headerRight} />
      </View>
      <ScrollView style={styles.scroll}>
        {TYPES.map((t) => (
          <View key={t.type} style={styles.group}>
            <View style={styles.groupHead}>
              <Text style={styles.groupTitle}>{t.type}</Text>
              <TouchableOpacity style={styles.addBtn} onPress={() => add(t.type, t.standard)}>
                <Ionicons name="add-circle-outline" size={20} color={Colors.primary} />
                <Text style={styles.addText}>新增</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.groupDesc}>{t.desc}</Text>
            {deductions.filter((d) => d.type === t.type).map((d) => (
              <PressableItem key={d.id} style={styles.item} onLongPress={() => setTarget(d)}>
                <Text style={styles.itemTitle}>{d.subject}</Text>
                <Text style={styles.itemAmount}>{d.amount} 元/月</Text>
              </PressableItem>
            ))}
          </View>
        ))}
      </ScrollView>
      <ActionSheet
        visible={!!target}
        title={target?.subject}
        onClose={() => setTarget(null)}
        actions={[
          { label: '删除', danger: true, onPress: () => target && deleteDeduction(target.id) },
        ]}
      />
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
  group: { backgroundColor: Colors.white, borderRadius: 12, padding: 16, marginBottom: 12 },
  groupHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  groupTitle: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary },
  addBtn: { flexDirection: 'row', alignItems: 'center' },
  addText: { fontSize: 14, color: Colors.primary, marginLeft: 4 },
  groupDesc: { fontSize: 13, color: Colors.textSecondary, marginTop: 6, marginBottom: 10 },
  item: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderTopWidth: 1, borderTopColor: Colors.border },
  itemTitle: { fontSize: 14, color: Colors.textPrimary },
  itemAmount: { fontSize: 14, color: Colors.primary },
});
