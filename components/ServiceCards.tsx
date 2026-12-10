import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';

const ICONS = [
  require('@/assets/official/home_tax_icon@3x.464031e.png'),
  require('@/assets/official/home_query_icon@3x.bca0a2d.png'),
  require('@/assets/official/home_service_icon@3x.9530048.png'),
  require('@/assets/official/home_feature_icon@3x.f2aed8c.png'),
];

const SERVICES = [
  {
    title: '综合所得年度\n汇算',
    desc: '申报与查询综合所\n得年度汇算',
    link: '去申报',
    iconBg: Colors.iconBlueBg,
    iconColor: Colors.primary,
    iconName: 'file-document-outline' as const,
    route: '/vue-web',
  },
  {
    title: '收入纳税明细',
    desc: '查看个人所得税纳\n税明细',
    link: '去查询',
    iconBg: Colors.iconPurpleBg,
    iconColor: Colors.iconPurple,
    iconName: 'cash-multiple' as const,
    route: '/income-tax/index',
  },
  {
    title: '纳税记录开具',
    desc: '生成或查看纳税记\n录',
    link: '去开具',
    iconBg: Colors.iconTealBg,
    iconColor: Colors.iconTeal,
    iconName: 'file-certificate-outline' as const,
    route: '/vue-web',
  },
  {
    title: '更多功能',
    desc: '设置在首页展示的\n常用功能入口',
    link: '去使用',
    iconBg: Colors.iconBlueBg,
    iconColor: Colors.primary,
    iconName: 'view-grid-outline' as const,
    route: '/vue-hub',
  },
];

export default function ServiceCards() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const cardWidth = (width - 32 - 36) / 2.5;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.scroll}
    >
      {SERVICES.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.card, { width: cardWidth }]}
          activeOpacity={0.7}
          onPress={() => item.route ? router.push(item.route as any) : null}
        >
          <Image source={ICONS[index % ICONS.length]} style={styles.iconCircle} resizeMode="contain" />
          <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.cardDesc} numberOfLines={2}>{item.desc}</Text>
          <Text style={styles.cardLink}>{item.link}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginTop: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 14,
  },
  iconCircle: {
    width: 44,
    height: 44,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
    lineHeight: 20,
  },
  cardDesc: {
    fontSize: 12,
    color: Colors.textTertiary,
    lineHeight: 17,
    marginBottom: 10,
    flex: 1,
  },
  cardLink: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
  },
});
