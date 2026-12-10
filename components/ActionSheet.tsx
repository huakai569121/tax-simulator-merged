import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '@/constants/colors';

interface Props {
  visible: boolean;
  title?: string;
  actions: { label: string; onPress: () => void; danger?: boolean }[];
  onClose: () => void;
}

/** 长按后弹出的底部操作面板，官方交互的标准形态。 */
export default function ActionSheet({ visible, title, actions, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.mask} onPress={onClose}>
        <View style={styles.sheet}>
          {title && <Text style={styles.title}>{title}</Text>}
          {actions.map((a, i) => (
            <TouchableOpacity
              key={i}
              style={styles.row}
              onPress={() => { onClose(); a.onPress(); }}
            >
              <Text style={[styles.rowText, a.danger && styles.danger]}>{a.label}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={[styles.row, styles.cancel]} onPress={onClose}>
            <Text style={styles.cancelText}>取消</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  mask: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: Colors.white, borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingBottom: 24, paddingTop: 8 },
  title: { textAlign: 'center', color: Colors.textSecondary, fontSize: 13, paddingVertical: 12 },
  row: { paddingVertical: 15, alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: Colors.border },
  rowText: { fontSize: 16, color: Colors.textPrimary },
  danger: { color: Colors.badge },
  cancel: { borderBottomWidth: 0, marginTop: 8, paddingVertical: 15 },
  cancelText: { fontSize: 16, color: Colors.textSecondary },
});
