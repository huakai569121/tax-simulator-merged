import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, ImageBackground } from 'react-native';
import { Colors } from '@/constants/colors';
import PressableItem from '@/components/PressableItem';

const ZTY_BG = require('@/assets/official/home_zty_bg.4fc7471.png');

export default function AnnualTaxCard() {
  const router = useRouter();
  const go = () => router.push('/article' as any);

  return (
    <View style={styles.wrapper}>
      <ImageBackground source={ZTY_BG} style={styles.card} imageStyle={{ borderRadius: 12 }} resizeMode="cover">
        <PressableItem style={styles.topLink} onPress={go}>
          <Text style={styles.topLinkText}>进入专题页 {'>'}</Text>
        </PressableItem>
        <View style={styles.content}>
          <Text style={styles.title}>2025综合所得年度汇算</Text>
          <Text style={styles.subtitle}>已过6月30日结束，您可进入本专题页查看记录或补办年度汇算</Text>
          <TouchableOpacity style={styles.btn} onPress={go}>
            <Text style={styles.btnText}>进入专题页</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { paddingHorizontal: 16, marginTop: 12 },
  card: { borderRadius: 12, padding: 16, paddingTop: 12, minHeight: 160, overflow: 'hidden' },
  topLink: { alignSelf: 'flex-end', backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  topLinkText: { color: Colors.white, fontSize: 12 },
  content: { marginTop: 12, flex: 1 },
  title: { fontSize: 20, fontWeight: '700', color: Colors.white, marginBottom: 8 },
  subtitle: { fontSize: 13, color: 'rgba(255,255,255,0.92)', lineHeight: 20, marginBottom: 16, paddingRight: 40 },
  btn: { backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 20, paddingHorizontal: 22, paddingVertical: 9, alignSelf: 'flex-start' },
  btnText: { color: Colors.officialRed, fontSize: 14, fontWeight: '600' },
});
