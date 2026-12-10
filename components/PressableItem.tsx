import { TouchableOpacity } from 'react-native';

interface Props {
  onPress?: () => void;
  onLongPress?: () => void;
  children: React.ReactNode;
  style?: any;
  longMs?: number;
  disabled?: boolean;
}

/**
 * 官方手势核心：单击看/选，长按改。
 * 用 RN 原生 onLongPress + delayLongPress，长按触发后 onPress 不会误触发。
 */
export default function PressableItem({
  onPress,
  onLongPress,
  children,
  style,
  longMs = 500,
  disabled,
}: Props) {
  return (
    <TouchableOpacity
      style={style}
      activeOpacity={0.7}
      disabled={disabled}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={longMs}
    >
      {children}
    </TouchableOpacity>
  );
}
