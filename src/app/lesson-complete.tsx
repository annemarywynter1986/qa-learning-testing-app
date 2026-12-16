import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { Button } from '@/components/button';
import { Surface } from '@/components/card';
import { Icon } from '@/components/icon';
import { withAlpha } from '@/components/pill';
import { Screen } from '@/components/screen';
import { StatTile } from '@/components/stat-tile';
import { ThemedText } from '@/components/themed-text';
import { GameIcon, Mascot } from '@/constants/art';
import { Spacing } from '@/constants/theme';
import { LESSON_BY_ID, MAX_CROWNS, QUESTION_BY_ID, UNIT_BY_ID } from '@/data';
import { useNow } from '@/hooks/use-now';
import { useTheme } from '@/hooks/use-theme';
import { useProgress } from '@/store/progress-provider';
import {
  HEARTS_MAX,
  heartsAvailable,
  isLessonUnlocked,
  mistakeQuestionIds,
  msUntilNextHeart,
  nextLesson,
} from '@/store/progress-state';

/** Rounds a refill wait up to whole minutes — the countdown ticks per minute. */
const minutesUntil = (ms: number) => Math.max(1, Math.ceil(ms / 60_000));

export default function LessonCompleteScreen() {
  const router = useRouter();
  const theme = useTheme();
  const now = useNow();
  const { progress, lastLesson } = useProgress();

  const lesson = lastLesson ? LESSON_BY_ID.get(lastLesson.lessonId) : undefined;
  const unit = lesson ? UNIT_BY_ID[lesson.unitId] : undefined;

  const summary = useMemo(() => {
    if (!lastLesson) return null;
    // Only the first look at each question counts: a re-ask you then got right
    // should not read as 50%.
    const firstLooks = new Map<string, boolean>();
    for (const answer of lastLesson.answers) {
      if (!firstLooks.has(answer.questionId)) firstLooks.set(answer.questionId, answer.wasCorrect);
    }
    const total = firstLooks.size;
    const correct = [...firstLooks.values()].filter(Boolean).length;
    return { correct, total, ratio: total === 0 ? 0 : correct / total };
  }, [lastLesson]);

  if (!lastLesson || !lesson || !summary) {
    return (
      <Screen scroll={false}>
        <View style={styles.empty}>
          <ThemedText variant="heading">No recent lesson</ThemedText>
          <ThemedText variant="body" themeColor="textSecondary">
            Finish a lesson to see how it went.
          </ThemedText>
          <Button label="Back to the path" onPress={() => router.replace('/')} />
        </View>
      </Screen>
    );
  }

  const deckSize = mistakeQuestionIds(progress).length;
  const missed = [...new Set(
    lastLesson.answers.filter((answer) => !answer.wasCorrect).map((answer) => answer.questionId)
  )]
    .map((questionId) => QUESTION_BY_ID.get(questionId))
    .filter((question): question is NonNullable<typeof question> => question !== undefined);

  if (lastLesson.outOfHearts) {
    const waitMs = msUntilNextHeart(progress, now);

    return (
      <Screen>
        <Animated.View entering={FadeInDown.duration(300)} style={styles.hero}>
          <Animated.View entering={ZoomIn.duration(420).springify()}>
            <Image source={Mascot.sleepy} style={styles.mascot} contentFit="contain" accessible={false} />
          </Animated.View>
          <ThemedText variant="title" testID="lesson-failed">
            Out of hearts
          </ThemedText>
          <ThemedText variant="body" themeColor="textSecondary" style={styles.centered}>
            {waitMs === null
              ? 'Your hearts are back — try the lesson again.'
              : `One heart comes back in about ${minutesUntil(waitMs)} min. You can also earn one by clearing a round of practice without a miss.`}
          </ThemedText>

          {/* The empty row makes the wait visible: the first heart is the one refilling. */}
          <View style={styles.heartRow} accessible accessibilityLabel={`0 of ${HEARTS_MAX} hearts`}>
            {Array.from({ length: HEARTS_MAX }, (_, index) => (
              <View key={index} style={styles.heartSlot}>
                <Image
                  source={GameIcon.heartEmpty}
                  style={[styles.heartArt, index > 0 && styles.heartArtWaiting]}
                  contentFit="contain"
                />
                {index === 0 && waitMs !== null ? (
                  <ThemedText variant="captionStrong" color={theme.heart} style={styles.tabular}>
                    {minutesUntil(waitMs)} min
                  </ThemedText>
                ) : null}
              </View>
            ))}
          </View>
        </Animated.View>

        <View style={styles.actions}>
          {deckSize > 0 ? (
            <Button
              label="Practise your mistakes"
              icon="arrow.counterclockwise"
              onPress={() => router.replace('/lesson?mode=practice')}
              testID="failed-practice"
            />
          ) : null}
          <Button
            label="Back to the path"
            variant={deckSize > 0 ? 'secondary' : 'primary'}
            onPress={() => router.replace('/')}
            testID="failed-home"
          />
        </View>

        {missed.length > 0 ? <MissList missed={missed} /> : null}
      </Screen>
    );
  }

  const gainedCrown = lastLesson.crownsAfter > lastLesson.crownsBefore;
  const upcoming = nextLesson(progress);
  const canContinue = upcoming !== null && isLessonUnlocked(progress, upcoming.id);

  return (
    <Screen>
      <Animated.View entering={FadeInDown.duration(300)} style={styles.hero}>
        <Animated.View entering={ZoomIn.duration(420).springify()}>
          <Image
            source={lastLesson.perfect ? Mascot.star : Mascot.celebrate}
            style={styles.mascot}
            contentFit="contain"
            accessible={false}
          />
        </Animated.View>

        <ThemedText variant="overline" themeColor="textTertiary">
          {unit ? unit.category.name : 'Lesson'} · {lesson.title}
        </ThemedText>
        <ThemedText variant="title" testID="lesson-complete">
          {lastLesson.perfect ? 'Flawless!' : 'Lesson complete'}
        </ThemedText>
      </Animated.View>

      <View style={styles.tiles}>
        <StatTile
          label="XP earned"
          value={`+${lastLesson.xpAwarded}`}
          art={GameIcon.xp}
          detail={lastLesson.perfect ? 'includes perfect bonus' : undefined}
          testID="lesson-xp"
        />
        <StatTile
          label="First-try accuracy"
          value={`${Math.round(summary.ratio * 100)}%`}
          art={GameIcon.target}
          detail={`${summary.correct} of ${summary.total}`}
          testID="lesson-accuracy"
        />
        <StatTile
          label="Hearts left"
          value={`${heartsAvailable(progress, now)}`}
          art={GameIcon.heart}
          testID="lesson-hearts"
        />
      </View>

      {gainedCrown ? (
        <Surface style={[styles.banner, { borderColor: withAlpha(theme.xp, 0.4), backgroundColor: withAlpha(theme.xp, 0.08) }]}>
          <Image source={GameIcon.crown} style={styles.bannerArt} contentFit="contain" />
          <View style={styles.bannerText}>
            <ThemedText variant="bodyStrong">
              {lastLesson.crownsAfter === MAX_CROWNS ? 'Lesson mastered' : 'Crown earned'}
            </ThemedText>
            <ThemedText variant="caption" themeColor="textSecondary">
              Crown {lastLesson.crownsAfter} of {MAX_CROWNS}
              {lastLesson.crownsAfter < MAX_CROWNS
                ? ' — replay it to push the level higher.'
                : ' — nothing left to prove here.'}
            </ThemedText>
          </View>
        </Surface>
      ) : null}

      {lastLesson.metGoal ? (
        <Surface style={[styles.banner, { borderColor: withAlpha(theme.streak, 0.4) }]}>
          <Image source={GameIcon.flame} style={styles.bannerArt} contentFit="contain" />
          <View style={styles.bannerText}>
            <ThemedText variant="bodyStrong">Daily goal hit</ThemedText>
            <ThemedText variant="caption" themeColor="textSecondary">
              {lastLesson.streak === 1
                ? 'Streak started — come back tomorrow to keep it.'
                : `${lastLesson.streak}-day streak.`}
            </ThemedText>
          </View>
        </Surface>
      ) : null}

      <View style={styles.actions}>
        {canContinue ? (
          <Button
            label={`Continue to ${upcoming.title}`}
            icon="arrow.right"
            onPress={() => router.replace(`/lesson?id=${upcoming.id}`)}
            testID="lesson-continue"
          />
        ) : null}
        <Button
          label="Back to the path"
          variant={canContinue ? 'secondary' : 'primary'}
          onPress={() => router.replace('/')}
          testID="lesson-home"
        />
      </View>

      {missed.length > 0 ? <MissList missed={missed} /> : null}
    </Screen>
  );
}

/** The questions this run got wrong, with the right answer and why. */
function MissList({ missed }: { missed: readonly NonNullable<ReturnType<typeof QUESTION_BY_ID.get>>[] }) {
  const theme = useTheme();

  return (
    <View style={styles.review}>
      <ThemedText variant="heading">Worth another look</ThemedText>
      <ThemedText variant="caption" themeColor="textTertiary">
        {missed.length} added to your practice deck
      </ThemedText>

      {missed.map((question) => (
        <Surface key={question.id} style={styles.missCard} testID={`miss-${question.id}`}>
          <ThemedText variant="captionStrong" themeColor="textSecondary">
            {question.prompt}
          </ThemedText>
          <View style={styles.answerRow}>
            <Icon name="checkmark.circle.fill" size={15} color={theme.success} />
            <ThemedText variant="captionStrong" color={theme.success} style={styles.answerText}>
              {question.choices[question.answer]}
            </ThemedText>
          </View>
          <ThemedText variant="caption" themeColor="textSecondary">
            {question.explanation}
          </ThemedText>
        </Surface>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    justifyContent: 'center',
    gap: Spacing.three,
  },
  hero: {
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.five,
  },
  mascot: {
    width: 168,
    height: 168,
  },
  heartRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.two,
    marginTop: Spacing.three,
  },
  heartSlot: {
    alignItems: 'center',
    gap: 2,
  },
  heartArt: {
    width: 36,
    height: 36,
  },
  heartArtWaiting: {
    opacity: 0.45,
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
  bannerArt: {
    width: 30,
    height: 30,
  },
  centered: {
    textAlign: 'center',
  },
  tiles: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderWidth: 1,
    marginTop: Spacing.three,
  },
  bannerText: {
    flex: 1,
    gap: 1,
  },
  actions: {
    marginTop: Spacing.five,
    gap: Spacing.two,
  },
  review: {
    marginTop: Spacing.six,
    gap: Spacing.three,
  },
  missCard: {
    gap: Spacing.two,
  },
  answerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  answerText: {
    flex: 1,
  },
});
