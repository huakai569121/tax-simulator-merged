import { useAppState } from '@/app/_layout';
import HomeSkeletonScreen from '@/components/HomeSkeletonScreen';
import OfficialHomeImage from '@/components/OfficialHomeImage';

export default function HomeScreen() {
  const { appState } = useAppState();

  if (appState === 'skeleton' || appState === 'splash') {
    return <HomeSkeletonScreen />;
  }

  // 逐像素复刻：官方首页原图 + 透明热区（保留演示交互）
  return <OfficialHomeImage />;
}
