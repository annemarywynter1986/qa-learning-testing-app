import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { PressableCard, Surface } from '@/components/card';
import { Pill, withAlpha } from '@/components/pill';
import { ProgressBar } from '@/components/progress-bar';
import { Screen } from '@/components/screen';
import { StatTile } from '@/components/stat-tile';
import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { GameIcon, Mascot, UnitBadge } from '@/constants/art';
import { BottomTabInset, Radius, Spacing } from '@/constants/theme';
import { CATEGORIES, CATEGORY_BY_ID, DIFFICULTIES, DIFFICULTY_LABELS, LESSONS, TOTAL_CROWNS, UNIT_BY_ID } from '@/data';
import { useNow } from '@/hooks/use-now';
import { useAccent, useTheme } from '@/hooks/use-theme';
import {
  accuracyByCategory,
  accuracyByDifficulty,
  chapterProgress,
  DAILY_GOAL_OPTIONS,
  dailyXp,
  effectiveStreak,
  focusAreas,
  heartsAvailable,
  HEARTS_MAX,
  lessonsCompleted,
  localDayKey,
  mostMissedQuestions,
  msUntilNextHeart,
  overallAccuracy,
  totalCrowns,
  type ChapterProgress,
  type ChapterStatus,
  type FocusItem,
} from '@/store/progress-state';
import { useProgress } from '@/store/progress-provider';

const DAY_MS = 24 * 60 * 60 * 1000;

/** The last seven days, oldest first, with whether each one hit its goal. */
const weekOf = (xpByDay: Record<string, number>, dailyGoal: number, now: number) =>
  Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now - (6 - index) * DAY_MS);
    const xp = xpByDay[localDayKey(date)] ?? 0;
    return {
      key: localDayKey(date),
      letter: date.toLocaleDateString('en-US', { weekday: 'narrow' }),
      met: xp >= dailyGoal && dailyGoal > 0,
      started: xp > 0,
      isToday: index === 6,
    };
  });

export default function StatsScreen() {
  const theme = useTheme();
  const resolveAccent = useAccent();
  const now = useNow();
  const { progress, resetProgress, chooseDailyGoal } = useProgress();
  const [confirmingReset, setConfirmingReset] = useState(false);

  const overall = useMemo(() => overallAccuracy(progress), [progress]);
  const byCategory = useMemo(() => accuracyByCategory(progress), [progress]);
  const byDifficulty = useMemo(() => accuracyByDifficulty(progress), [progress]);
  const missed = useMemo(() => mostMissedQuestions(progress, 5), [progress]);
  const chapters = useMemo(() => chapterProgress(progress), [progress]);
  const focus = useMemo(() => focusAreas(progress), [progress]);

  const hasHistory = overall.seen > 0;
  const streak = effectiveStreak(progress, now);
  const hearts = heartsAvailable(progress, now);
  const refillMs = msUntilNextHeart(progress, now);
  const today = dailyXp(progress, now);

  return (
    <Screen bottomInset={BottomTabInset}>
      <View style={styles.header}>
        <ThemedText variant="overline" themeColor="textTertiary">
          Your progress
        </ThemedText>
        <ThemedText variant="title">Profile</ThemedText>
      </View>

      <Surface
        style={[styles.streakCard, { borderColor: withAlpha(theme.streak, 0.35), backgroundColor: withAlpha(theme.streak, 0.07) }]}
        testID="stat-streak">
        <View style={styles.streakTop}>
          <Image source={Mascot.flame} style={styles.streakMascot} contentFit="contain" accessible={false} />
          <View style={styles.streakText}>
            <View style={styles.streakValueRow}>
              <ThemedText variant="numeric" color={theme.streak} testID="stat-streak-value">
                {streak}
              </ThemedText>
              <ThemedText variant="heading">day streak</ThemedText>
            </View>
            <ThemedText variant="caption" themeColor="textSecondary">
              Best {progress.longestStreak}
            </ThemedText>
          </View>
        </View>

        <View style={styles.week} accessible accessibilityLabel="Daily goal over the last seven days">
          {weekOf(progress.xpByDay, progress.dailyGoal, now).map((day) => (
            <View key={day.key} style={styles.day}>
              <View
                style={[
                  styles.dayDot,
                  {
                    backgroundColor: day.met
                      ? theme.streak
                      : day.started
                        ? withAlpha(theme.streak, 0.3)
                        : withAlpha(theme.textTertiary, 0.15),
                    borderColor: day.isToday ? theme.streak : 'transparent',
                  },
                ]}>
                {day.met ? <Image source={GameIcon.flame} style={styles.dayFlame} contentFit="contain" /> : null}
              </View>
              <ThemedText variant="captionStrong" themeColor={day.isToday ? 'text' : 'textTertiary'}>
                {day.letter}
              </ThemedText>
            </View>
          ))}
        </View>
      </Surface>

      <View style={[styles.tiles, styles.tilesBelow]}>
        <StatTile
          label="Total XP"
          value={`${progress.xp}`}
          art={GameIcon.xp}
          detail={`${today} today`}
          testID="stat-xp"
          style={styles.half}
        />
        <StatTile
          label="Crowns"
          value={`${totalCrowns(progress)}`}
          detail={`of ${TOTAL_CROWNS}`}
          art={GameIcon.crown}
          testID="stat-crowns"
          style={styles.half}
        />
        <StatTile
          label="Lessons cleared"
          value={`${lessonsCompleted(progress)}`}
          detail={`of ${LESSONS.length}`}
          art={GameIcon.trophy}
          testID="stat-lessons"
          style={styles.half}
        />
        <StatTile
          label="Hearts"
          value={`${hearts}`}
          detail={
            refillMs === null
              ? 'full'
              : `+1 in ${Math.max(1, Math.ceil(refillMs / 60_000))} min`
          }
          art={GameIcon.heart}
          testID="stat-hearts"
          style={styles.half}
        />
      </View>

      <FocusList items={focus} />

      <ChapterList chapters={chapters} />

      <View style={styles.section}>
        <ThemedText variant="heading">Daily goal</ThemedText>
        <ThemedText variant="caption" themeColor="textTertiary">
          Hit it to keep your streak alive. {today} of {progress.dailyGoal} XP today.
        </ThemedText>
        <View style={styles.goalRow}>
          {DAILY_GOAL_OPTIONS.map((option) => {
            const selected = progress.dailyGoal === option;
            return (
              <Pressable
                key={option}
                onPress={() => chooseDailyGoal(option)}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                accessibilityLabel={`${option} XP a day`}
                testID={`goal-${option}`}
                style={[
                  styles.goalOption,
                  {
                    backgroundColor: selected ? withAlpha(theme.xp, 0.16) : theme.surface,
                    borderColor: selected ? theme.xp : theme.border,
                  },
                ]}>
                <ThemedText
                  variant="captionStrong"
                  color={selected ? theme.xp : theme.textSecondary}>
                  {option} XP
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
        {hearts < HEARTS_MAX ? (
          <ThemedText variant="caption" themeColor="textTertiary">
            Hearts refill on their own, or clear a round of practice without a miss to earn one
            back.
          </ThemedText>
        ) : null}
      </View>

      {!hasHistory ? (
        <Surface style={[styles.emptyCard, styles.section]} testID="stats-empty">
          <Image source={Mascot.magnifier} style={styles.emptyMascot} contentFit="contain" accessible={false} />
          <ThemedText variant="bodyStrong">Nothing tracked yet</ThemedText>
          <ThemedText variant="caption" themeColor="textSecondary">
            Finish a lesson and your accuracy, weakest topics, and most-missed questions will show
            up here.
          </ThemedText>
        </Surface>
      ) : (
        <>
          <View style={[styles.tiles, styles.section]}>
            <StatTile
              label="Overall accuracy"
              value={`${Math.round((overall.ratio ?? 0) * 100)}%`}
              art={GameIcon.target}
              testID="stat-accuracy"
            />
            <StatTile
              label="Answers given"
              value={`${overall.seen}`}
              art={GameIcon.lightbulb}
              testID="stat-answers"
            />
            <StatTile
              label="Timed runs"
              value={`${progress.runs.length}`}
              art={GameIcon.stopwatch}
              testID="stat-runs"
            />
          </View>

          <View style={styles.section}>
            <ThemedText variant="heading">By level</ThemedText>
            <Surface style={styles.levelCard}>
              {DIFFICULTIES.map((difficulty, index) => {
                const accuracy = byDifficulty[difficulty];
                return (
                  <View
                    key={difficulty}
                    style={[
                      styles.levelRow,
                      index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.border },
                    ]}>
                    <View style={styles.levelLabel}>
                      <ThemedText variant="bodyStrong">{DIFFICULTY_LABELS[difficulty]}</ThemedText>
                      <ThemedText variant="caption" themeColor="textTertiary">
                        {accuracy.seen === 0
                          ? 'Not attempted'
                          : `${accuracy.correct}/${accuracy.seen} correct`}
                      </ThemedText>
                    </View>
                    <View style={styles.levelBar}>
                      <ProgressBar
                        value={accuracy.ratio ?? 0}
                        height={6}
                        animate={false}
                        label={`${DIFFICULTY_LABELS[difficulty]} accuracy`}
                      />
                    </View>
                    <ThemedText variant="captionStrong" style={styles.levelPercent}>
                      {accuracy.ratio === null ? '—' : `${Math.round(accuracy.ratio * 100)}%`}
                    </ThemedText>
                  </View>
                );
              })}
            </Surface>
          </View>

          <View style={styles.section}>
            <ThemedText variant="heading">By category</ThemedText>
            <Surface style={styles.levelCard}>
              {CATEGORIES.map((category, index) => {
                const accuracy = byCategory[category.id];
                const accent = resolveAccent(category.accent);
                return (
                  <View
                    key={category.id}
                    style={[
                      styles.levelRow,
                      index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.border },
                    ]}>
                    <Image source={UnitBadge[category.id]} style={styles.categoryBadge} contentFit="contain" />
                    <View style={styles.levelLabel}>
                      <ThemedText variant="captionStrong">{category.name}</ThemedText>
                    </View>
                    <View style={styles.levelBar}>
                      <ProgressBar
                        value={accuracy.ratio ?? 0}
                        color={accent}
                        height={6}
                        animate={false}
                        label={`${category.name} accuracy`}
                      />
                    </View>
                    <ThemedText variant="captionStrong" style={styles.levelPercent}>
                      {accuracy.ratio === null ? '—' : `${Math.round(accuracy.ratio * 100)}%`}
                    </ThemedText>
                  </View>
                );
              })}
            </Surface>
          </View>

          {missed.length > 0 ? (
            <View style={styles.section} testID="stats-most-missed">
              <ThemedText variant="heading">Most missed</ThemedText>
              <ThemedText variant="caption" themeColor="textTertiary">
                The questions costing you the most points
              </ThemedText>
              {missed.map((entry) => (
                <Surface key={entry.question!.id} style={styles.missCard}>
                  <ThemedText variant="captionStrong" themeColor="textSecondary">
                    {entry.question!.prompt}
                  </ThemedText>
                  <View style={styles.missMeta}>
                    <Icon name="xmark.circle.fill" size={13} color={theme.danger} />
                    <ThemedText variant="caption" themeColor="textTertiary">
                      Missed {entry.wrong} of {entry.seen}
                    </ThemedText>
                  </View>
                  <ThemedText variant="caption" themeColor="textSecondary">
                    {entry.question!.explanation}
                  </ThemedText>
                </Surface>
              ))}
            </View>
          ) : null}

          <View style={styles.section}>
            {confirmingReset ? (
              <Surface style={styles.resetCard}>
                <ThemedText variant="bodyStrong">Reset all progress?</ThemedText>
                <ThemedText variant="caption" themeColor="textSecondary">
                  This clears your accuracy history, streak, and saved scores on this device. It
                  cannot be undone.
                </ThemedText>
                <View style={styles.resetActions}>
                  <Button
                    label="Yes, reset everything"
                    color={theme.danger}
                    onPress={() => {
                      resetProgress();
                      setConfirmingReset(false);
                    }}
                    testID="stats-reset-confirm"
                  />
                  <Button
                    label="Cancel"
                    variant="secondary"
                    onPress={() => setConfirmingReset(false)}
                    testID="stats-reset-cancel"
                  />
                </View>
              </Surface>
            ) : (
              <Button
                label="Reset progress"
                variant="ghost"
                icon="trash.fill"
                color={theme.danger}
                onPress={() => setConfirmingReset(true)}
                testID="stats-reset"
              />
            )}
          </View>
        </>
      )}
    </Screen>
  );
}

const STATUS_LABEL: Record<ChapterStatus, string> = {
  locked: 'Locked',
  'not-started': 'Not started',
  'in-progress': 'In progress',
  complete: 'Complete',
};

const percent = (ratio: number | null) => (ratio === null ? '—' : `${Math.round(ratio * 100)}%`);

/** "What to work on": the next most useful thing, each one tappable. */
function FocusList({ items }: { items: readonly FocusItem[] }) {
  const router = useRouter();
  const theme = useTheme();
  const resolveAccent = useAccent();
  if (items.length === 0) return null;

  const rowFor = (item: FocusItem) => {
    switch (item.kind) {
      case 'weak-topic': {
        const category = CATEGORY_BY_ID[item.categoryId];
        return {
          key: `topic-${item.categoryId}`,
          badge: UnitBadge[item.categoryId],
          title: `Practise ${category.name}`,
          detail: `${percent(item.accuracy.ratio)} correct over ${item.accuracy.seen} answers`,
          color: resolveAccent(category.accent),
          go: () => router.push(`/category/${item.categoryId}`),
        };
      }
      case 'mistakes':
        return {
          key: 'mistakes',
          badge: Mascot.oops,
          title: 'Clear your mistakes deck',
          detail: `${item.count} question${item.count === 1 ? '' : 's'} to get right twice`,
          color: theme.warning,
          go: () => router.push('/lesson?mode=practice'),
        };
      case 'unfinished-chapter': {
        const next = item.chapter.next!;
        return {
          key: `chapter-${item.chapter.section.id}`,
          badge: UnitBadge[next.unitId],
          title: `Finish ${item.chapter.section.title}`,
          detail: `Next: ${UNIT_BY_ID[next.unitId].category.name} · ${next.title}`,
          color: theme.tint,
          go: () => router.push(`/lesson?id=${next.id}`),
        };
      }
      case 'start':
        return {
          key: 'start',
          badge: UnitBadge[item.lesson.unitId],
          title: 'Start with Core checks',
          detail: `${UNIT_BY_ID[item.lesson.unitId].category.name} · ${item.lesson.title}`,
          color: theme.tint,
          go: () => router.push(`/lesson?id=${item.lesson.id}`),
        };
    }
  };

  return (
    <View style={styles.section} testID="profile-focus">
      <ThemedText variant="heading">What to work on</ThemedText>
      {items.map((item) => {
        const row = rowFor(item);
        return (
          <PressableCard
            key={row.key}
            onPress={row.go}
            testID={`focus-${row.key}`}
            accessibilityLabel={`${row.title}. ${row.detail}`}
            style={[styles.focusRow, { borderColor: withAlpha(row.color, 0.35) }]}>
            <Image source={row.badge} style={styles.focusBadge} contentFit="contain" />
            <View style={styles.levelLabel}>
              <ThemedText variant="bodyStrong">{row.title}</ThemedText>
              <ThemedText variant="caption" themeColor="textSecondary">
                {row.detail}
              </ThemedText>
            </View>
            <Icon name="chevron.right" size={13} color={theme.textTertiary} />
          </PressableCard>
        );
      })}
    </View>
  );
}

/** Every chapter with where the learner stands in it. */
function ChapterList({ chapters }: { chapters: readonly ChapterProgress[] }) {
  const theme = useTheme();

  const statusColor: Record<ChapterStatus, string> = {
    locked: theme.textTertiary,
    'not-started': theme.textSecondary,
    'in-progress': theme.tint,
    complete: theme.success,
  };

  return (
    <View style={styles.section} testID="profile-chapters">
      <ThemedText variant="heading">Chapters</ThemedText>
      <Surface style={styles.levelCard}>
        {chapters.map((chapter, index) => (
          <View
            key={chapter.section.id}
            testID={`chapter-${chapter.section.id}`}
            accessible
            accessibilityLabel={`Section ${chapter.section.id}, ${chapter.section.title}: ${
              STATUS_LABEL[chapter.status]
            }, ${chapter.lessonsComplete} of ${chapter.lessonCount} lessons, ${chapter.crowns} crowns, accuracy ${percent(
              chapter.accuracy.ratio
            )}`}
            style={[
              styles.chapterRow,
              index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.border },
            ]}>
            <View style={styles.chapterTop}>
              <View
                style={[
                  styles.chapterNumber,
                  { backgroundColor: chapter.status === 'locked' ? theme.well : withAlpha(statusColor[chapter.status], 0.16) },
                ]}>
                {chapter.status === 'locked' ? (
                  <Icon name="lock.fill" size={11} color={theme.textTertiary} />
                ) : chapter.status === 'complete' ? (
                  <Icon name="checkmark" size={12} color={theme.success} />
                ) : (
                  <ThemedText variant="captionStrong" color={statusColor[chapter.status]}>
                    {chapter.section.id}
                  </ThemedText>
                )}
              </View>
              <View style={styles.levelLabel}>
                <ThemedText variant="captionStrong" themeColor={chapter.status === 'locked' ? 'textTertiary' : 'text'}>
                  {chapter.section.title}
                </ThemedText>
                <ThemedText variant="caption" themeColor="textTertiary">
                  {chapter.lessonsComplete}/{chapter.lessonCount} lessons · {chapter.crowns}/{chapter.maxCrowns} crowns
                  {chapter.accuracy.seen > 0 ? ` · ${percent(chapter.accuracy.ratio)} correct` : ''}
                </ThemedText>
              </View>
              <Pill label={STATUS_LABEL[chapter.status]} color={statusColor[chapter.status]} />
            </View>
            <ProgressBar
              value={chapter.lessonCount === 0 ? 0 : chapter.lessonsComplete / chapter.lessonCount}
              color={chapter.status === 'complete' ? theme.success : theme.tint}
              height={6}
              animate={false}
              label={`${chapter.section.title} lessons cleared`}
            />
          </View>
        ))}
      </Surface>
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
    paddingVertical: Spacing.six,
  },
  tiles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  tilesBelow: {
    marginTop: Spacing.three,
  },
  /** Two tiles to a row. */
  half: {
    flexBasis: '45%',
  },
  streakCard: {
    borderWidth: 1.5,
    gap: Spacing.four,
  },
  streakTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  streakMascot: {
    width: 84,
    height: 84,
    marginVertical: -Spacing.two,
  },
  streakText: {
    flex: 1,
    gap: 2,
  },
  streakValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.two,
  },
  week: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  day: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  dayDot: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayFlame: {
    width: 20,
    height: 20,
  },
  emptyMascot: {
    width: 110,
    height: 110,
  },
  section: {
    marginTop: Spacing.six,
    gap: Spacing.three,
  },
  goalRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  goalOption: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three - 1,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  levelCard: {
    padding: 0,
  },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  categoryBadge: {
    width: 28,
    height: 28,
  },
  focusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  focusBadge: {
    width: 40,
    height: 40,
  },
  chapterRow: {
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  chapterTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  chapterNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelLabel: {
    flex: 1,
    gap: 1,
  },
  levelBar: {
    width: 70,
  },
  levelPercent: {
    width: 40,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  missCard: {
    gap: Spacing.two,
  },
  missMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  resetCard: {
    gap: Spacing.two,
  },
  resetActions: {
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
});
