import { useRouter } from 'expo-router';
import { ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import PressableItem from '@/components/PressableItem';
import ActionSheet from '@/components/ActionSheet';
import { useDataStore } from '@/store/dataStore';
import { useState } from 'react';
import { Employment } from '@/types';

export default function EmploymentScreen() {
  const router = useRouter();
  const { employments, upsertEmployment, deleteEmployment } = useDataStore();
  const [target, setTarget] = useState<Employment | null>(null);
  const [edit, setEdit] = useState<Employment | null>(null);

  const save = () => {
    if (!edit) return;
    upsertEmployment(edit);
    setEdit(null);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>任职受雇</Text>
        <View style={styles.headerRight} />
      </View>
      <ScrollView style={styles.scroll}>
        {employments.map((e) => (
          <PressableItem key={e.id} style={styles.card} onLongPress={() => setTarget(e)}>
            <Text style={styles.company}>{e.company || '某某某公司'}</Text>
            <Field label="统一社会信用代码：" value={e.creditCode} />
            <Field label="职务：" value={e.position || '-'} />
            <Field label="任职受雇日期：" value={e.startDate || '0000-00-00'} />
            <Field label="离职日期：" value={e.endDate || '-'} />
          </PressableItem>
        ))}
      </ScrollView>

      <ActionSheet
        visible={!!target}
        title={target?.company}
        onClose={() => setTarget(null)}
        actions={[
          { label: '修改', onPress: () => target && setEdit({ ...target }) },
          {
            label: '复制',
            onPress: () => target && upsertEmployment({ ...target, id: String(Date.now()), company: `${target.company}（副本）` }),
          },
          { label: '删除', danger: true, onPress: () => target && deleteEmployment(target.id) },
        ]}
      />

      {edit && (
        <View style={styles.editOverlay}>
          <View style={styles.editBox}>
            <Text style={styles.editTitle}>编辑任职信息</Text>
            {([
              ['公司名称', 'company'],
              ['统一社会信用代码', 'creditCode'],
              ['职务', 'position'],
              ['任职受雇日期', 'startDate'],
              ['离职日期', 'endDate'],
            ] as const).map(([label, key]) => (
              <View key={key} style={styles.fieldRow}>
                <Text style={styles.fieldLabel}>{label}</Text>
                <TextInput
                  style={styles.fieldValueInput}
                  value={edit[key]}
                  onChangeText={(v) => setEdit({ ...edit, [key]: v })}
                  placeholder="点击填写"
                />
              </View>
            ))}
            <View style={styles.editActions}>
              <TouchableOpacity style={styles.editBtn} onPress={() => setEdit(null)}>
                <Text style={styles.editBtnText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.editBtn, styles.editBtnPrimary]} onPress={save}>
                <Text style={styles.editBtnTextPrimary}>保存</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fieldLine}>
      <Text style={styles.fieldLabelLine}>{label}</Text>
      <Text style={styles.fieldValueLine}>{value || '-'}</Text>
    </View>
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
  card: { backgroundColor: Colors.white, borderRadius: 12, padding: 16, marginBottom: 12 },
  company: { fontSize: 17, fontWeight: '600', color: Colors.textPrimary, marginBottom: 12 },
  fieldLine: { flexDirection: 'row', paddingVertical: 4 },
  fieldLabelLine: { fontSize: 14, color: Colors.textSecondary, flex: 1 },
  fieldValueLine: { fontSize: 14, color: Colors.textSecondary, flex: 1 },
  editOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  editBox: { width: '88%', backgroundColor: Colors.white, borderRadius: 16, padding: 20 },
  editTitle: { fontSize: 17, fontWeight: '600', textAlign: 'center', marginBottom: 14, color: Colors.textPrimary },
  fieldRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  fieldLabel: { fontSize: 14, color: Colors.textSecondary, width: 130 },
  fieldValueInput: { flex: 1, fontSize: 14, color: Colors.primary, textAlign: 'right', paddingVertical: 4 },
  editActions: { flexDirection: 'row', gap: 12, marginTop: 20 },
  editBtn: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  editBtnText: { fontSize: 15, color: Colors.textSecondary },
  editBtnPrimary: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  editBtnTextPrimary: { fontSize: 15, color: Colors.white },
});
