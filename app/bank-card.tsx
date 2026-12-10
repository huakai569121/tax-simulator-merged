import { useRouter } from 'expo-router';
import { ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import PressableItem from '@/components/PressableItem';
import ActionSheet from '@/components/ActionSheet';
import { useDataStore } from '@/store/dataStore';
import { useState } from 'react';
import { BankCard } from '@/types';

const maskCard = (no: string) => no.length >= 4 ? `**** **** **** ${no.slice(-4)}` : no;
const groupCard = (s: string) => s.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();

export default function BankCardScreen() {
  const router = useRouter();
  const { bankCards, upsertBank, deleteBank } = useDataStore();
  const [target, setTarget] = useState<BankCard | null>(null);
  const [edit, setEdit] = useState<BankCard | null>(null);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <View style={styles.header}>
        <TouchableOpacity style={styles.back} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>银行卡</Text>
        <View style={styles.headerRight} />
      </View>
      <ScrollView style={styles.scroll}>
        {bankCards.map((b) => (
          <PressableItem key={b.id} style={styles.card} onPress={() => setEdit({ ...b })} onLongPress={() => setTarget(b)}>
            <Text style={styles.bank}>{b.bank}</Text>
            <Text style={styles.cardNo}>卡号：{maskCard(b.cardNo)}</Text>
          </PressableItem>
        ))}
      </ScrollView>

      <ActionSheet
        visible={!!target}
        title={target?.bank}
        onClose={() => setTarget(null)}
        actions={[
          { label: '修改', onPress: () => target && setEdit({ ...target }) },
          { label: '删除', danger: true, onPress: () => target && deleteBank(target.id) },
        ]}
      />

      {edit && (
        <View style={styles.overlay}>
          <View style={styles.box}>
            <Text style={styles.boxTitle}>编辑银行卡</Text>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>银行</Text>
              <TextInput style={styles.input} value={edit.bank} onChangeText={(v) => setEdit({ ...edit, bank: v })} />
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>卡号</Text>
              <TextInput
                style={styles.input}
                value={groupCard(edit.cardNo)}
                keyboardType="numeric"
                onChangeText={(v) => setEdit({ ...edit, cardNo: v.replace(/\D/g, '') })}
              />
            </View>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.btn} onPress={() => setEdit(null)}><Text style={styles.btnText}>取消</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => { upsertBank(edit); setEdit(null); }}>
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
  bank: { fontSize: 16, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  cardNo: { fontSize: 14, color: Colors.textSecondary },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  box: { width: '90%', backgroundColor: Colors.white, borderRadius: 16, padding: 20 },
  boxTitle: { fontSize: 17, fontWeight: '600', textAlign: 'center', marginBottom: 16, color: Colors.textPrimary },
  row: { paddingVertical: 8, borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  rowLabel: { fontSize: 13, color: Colors.textSecondary, marginBottom: 6 },
  input: { fontSize: 15, color: Colors.textPrimary, paddingVertical: 6 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 20 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  btnText: { fontSize: 15, color: Colors.textSecondary },
  btnPrimary: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  btnTextPrimary: { fontSize: 15, color: Colors.white },
});
