import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { PressableCard } from '@/components/card';
import { ProgressBar } from '@/components/progress-bar';
import { ThemedText } from '@/components/themed-text';
import { UnitBadge } from '@/constants/art';
import { Spacing } from '@/constants/theme';
import type { Category } from '@/data';
import { useAccent } from '@/hooks/use-theme';
import type { Accuracy } from '@/store/progress-state';

type CategoryCardProps = {
  category: Category;
  questionCount: number;
  accuracy: Accuracy;
  onPress: () => void;
};

/**
 * One testing type in the free-play grid: its badge, its name, and how well
 * you have done on it so far. Sized to sit two to a row.
 */
export function CategoryCard({
  category,
  questionCount,
  accuracy,
  onPress,
}: CategoryCardProps) {
  const resolveAccent = useAccent();
  const accent = resolveAccent(category.accent);

  const hasHistory = accuracy.ratio !== null;
  const percent = hasHistory ? Math.round(accuracy.ratio! * 100) : null;

  return (
    <PressableCard
      onPress={onPress}
      testID={`category-card-${category.id}`}
      accessibilityLabel={category.name}
      accessibilityHint={
        hasHistory
          ? `${questionCount} questions. Your accuracy so far is ${percent} percent.`
          : `${questionCount} questions. Not attempted yet.`
      }
      style={styles.card}>
      <Image source={UnitBadge[category.id]} style={styles.badge} contentFit="contain" />

      <ThemedText variant="bodyStrong" numberOfLines={2} style={styles.name}>
        {category.name}
      </ThemedText>

      <View style={styles.footer}>
        <ProgressBar
          value={accuracy.ratio ?? 0}
          color={accent}
          height={6}
          animate={false}
          label={`${category.name} accuracy`}
        />
        <ThemedText variant="caption" themeColor="textTertiary" style={styles.meta}>
          {hasHistory
            ? `${percent}% correct · ${accuracy.seen} answered`
            : `${questionCount} questions · not started`}
        </ThemedText>
      </View>
    </PressableCard>
  );
}

const styles = StyleSheet.create({
  card: {
    // Two to a row: the grid's gap is Spacing.three, so each takes just under half.
    flexBasis: '47%',
    flexGrow: 1,
    gap: Spacing.two,
  },
  badge: {
    width: 44,
    height: 44,
  },
  name: {
    // Two-line names ("Acceptance & UAT") keep every tile the same height.
    minHeight: 46,
  },
  footer: {
    gap: Spacing.one + 2,
  },
  meta: {
    fontVariant: ['tabular-nums'],
    // Wraps to two lines in a narrow tile; reserve both so tiles stay level.
    minHeight: 36,
  },
});
