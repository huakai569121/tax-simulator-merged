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

const HEADER_BG = require('@/assets/official/home-header-bg-gq.9e9e7a2.png');

export default function HomeScreen() {
  const { appState } = useAppState();

  if (appState === 'skeleton' || appState === 'splash') {
    return <HomeSkeletonScreen />;
  }

  return (
    <View style={styles.container}>
      <ImageBackground source={HEADER_BG} style={styles.headerBg} resizeMode="cover">
        <SafeAreaView style={styles.safeTop} edges={['top']}>
          <SearchBar />
        </SafeAreaView>
      </ImageBackground>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <AnnouncementBanner />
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
  headerBg: { height: 150, justifyContent: 'flex-end' },
  safeTop: { width: '100%' },
  scrollView: { flex: 1, marginTop: -6, borderTopLeftRadius: 14, borderTopRightRadius: 14, backgroundColor: Colors.pageBg },
  scrollContent: { paddingTop: 12, paddingBottom: 20 },
  bottomSpacer: { height: 20 },
});
