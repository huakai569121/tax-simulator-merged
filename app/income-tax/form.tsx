import { useLocalSearchParams, useRouter } from 'expo-router';
import { RecordForm } from './results';

export default function FormScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  return <RecordForm year={2026} recordId={id} onClose={() => router.back()} />;
}
