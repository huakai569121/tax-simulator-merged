import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useDataStore } from '@/store/dataStore';

export default function AnnouncementBanner() {
  const { announcement, save } = useDataStore();
  const [editOpen, setEditOpen] = useState(false);
  const [text, setText] = useState(announcement);

  return (
    <>
      <TouchableOpacity
        style={styles.container}
        activeOpacity={0.7}
        onLongPress={() => { setText(announcement); setEditOpen(true); }}
        delayLongPress={400}
      >
        <View style={styles.iconWrap}>
          <Ionicons name="volume-medium" size={18} color="#D46B08" />
        </View>
        <Text style={styles.text} numberOfLines={1}>{announcement}</Text>
        <Ionicons name="chevron-forward" size={16} color="#D46B08" />
      </TouchableOpacity>

      <Modal visible={editOpen} transparent animationType="fade" onRequestClose={() => setEditOpen(false)}>
        <TouchableOpacity style={styles.mask} onPress={() => setEditOpen(false)}>
          <View style={styles.box}>
            <Text style={styles.boxTitle}>编辑公告</Text>
            <TextInput style={styles.input} value={text} onChangeText={setText} />
            <TouchableOpacity style={styles.save} onPress={() => { save({ announcement: text }); setEditOpen(false); }}>
              <Text style={styles.saveText}>保存</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF7E6',
    marginHorizontal: 16, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, gap: 8,
  },
  iconWrap: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFE7BA', justifyContent: 'center', alignItems: 'center' },
  text: { flex: 1, fontSize: 13, color: '#D46B08' },
  mask: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  box: { width: '86%', backgroundColor: '#fff', borderRadius: 16, padding: 20 },
  boxTitle: { fontSize: 17, fontWeight: '600', textAlign: 'center', marginBottom: 14, color: '#1A1A1A' },
  input: { borderWidth: 1, borderColor: '#F0F0F0', borderRadius: 8, padding: 12, fontSize: 14 },
  save: { backgroundColor: '#1677FF', borderRadius: 8, paddingVertical: 13, alignItems: 'center', marginTop: 16 },
  saveText: { fontSize: 16, color: '#fff' },
});
