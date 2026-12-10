import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

export default function SpecialDeductionCard() {
  const router = useRouter();
  const go = () => router.push('/deductions' as any);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>重点服务推荐</Text>
      <LinearGradient colors={['#4DA0FF', '#2B77E8']} style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <MaterialCommunityIcons name="fire" size={20} color="#FFD54A" />
            <Text style={styles.headerTitle}>专项附加扣除</Text>
          </View>
          <TouchableOpacity style={styles.policyLink} onPress={go}>
            <Text style={styles.policyLinkText}>相关政策</Text>
            <Text style={styles.policyLinkArrow}> {'>'}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.centerText}>若符合条件，您可点击下方填报</Text>

        <TouchableOpacity style={styles.fillBar} onPress={go}>
          <View style={styles.avatars}>
            <Ionicons name="people-circle" size={26} color="#FFC9A0" />
            <Ionicons name="people-circle" size={26} color="#FFD9B3" style={{ marginLeft: -6 }} />
          </View>
          <Text style={styles.joinText}>超1亿人参与</Text>
          <View style={styles.divider} />
          <Text style={styles.fillText}>我要填报</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: 16, marginTop: 18 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  card: { borderRadius: 12, padding: 16, paddingBottom: 18 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '600', color: Colors.white, marginLeft: 8 },
  policyLink: { flexDirection: 'row', alignItems: 'center' },
  policyLinkText: { fontSize: 14, color: Colors.white },
  policyLinkArrow: { fontSize: 14, color: Colors.white },
  centerText: { fontSize: 16, color: Colors.white, textAlign: 'center', marginVertical: 26 },
  fillBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 24, paddingHorizontal: 18, paddingVertical: 12,
  },
  avatars: { flexDirection: 'row' },
  joinText: { fontSize: 14, color: Colors.textSecondary, marginLeft: 10 },
  divider: { width: 1, height: 16, backgroundColor: Colors.border, marginHorizontal: 14 },
  fillText: { fontSize: 15, color: Colors.primary, fontWeight: '600', flex: 1, textAlign: 'center' },
});
