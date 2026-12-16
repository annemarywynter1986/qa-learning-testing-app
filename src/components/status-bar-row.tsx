import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { withAlpha } from '@/components/pill';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type StatusChipProps = {
  /** One of the game icons from `@/constants/art`. */
  art: ImageSource | number;
  value: string;
  /** Tints the chip's outline so each counter keeps its own colour. */
  color: string;
  /** Dims the chip when the thing it counts has run out. */
  spent?: boolean;
  label: string;
  testID?: string;
};

/** One counter in the header strip: hearts, streak, XP, or crowns. */
export function StatusChip({ art, value, color, spent, label, testID }: StatusChipProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.chip,
        {
          backgroundColor: theme.surface,
          borderColor: withAlpha(spent ? theme.textTertiary : color, 0.35),
        },
      ]}
      accessible
      accessibilityLabel={label}
      testID={testID}>
      <Image source={art} style={[styles.art, spent && styles.spent]} contentFit="contain" />
      <ThemedText
        variant="bodyStrong"
        color={spent ? theme.textTertiary : theme.text}
        style={styles.value}
        numberOfLines={1}
        testID={testID ? `${testID}-value` : undefined}>
        {value}
      </ThemedText>
    </View>
  );
}

/** The row of counters that sits above the path. */
export function StatusBarRow({ children }: { children: React.ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  chip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one + 2,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
  },
  art: {
    width: 24,
    height: 24,
  },
  spent: {
    opacity: 0.35,
  },
  value: {
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
});
