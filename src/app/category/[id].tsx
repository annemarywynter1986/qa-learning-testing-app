import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { PressableCard } from '@/components/card';
import { withAlpha } from '@/components/pill';
import { ProgressBar } from '@/components/progress-bar';
import { Screen } from '@/components/screen';
import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { UnitBadge } from '@/constants/art';
import { Radius, Spacing } from '@/constants/theme';
import {
  CATEGORY_BY_ID,
  countFor,
  DIFFICULTIES,
  DIFFICULTY_LABELS,
  POINTS_BY_DIFFICULTY,
  SECONDS_BY_DIFFICULTY,
  type CategoryId,
  type Difficulty,
} from '@/data';
import { useAccent, useTheme } from '@/hooks/use-theme';
import { accuracyByCategory, bestScoreFor } from '@/store/progress-state';
import { useProgress } from '@/store/progress-provider';

/** How many of the three difficulty bars a level fills. */
const LEVEL_BARS: Record<Difficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
};

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const resolveAccent = useAccent();
  const { progress } = useProgress();

  const category = useMemo(() => CATEGORY_BY_ID[id as CategoryId], [id]);

  if (!category) {
    return (
      <Screen scroll={false}>
        <View style={styles.missing}>
          <ThemedText variant="heading">Category not found</ThemedText>
          <Button label="Back" variant="secondary" onPress={() => router.back()} />
        </View>
      </Screen>
    );
  }

  const accent = resolveAccent(category.accent);
  const total = countFor(category.id);
  const accuracy = accuracyByCategory(progress)[category.id];

  return (
    <Screen>
      <Pressable
        onPress={() => router.back()}
        style={styles.back}
        testID="category-back"
        accessibilityRole="button"
        accessibilityLabel="Back">
        <Icon name="chevron.left" size={15} color={theme.tint} />
        <ThemedText variant="captionStrong" color={theme.tint}>
          Categories
        </ThemedText>
      </Pressable>

      <View
        style={[
          styles.header,
          { backgroundColor: withAlpha(accent, 0.1), borderColor: withAlpha(accent, 0.3) },
        ]}>
        <Image source={UnitBadge[category.id]} style={styles.badge} contentFit="contain" />
        <ThemedText variant="title">{category.name}</ThemedText>
        <ThemedText variant="body" themeColor="textSecondary">
          {category.blurb}
        </ThemedText>
        <ThemedText variant="captionStrong" color={accent} style={styles.tabular}>
          {accuracy.ratio === null
            ? `${total} questions · not started`
            : `${Math.round(accuracy.ratio * 100)}% correct · ${accuracy.seen} answered`}
        </ThemedText>
      </View>

      <View style={styles.levels}>
        <ThemedText variant="overline" themeColor="textTertiary">
          Choose a level
        </ThemedText>

        {DIFFICULTIES.map((difficulty) => {
          const count = countFor(category.id, difficulty);
          const best = bestScoreFor(progress, category.id, difficulty);
          const maxPossible = count * POINTS_BY_DIFFICULTY[difficulty];

          return (
            <PressableCard
              key={difficulty}
              testID={`level-${difficulty}`}
              onPress={() =>
                router.push(`/quiz?category=${category.id}&difficulty=${difficulty}`)
              }
              accessibilityLabel={`${DIFFICULTY_LABELS[difficulty]} level`}
              accessibilityHint={`${count} questions, ${SECONDS_BY_DIFFICULTY[difficulty]} seconds each.`}>
              <View style={styles.levelRow}>
                <View style={styles.levelBars} accessible={false}>
                  {[1, 2, 3].map((bar) => (
                    <View
                      key={bar}
                      style={[
                        styles.levelBar,
                        { height: 8 + bar * 6 },
                        {
                          backgroundColor:
                            bar <= LEVEL_BARS[difficulty] ? accent : withAlpha(theme.textTertiary, 0.25),
                        },
                      ]}
                    />
                  ))}
                </View>
                <View style={styles.levelText}>
                  <ThemedText variant="bodyStrong">{DIFFICULTY_LABELS[difficulty]}</ThemedText>
                  <ThemedText variant="caption" themeColor="textSecondary">
                    {count} questions · {SECONDS_BY_DIFFICULTY[difficulty]}s each ·{' '}
                    {POINTS_BY_DIFFICULTY[difficulty]} pts
                  </ThemedText>
                </View>
                <Icon name="chevron.right" size={14} color={theme.textTertiary} />
              </View>

              {best > 0 ? (
                <View style={styles.best}>
                  <ProgressBar
                    value={maxPossible === 0 ? 0 : best / maxPossible}
                    color={accent}
                    height={6}
                    animate={false}
                    label={`${DIFFICULTY_LABELS[difficulty]} best score`}
                  />
                  <ThemedText variant="caption" themeColor="textTertiary">
                    Best {best} of {maxPossible} pts
                  </ThemedText>
                </View>
              ) : null}
            </PressableCard>
          );
        })}
      </View>

      <View style={styles.allLevels}>
        <Button
          label={`Take all ${total} questions`}
          icon="arrow.right"
          onPress={() => router.push(`/quiz?category=${category.id}&difficulty=all`)}
          testID="level-all"
        />
        <ThemedText variant="caption" themeColor="textTertiary" style={styles.centered}>
          Runs easy → medium → hard in one sitting
        </ThemedText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.four,
  },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    alignSelf: 'flex-start',
    paddingVertical: Spacing.two,
    paddingRight: Spacing.three,
  },
  header: {
    gap: Spacing.two,
    marginTop: Spacing.three,
    marginBottom: Spacing.six,
    padding: Spacing.five,
    borderRadius: Radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  badge: {
    width: 64,
    height: 64,
    marginBottom: Spacing.one,
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
  levels: {
    gap: Spacing.three,
  },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  levelBars: {
    width: 38,
    height: 38,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 3,
    paddingBottom: 6,
  },
  levelBar: {
    width: 7,
    borderRadius: 2,
  },
  levelText: {
    flex: 1,
    gap: 1,
  },
  best: {
    marginTop: Spacing.three,
    gap: Spacing.two - 2,
  },
  allLevels: {
    marginTop: Spacing.six,
    gap: Spacing.two,
  },
  centered: {
    textAlign: 'center',
  },
});
