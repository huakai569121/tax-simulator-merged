import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

const CARD_BG = require('@/assets/official/important-bg.aeb7bef.png');

export default function SpecialDeductionCard() {
  const router = useRouter();
  const go = () => router.push('/deductions' as any);
  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>重点服务推荐</Text>
      <ImageBackground source={CARD_BG} style={styles.card} imageStyle={{ borderRadius: 12 }} resizeMode="stretch">
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <View style={styles.fireBox}><Ionicons name="flame" size={14} color="#FFFFFF" /></View>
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
            <Ionicons name="people-circle" size={24} color="#F0A070" />
            <Ionicons name="people-circle" size={24} color="#E88BA8" style={{ marginLeft: -4 }} />
          </View>
          <Text style={styles.joinText}>超1亿人参与</Text>
          <View style={styles.divider} />
          <Text style={styles.fillText}>我要填报</Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: 16, marginTop: 18 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  card: { height: 176, padding: 16, paddingTop: 14, justifyContent: 'space-between' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  fireBox: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#F0503E', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: Colors.white, marginLeft: 8 },
  policyLink: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  policyLinkText: { fontSize: 12, color: Colors.white },
  policyLinkArrow: { fontSize: 12, color: Colors.white },
  centerText: { fontSize: 16, color: Colors.white, textAlign: 'center', marginVertical: 26 },
  fillBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10 },
  avatars: { flexDirection: 'row' },
  joinText: { fontSize: 13, color: Colors.textSecondary, marginLeft: 8 },
  divider: { width: 1, height: 16, backgroundColor: '#E0E0E0', marginHorizontal: 12 },
  fillText: { fontSize: 15, color: Colors.textPrimary, fontWeight: '600', flex: 1, textAlign: 'center' },
});
