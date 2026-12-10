import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';

const CARD_BG = require('@/assets/official/home_zty_bg.4fc7471.png');

export default function AnnualTaxCard() {
  const router = useRouter();
  const go = () => router.push('/article' as any);
  return (
    <View style={styles.wrapper}>
      <ImageBackground source={CARD_BG} style={styles.card} imageStyle={{ borderRadius: 12 }} resizeMode="cover">
        <TouchableOpacity style={styles.topLink} onPress={go}>
          <Text style={styles.topLinkText}>进入专题页</Text>
          <Text style={styles.topLinkArrow}> {'>'}</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <View style={styles.textContent}>
            <Text style={styles.title}>2025综合所得年度汇算</Text>
            <Text style={styles.subtitle}>已过6月30日结束，您可进入本专题页查看记录或补办年度汇算</Text>
            <TouchableOpacity style={styles.btn} onPress={go}>
              <Text style={styles.btnText}>进入专题页</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: 16, marginTop: 6 },
  card: { borderRadius: 12, padding: 16, paddingTop: 12, minHeight: 168, overflow: 'hidden' },
  topLink: { flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center', backgroundColor: 'rgba(74,144,232,0.15)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  topLinkText: { color: '#2E6FC4', fontSize: 12 },
  topLinkArrow: { color: '#2E6FC4', fontSize: 12 },
  content: { marginTop: 14, flex: 1 },
  textContent: { flex: 1, maxWidth: '72%' },
  title: { fontSize: 19, fontWeight: '700', color: '#1A2B4A', marginBottom: 8 },
  subtitle: { fontSize: 13, color: '#5A6B82', lineHeight: 20, marginBottom: 14 },
  btn: { backgroundColor: '#3D82EF', borderRadius: 20, paddingHorizontal: 24, paddingVertical: 9, alignSelf: 'flex-start' },
  btnText: { color: Colors.white, fontSize: 14, fontWeight: '600' },
});
