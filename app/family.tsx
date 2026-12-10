import { useRouter } from 'expo-router';
import { ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import PressableItem from '@/components/PressableItem';
import ActionSheet from '@/components/ActionSheet';
import { useDataStore } from '@/store/dataStore';
import { useState } from 'react';
import { FamilyMember } from '@/types';

const RELATIONS = ['配偶', '子女', '父母', '其他'];

export default function FamilyScreen() {
  const router = useRouter();
  const { family, upsertFamily, deleteFamily } = useDataStore();
  const [target, setTarget] = useState<FamilyMember | null>(null);
  const [edit, setEdit] = useState<FamilyMember | null>(null);

  const maskId = (id: string) => id.length >= 4 ? `${id[0]}${'*'.repeat(Math.max(0, id.length - 2))}${id[id.length - 1]}` : id;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>家庭成员</Text>
        <View style={styles.headerRight} />
      </View>
      <ScrollView style={styles.scroll}>
        {family.map((f) => (
          <PressableItem key={f.id} style={styles.card} onPress={() => setEdit({ ...f })} onLongPress={() => setTarget(f)}>
            <View style={styles.cardHead}>
              <Text style={styles.name}>{f.name}</Text>
              <Text style={styles.relation}>{f.relation}</Text>
            </View>
            <Text style={styles.idCard}>证件号：{maskId(f.idCard)}</Text>
          </PressableItem>
        ))}
      </ScrollView>

      <ActionSheet
        visible={!!target}
        title={target?.name}
        onClose={() => setTarget(null)}
        actions={[
          { label: '修改', onPress: () => target && setEdit({ ...target }) },
          { label: '删除', danger: true, onPress: () => target && deleteFamily(target.id) },
        ]}
      />

      {edit && (
        <View style={styles.overlay}>
          <View style={styles.box}>
            <Text style={styles.boxTitle}>编辑家庭成员</Text>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>姓名</Text>
              <TextInput style={styles.input} value={edit.name} onChangeText={(v) => setEdit({ ...edit, name: v })} />
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>关系</Text>
              <View style={styles.relations}>
                {RELATIONS.map((r) => (
                  <TouchableOpacity
                    key={r}
                    style={[styles.relationChip, edit.relation === r && styles.relationChipOn]}
                    onPress={() => setEdit({ ...edit, relation: r })}
                  >
                    <Text style={[styles.relationChipText, edit.relation === r && styles.relationChipTextOn]}>{r}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>证件号</Text>
              <TextInput style={styles.input} value={edit.idCard} maxLength={18} onChangeText={(v) => setEdit({ ...edit, idCard: v })} />
            </View>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.btn} onPress={() => setEdit(null)}><Text style={styles.btnText}>取消</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => { upsertFamily(edit); setEdit(null); }}>
                <Text style={styles.btnTextPrimary}>保存</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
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
  card: { backgroundColor: Colors.white, borderRadius: 12, padding: 16, marginBottom: 10 },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  name: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary },
  relation: { fontSize: 14, color: Colors.primary },
  idCard: { fontSize: 13, color: Colors.textSecondary },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  box: { width: '90%', backgroundColor: Colors.white, borderRadius: 16, padding: 20 },
  boxTitle: { fontSize: 17, fontWeight: '600', textAlign: 'center', marginBottom: 16, color: Colors.textPrimary },
  row: { paddingVertical: 8, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  rowLabel: { fontSize: 13, color: Colors.textSecondary, marginBottom: 6 },
  input: { fontSize: 15, color: Colors.textPrimary, paddingVertical: 6 },
  relations: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  relationChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 16, borderWidth: 1, borderColor: Colors.border },
  relationChipOn: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  relationChipText: { fontSize: 13, color: Colors.textSecondary },
  relationChipTextOn: { color: Colors.white },
  actions: { flexDirection: 'row', gap: 12, marginTop: 20 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  btnText: { fontSize: 15, color: Colors.textSecondary },
  btnPrimary: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  btnTextPrimary: { fontSize: 15, color: Colors.white },
});
