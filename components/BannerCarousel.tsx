import { useState } from 'react';
import {
  View, ImageBackground, StyleSheet, ScrollView, useWindowDimensions,
  NativeSyntheticEvent, NativeScrollEvent, TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';

const BANNERS = [
  { title: '经营所得申报功能介绍', image: require('@/assets/official/banner1@3x.406737e.png') },
  { title: '个税年度汇算指南', image: require('@/assets/official/banner2@3x.06d7e90.png') },
  { title: '专项附加扣除填报指南', image: require('@/assets/official/banner3@3x.810b688.png') },
  { title: '个人所得税政策解读', image: require('@/assets/official/banner4@3x.b2f8500.png') },
];

export default function BannerCarousel() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const bannerWidth = width - 32;
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / bannerWidth));
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={bannerWidth}
        contentContainerStyle={{ gap: 0 }}
      >
        {BANNERS.map((banner, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            onPress={() => router.push({ pathname: '/article', params: { title: banner.title } } as any)}
          >
            <ImageBackground
              source={banner.image}
              style={[styles.banner, { width: bannerWidth }]}
              imageStyle={{ borderRadius: 12 }}
              resizeMode="cover"
            />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.dots}>
        {BANNERS.map((_, index) => (
          <View key={index} style={[styles.dot, index === activeIndex ? styles.dotActive : styles.dotInactive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: 16 },
  banner: { height: 110, borderRadius: 12, overflow: 'hidden', marginHorizontal: 16 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 10 },
  dot: { height: 4, borderRadius: 2 },
  dotActive: { width: 16, backgroundColor: Colors.primary },
  dotInactive: { width: 6, backgroundColor: '#D9D9D9' },
});
