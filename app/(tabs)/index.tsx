import { ImageBackground, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppState } from '@/app/_layout';
import { Colors } from '@/constants/colors';
import HomeSkeletonScreen from '@/components/HomeSkeletonScreen';
import SearchBar from '@/components/SearchBar';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import AnnualTaxCard from '@/components/AnnualTaxCard';
import SpecialDeductionCard from '@/components/SpecialDeductionCard';
import ServiceCards from '@/components/ServiceCards';
import BannerCarousel from '@/components/BannerCarousel';
import NewsSection from '@/components/NewsSection';

const HEADER_BG = require('@/assets/official/pending-tasks-bg.2c8c9fc.png');

export default function HomeScreen() {
  const { appState } = useAppState();

  if (appState === 'skeleton' || appState === 'splash') {
    return <HomeSkeletonScreen />;
  }

  return (
    <View style={styles.container}>
      {/* 官方首页头部原图：蓝色渐变过渡到白 */}
      <ImageBackground source={HEADER_BG} style={styles.topArea} resizeMode="stretch">
        <SafeAreaView edges={['top']} style={styles.safe}>
          <SearchBar />
          <AnnouncementBanner />
        </SafeAreaView>
      </ImageBackground>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <AnnualTaxCard />
        <SpecialDeductionCard />
        <ServiceCards />
        <BannerCarousel />
        <NewsSection />
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.pageBg },
  topArea: { height: 150, justifyContent: 'flex-end', paddingBottom: 12 },
  safe: { width: '100%' },
  scrollView: { flex: 1, backgroundColor: Colors.pageBg },
  scrollContent: { paddingTop: 4, paddingBottom: 20 },
  bottomSpacer: { height: 20 },
});
