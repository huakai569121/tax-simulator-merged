import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, TouchableOpacity, useWindowDimensions, View } from 'react-native';

/** 逐像素复刻：整页使用官方首页原图，关键按钮叠加透明热区保留演示交互。 */
const SRC = require('@/assets/official/official-home-full.png');
const IMG_W = 1200;
const IMG_H = 4465;

// 热区坐标基于原图 1200×4465，按百分比定位，与屏幕宽度无关
type Hot = { x: number; y: number; w: number; h: number; route?: string; title?: string };
const HOTSPOTS: Hot[] = [
  { x: 20, y: 20, w: 1010, h: 90, route: '/vue-hub' },                    // 搜索框
  { x: 1055, y: 20, w: 130, h: 90, route: '/vue-hub' },                   // 扫码
  { x: 30, y: 180, w: 1140, h: 130, route: '/article', title: '税务总局关于2025年度个人所得税综合所得汇算清缴事项的公告' }, // 公告
  { x: 30, y: 340, w: 1140, h: 625, route: '/article', title: '2025综合所得年度汇算' },  // 汇算卡整体
  { x: 85, y: 745, w: 540, h: 145, route: '/article', title: '2025综合所得年度汇算专题' }, // 进入专题页按钮
  { x: 30, y: 1200, w: 1140, h: 520, route: '/deductions' },              // 专项附加卡
  { x: 35, y: 1775, w: 320, h: 460, route: '/article', title: '综合所得年度汇算' },      // 功能卡1
  { x: 375, y: 1775, w: 325, h: 460, route: '/income-tax/index' },        // 功能卡2 收入纳税明细
  { x: 715, y: 1775, w: 320, h: 460, route: '/article', title: '纳税记录开具' },         // 功能卡3
  { x: 1050, y: 1775, w: 140, h: 460, route: '/vue-hub' },                // 功能卡4 更多
  { x: 15, y: 2315, w: 1170, h: 135, route: '/article', title: '2027年度专项附加扣除开始确认啦' }, // banner
  // 新闻1-4
  { x: 30, y: 2759, w: 1140, h: 356, route: '/article', title: '办理汇算想便捷 APP密码要记牢', date: '2025-02-28' },
  { x: 30, y: 3155, w: 1140, h: 356, route: '/article', title: '获取退税想及时 准确卡号必须有', date: '2025-02-28' },
  { x: 30, y: 3551, w: 1140, h: 356, route: '/article', title: '未依法办理个人所得税综合所得汇算清缴案件', date: '2024-03-15' },
  { x: 30, y: 3947, w: 1140, h: 400, route: '/article', title: '未在法定期限内办理综合所得汇算清缴、虚假填报子女教育专项附加扣除案件', date: '2024-03-15' },
  { x: 400, y: 4370, w: 400, h: 90, route: '/vue-hub' },                  // 查看更多
];

export default function OfficialHomeImage() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const dispH = width * (IMG_H / IMG_W);
  const sx = width / IMG_W;
  const sy = dispH / IMG_H;

  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={[styles.canvas, { width, height: dispH }]}>
        <Image source={SRC} style={StyleSheet.absoluteFill} resizeMode="stretch" />
        {HOTSPOTS.map((h, i) => (
          <TouchableOpacity
            key={i}
            activeOpacity={0.6}
            style={{
              position: 'absolute',
              left: h.x * sx,
              top: h.y * sy,
              width: h.w * sx,
              height: h.h * sy,
            }}
            onPress={() => {
              if (h.route === '/article') {
                router.push({ pathname: '/article', params: { title: h.title, date: h.date } } as any);
              } else if (h.route) {
                router.push(h.route as any);
              }
            }}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#F5F6FA' },
  canvas: { position: 'relative' },
});
