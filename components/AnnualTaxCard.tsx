import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import PressableItem from '@/components/PressableItem';

export default function AnnualTaxCard() {
  const router = useRouter();
  const go = () => router.push('/vue-web' as any);

  return (
    <View style={styles.wrapper}>
      <LinearGradient colors={['#7FB4F8', '#3D82EF']} style={styles.card}>
        <PressableItem style={styles.topLink} onPress={go}>
          <Text style={styles.topLinkText}>进入专题页</Text>
          <Text style={styles.topLinkArrow}> {'>'}</Text>
        </PressableItem>

        <View style={styles.content}>
          <View style={styles.textContent}>
            <Text style={styles.title}>2025综合所得年度汇算</Text>
            <Text style={styles.subtitle}>
              已过6月30日结束，您可进入本专题页查看记录或补办年度汇算
            </Text>
            <TouchableOpacity style={styles.btn} onPress={go}>
              <Text style={styles.btnText}>进入专题页</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.illustration}>
            <MaterialCommunityIcons name="file-document-edit-outline" size={72} color="rgba(255,255,255,0.35)" />
            <Ionicons name="people-outline" size={34} color="rgba(255,255,255,0.3)" style={styles.people} />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: 16, marginTop: 12 },
  card: { borderRadius: 12, padding: 16, paddingTop: 12, minHeight: 160 },
  topLink: {
    flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 12,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  topLinkText: { color: Colors.white, fontSize: 12 },
  topLinkArrow: { color: Colors.white, fontSize: 12 },
  content: { flexDirection: 'row', marginTop: 12, flex: 1 },
  textContent: { flex: 1 },
  title: { fontSize: 20, fontWeight: '700', color: Colors.white, marginBottom: 8 },
  subtitle: { fontSize: 13, color: 'rgba(255,255,255,0.9)', lineHeight: 20, marginBottom: 16, paddingRight: 8 },
  btn: { backgroundColor: '#2E7CF6', borderRadius: 20, paddingHorizontal: 22, paddingVertical: 9, alignSelf: 'flex-start' },
  btnText: { color: Colors.white, fontSize: 14, fontWeight: '600' },
  illustration: { width: 100, justifyContent: 'center', alignItems: 'center' },
  people: { position: 'absolute', bottom: 4, right: 0 },
});
