import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Surface } from '@/components/card';
import { withAlpha } from '@/components/pill';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { GameIcon, Mascot } from '@/constants/art';
import { BottomTabInset, Radius, Spacing } from '@/constants/theme';
import { CATEGORY_BY_ID, DIFFICULTY_LABELS } from '@/data';
import { useTheme } from '@/hooks/use-theme';
import { useProgress } from '@/store/progress-provider';
import type { LeaderboardEntry } from '@/store/progress-state';

const MEDALS = [GameIcon.medalGold, GameIcon.medalSilver, GameIcon.medalBronze];
/** Podium step heights for 1st, 2nd and 3rd. */
const STEP_HEIGHT = [92, 66, 48];
/** Left-to-right order on the podium: 2nd, 1st, 3rd. */
const PODIUM_ORDER = [1, 0, 2];

const formatDate = (epochMs: number) =>
  new Date(epochMs).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const describe = (entry: LeaderboardEntry) => {
  const category = entry.categoryId ? CATEGORY_BY_ID[entry.categoryId] : null;
  return `${category ? category.name : 'Mixed quiz'}${
    entry.difficulty ? ` · ${DIFFICULTY_LABELS[entry.difficulty]}` : ''
  }`;
};

export default function LeaderboardScreen() {
  const router = useRouter();
  const { progress } = useProgress();

  const entries = progress.leaderboard;
  const podium = entries.slice(0, 3);
  const rest = entries.slice(3);

  return (
    <Screen bottomInset={BottomTabInset}>
      <View style={styles.header}>
        <ThemedText variant="overline" themeColor="textTertiary">
          Saved on this device
        </ThemedText>
        <ThemedText variant="title">Scores</ThemedText>
      </View>

      {entries.length === 0 ? (
        <Surface style={styles.emptyCard} testID="leaderboard-empty">
          <Image source={Mascot.scoreboard} style={styles.emptyMascot} contentFit="contain" accessible={false} />
          <ThemedText variant="heading">No scores yet</ThemedText>
          <ThemedText variant="body" themeColor="textSecondary" style={styles.centered}>
            Finish a timed challenge and save your score to get on the board.
          </ThemedText>
          <View style={styles.emptyAction}>
            <Button
              label="Start a challenge"
              icon="arrow.right"
              onPress={() => router.push('/quiz?category=mixed&difficulty=all')}
              testID="leaderboard-start"
            />
          </View>
        </Surface>
      ) : (
        <View testID="leaderboard-list" style={styles.board}>
          <View style={styles.podium}>
            {PODIUM_ORDER.filter((index) => index < podium.length).map((index) => (
              <PodiumPlace key={podium[index].id} entry={podium[index]} index={index} />
            ))}
          </View>

          {rest.length > 0 ? (
            <Surface style={styles.list}>
              {rest.map((entry, offset) => (
                <ListRow key={entry.id} entry={entry} index={offset + 3} first={offset === 0} />
              ))}
            </Surface>
          ) : null}
        </View>
      )}
    </Screen>
  );
}

/** One of the top three: medal, name and score standing on a podium step. */
function PodiumPlace({ entry, index }: { entry: LeaderboardEntry; index: number }) {
  const theme = useTheme();
  const stepColor = index === 0 ? theme.xp : theme.textTertiary;

  return (
    <View style={styles.place} testID={`leaderboard-row-${index}`}>
      <Image
        source={MEDALS[index]}
        style={index === 0 ? styles.medalFirst : styles.medal}
        contentFit="contain"
        accessibilityLabel={`Rank ${index + 1}`}
      />
      <ThemedText
        variant="bodyStrong"
        numberOfLines={1}
        style={styles.centered}
        testID={`leaderboard-name-${index}`}>
        {entry.name}
      </ThemedText>
      <ThemedText
        variant="heading"
        color={index === 0 ? theme.xp : theme.text}
        style={styles.score}
        testID={`leaderboard-score-${index}`}>
        {entry.score}
      </ThemedText>
      <View
        style={[
          styles.step,
          {
            height: STEP_HEIGHT[index],
            backgroundColor: withAlpha(stepColor, index === 0 ? 0.18 : 0.12),
            borderColor: withAlpha(stepColor, 0.35),
          },
        ]}>
        <ThemedText variant="title" color={withAlpha(stepColor, 0.8)}>
          {index + 1}
        </ThemedText>
      </View>
    </View>
  );
}

function ListRow({ entry, index, first }: { entry: LeaderboardEntry; index: number; first: boolean }) {
  const theme = useTheme();

  return (
    <View
      testID={`leaderboard-row-${index}`}
      style={[
        styles.row,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.border },
      ]}>
      <View style={[styles.rank, { backgroundColor: theme.well }]}>
        <ThemedText variant="captionStrong" themeColor="textSecondary">
          {index + 1}
        </ThemedText>
      </View>

      <View style={styles.details}>
        <ThemedText variant="bodyStrong" numberOfLines={1} testID={`leaderboard-name-${index}`}>
          {entry.name}
        </ThemedText>
        <ThemedText variant="caption" themeColor="textTertiary" numberOfLines={1}>
          {describe(entry)} · {formatDate(entry.finishedAt)}
        </ThemedText>
      </View>

      <ThemedText
        variant="bodyStrong"
        color={theme.tint}
        style={styles.score}
        testID={`leaderboard-score-${index}`}>
        {entry.score}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: Spacing.one,
    marginBottom: Spacing.five,
  },
  emptyCard: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.five,
  },
  emptyMascot: {
    width: 150,
    height: 150,
  },
  emptyAction: {
    alignSelf: 'stretch',
    marginTop: Spacing.three,
  },
  centered: {
    textAlign: 'center',
  },
  board: {
    gap: Spacing.five,
  },
  podium: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  place: {
    flex: 1,
    maxWidth: 130,
    alignItems: 'center',
    gap: 2,
  },
  medal: {
    width: 52,
    height: 52,
    marginBottom: Spacing.one,
  },
  medalFirst: {
    width: 68,
    height: 68,
    marginBottom: Spacing.one,
  },
  step: {
    alignSelf: 'stretch',
    marginTop: Spacing.two,
    borderTopLeftRadius: Radius.md,
    borderTopRightRadius: Radius.md,
    borderWidth: 1,
    borderBottomWidth: 0,
    alignItems: 'center',
    paddingTop: Spacing.two,
  },
  list: {
    padding: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  rank: {
    width: 28,
    height: 28,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  details: {
    flex: 1,
    gap: 1,
  },
  score: {
    fontVariant: ['tabular-nums'],
  },
});
