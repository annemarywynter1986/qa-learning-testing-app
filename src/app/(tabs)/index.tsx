import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform, Pressable, type ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PressableCard, Surface } from '@/components/card';
import { Icon } from '@/components/icon';
import { LessonNode, type NodeStatus } from '@/components/lesson-node';
import { withAlpha } from '@/components/pill';
import { ProgressBar } from '@/components/progress-bar';
import { Screen, WEB_TAB_BAR_HEIGHT } from '@/components/screen';
import { StatusBarRow, StatusChip } from '@/components/status-bar-row';
import { ThemedText } from '@/components/themed-text';
import { NODE_COLUMN, UnitRow, type UnitState } from '@/components/unit-row';
import { BANNER_ASPECT, GameIcon, Mascot, SectionBanner, UnitBadge } from '@/constants/art';
import { BottomTabInset, Radius, Spacing } from '@/constants/theme';
import { MAX_CROWNS, SECTION_OF_UNIT, SECTIONS, UNIT_BY_ID, type CategoryId, type Lesson, type Section, type Unit } from '@/data';
import { useNow } from '@/hooks/use-now';
import { useTheme } from '@/hooks/use-theme';
import { useProgress } from '@/store/progress-provider';
import {
  crownsFor,
  dailyXp,
  effectiveStreak,
  heartsAvailable,
  isLessonComplete,
  isLessonUnlocked,
  isSectionUnlocked,
  msUntilNextHeart,
  nextLesson,
  totalCrowns,
  unitProgress,
  type Progress,
} from '@/store/progress-state';

/** How long a "locked" explanation stays on screen. */
const HINT_MS = 2600;

/** Why a locked chapter is shut: it waits on the mandatory first section. */
const CHAPTER_LOCKED_HINT = `Finish Section ${SECTIONS[0].id}, ${SECTIONS[0].title}, then take the other chapters in any order.`;

const statusFor = (progress: Progress, lesson: Lesson): NodeStatus => {
  if (crownsFor(progress, lesson.id) >= MAX_CROWNS) return 'gilded';
  if (!isLessonUnlocked(progress, lesson.id)) return 'locked';
  return isLessonComplete(progress, lesson.id) ? 'complete' : 'current';
};

const unitStateFor = (progress: Progress, unit: Unit, upcoming: Lesson | null): UnitState => {
  const stats = unitProgress(progress, unit.lessons);
  if (stats.lessonsComplete === stats.lessonCount) return 'done';
  if (upcoming?.unitId === unit.id) return 'current';
  return isLessonUnlocked(progress, unit.lessons[0].id) ? 'open' : 'locked';
};

export default function PathScreen() {
  const router = useRouter();
  const theme = useTheme();
  const now = useNow();
  const { progress } = useProgress();

  const [hint, setHint] = useState<string | null>(null);
  /**
   * Units the learner opened or closed by hand. Anything not listed follows the
   * default: only the unit holding the next lesson is open.
   */
  const [toggled, setToggled] = useState<Partial<Record<CategoryId, boolean>>>({});

  /**
   * The path is long, and after Core checks the learner picks any chapter, so
   * the jump bar scrolls straight to a section instead of a long swipe.
   */
  const scrollRef = useRef<ScrollView>(null);
  const sectionY = useRef<Record<number, number>>({});
  const insets = useSafeAreaInsets();
  // Section offsets are measured inside the screen's padded column, and content
  // scrolls under the status bar on iOS and under the top tab bar on web, so
  // land the section just below whichever is there.
  const webBar = Platform.OS === 'web' ? WEB_TAB_BAR_HEIGHT : 0;
  const columnTop = Spacing.four + webBar;
  const clearance = (Platform.OS === 'web' ? webBar : insets.top) + Spacing.three;
  const jumpTo = useCallback(
    (sectionId: number) => {
      const y = sectionY.current[sectionId];
      if (y !== undefined) {
        scrollRef.current?.scrollTo({ y: Math.max(0, y + columnTop - clearance), animated: true });
      }
    },
    [columnTop, clearance]
  );

  useEffect(() => {
    if (hint === null) return;
    const timer = setTimeout(() => setHint(null), HINT_MS);
    return () => clearTimeout(timer);
  }, [hint]);

  const hearts = heartsAvailable(progress, now);
  const refillMs = msUntilNextHeart(progress, now);
  const streak = effectiveStreak(progress, now);
  const today = dailyXp(progress, now);
  const crowns = totalCrowns(progress);
  const upcoming = nextLesson(progress);

  const onNodePress = useCallback(
    (lesson: Lesson) => {
      if (!isLessonUnlocked(progress, lesson.id)) {
        setHint(
          isSectionUnlocked(progress, SECTION_OF_UNIT[lesson.unitId])
            ? 'Finish the lesson before this one to unlock it.'
            : CHAPTER_LOCKED_HINT
        );
        return;
      }
      if (hearts === 0) {
        setHint(
          refillMs === null
            ? 'Out of hearts.'
            : `Out of hearts — one comes back in about ${Math.max(1, Math.ceil(refillMs / 60_000))} min.`
        );
        return;
      }
      router.push(`/lesson?id=${lesson.id}`);
    },
    [progress, hearts, refillMs, router]
  );

  const isExpanded = (unit: Unit) => toggled[unit.id] ?? unit.id === upcoming?.unitId;

  const onUnitPress = useCallback(
    (unit: Unit, state: UnitState, expanded: boolean) => {
      if (state === 'locked') {
        setHint(
          isSectionUnlocked(progress, SECTION_OF_UNIT[unit.id])
            ? `Finish Unit ${unit.position - 1} to unlock ${unit.category.name}.`
            : CHAPTER_LOCKED_HINT
        );
        return;
      }
      setToggled((current) => ({ ...current, [unit.id]: !expanded }));
    },
    [progress]
  );

  return (
    <>
      <Screen ref={scrollRef} bottomInset={BottomTabInset}>
        <View style={styles.header}>
          <StatusBarRow>
            <StatusChip
              art={GameIcon.heart}
              value={`${hearts}`}
              color={theme.heart}
              spent={hearts === 0}
              label={`${hearts} hearts`}
              testID="chip-hearts"
            />
            <StatusChip
              art={GameIcon.flame}
              value={`${streak}`}
              color={theme.streak}
              spent={streak === 0}
              label={`${streak} day streak`}
              testID="chip-streak"
            />
            <StatusChip
              art={GameIcon.xp}
              value={`${progress.xp}`}
              color={theme.xp}
              label={`${progress.xp} total XP`}
              testID="chip-xp"
            />
            <StatusChip
              art={GameIcon.crown}
              value={`${crowns}`}
              color={theme.xp}
              label={`${crowns} crowns`}
              testID="chip-crowns"
            />
          </StatusBarRow>

          <Surface style={styles.goal}>
            <Image source={GameIcon.target} style={styles.goalArt} contentFit="contain" />
            <View style={styles.goalText}>
              <ThemedText variant="captionStrong" themeColor="textSecondary">
                Daily goal
              </ThemedText>
              <ThemedText variant="bodyStrong" style={styles.tabular} testID="daily-goal">
                {Math.min(today, progress.dailyGoal)} / {progress.dailyGoal} XP
              </ThemedText>
            </View>
            <View style={styles.goalBar}>
              <ProgressBar
                value={progress.dailyGoal === 0 ? 1 : today / progress.dailyGoal}
                color={theme.brandBright}
                height={12}
                label="Daily goal progress"
              />
            </View>
          </Surface>

          {upcoming ? (
            <PressableCard
              onPress={() => onNodePress(upcoming)}
              testID="continue-lesson"
              accessibilityLabel={`Continue: ${upcoming.title}`}
              accessibilityHint="Opens the next lesson on your path"
              style={[styles.upNext, { borderColor: withAlpha(theme.tint, 0.35), backgroundColor: withAlpha(theme.tint, 0.06) }]}>
              <Image source={UnitBadge[upcoming.unitId]} style={styles.upNextBadge} contentFit="contain" />
              <View style={styles.upNextText}>
                <ThemedText variant="overline" themeColor="textTertiary">
                  Up next
                </ThemedText>
                <ThemedText variant="heading">{upcoming.title}</ThemedText>
                <ThemedText variant="caption" themeColor="textSecondary" numberOfLines={1}>
                  {UNIT_BY_ID[upcoming.unitId].category.name} · +{upcoming.xp} XP
                </ThemedText>
              </View>
              <View style={[styles.startButton, { backgroundColor: theme.tint, boxShadow: `0 3px 0 ${theme.tintPressed}` }]}>
                <ThemedText variant="bodyStrong" color={theme.textOnAccent}>
                  Start
                </ThemedText>
                <Icon name="arrow.right" size={13} color={theme.textOnAccent} />
              </View>
            </PressableCard>
          ) : (
            <Surface style={[styles.upNext, { borderColor: withAlpha(theme.xp, 0.4) }]}>
              <Image source={GameIcon.crown} style={styles.upNextBadge} contentFit="contain" />
              <View style={styles.upNextText}>
                <ThemedText variant="heading">Path complete</ThemedText>
                <ThemedText variant="caption" themeColor="textSecondary">
                  Every lesson cleared. Replay any lesson to push its crown level.
                </ThemedText>
              </View>
            </Surface>
          )}

          <ChapterJumpBar progress={progress} onJump={jumpTo} />
        </View>

        {SECTIONS.map((section) => (
          <SectionBlock
            key={section.id}
            onLayoutY={(y) => {
              sectionY.current[section.id] = y;
            }}
            section={section}
            progress={progress}
            upcoming={upcoming}
            isExpanded={isExpanded}
            onUnitPress={onUnitPress}
            onNodePress={onNodePress}
          />
        ))}
      </Screen>

      {hint ? (
        <View style={[styles.hintWrap, { bottom: BottomTabInset + Spacing.five }]} pointerEvents="none">
          <View style={[styles.hint, { backgroundColor: theme.text }]}>
            <ThemedText variant="captionStrong" color={theme.background} style={styles.hintText}>
              {hint}
            </ThemedText>
          </View>
        </View>
      ) : null}
    </>
  );
}

/** One chip per section; a tap scrolls the path to that section. */
function ChapterJumpBar({
  progress,
  onJump,
}: {
  progress: Progress;
  onJump: (sectionId: number) => void;
}) {
  const theme = useTheme();

  return (
    <View style={styles.jump}>
      <ThemedText variant="captionStrong" themeColor="textSecondary">
        Jump to a chapter
      </ThemedText>
      {/* Wraps rather than scrolling sideways, so every chapter is always in view. */}
      <View style={styles.jumpRow} testID="chapter-jump">
        {SECTIONS.map((section) => {
          const locked = !isSectionUnlocked(progress, section);
          return (
            <Pressable
              key={section.id}
              onPress={() => onJump(section.id)}
              accessibilityRole="button"
              accessibilityLabel={`Jump to section ${section.id}, ${section.title}${locked ? ', locked' : ''}`}
              testID={`jump-section-${section.id}`}
              style={({ pressed }) => [
                styles.jumpChip,
                {
                  backgroundColor: pressed ? theme.surfacePressed : theme.surface,
                  borderColor: theme.border,
                },
              ]}>
              <View style={[styles.jumpNumber, { backgroundColor: locked ? theme.well : theme.tint }]}>
                {locked ? (
                  <Icon name="lock.fill" size={10} color={theme.textTertiary} />
                ) : (
                  <ThemedText variant="captionStrong" color={theme.textOnAccent}>
                    {section.id}
                  </ThemedText>
                )}
              </View>
              <ThemedText variant="captionStrong" themeColor={locked ? 'textTertiary' : 'text'}>
                {section.title}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function SectionBlock({
  onLayoutY,
  section,
  progress,
  upcoming,
  isExpanded,
  onUnitPress,
  onNodePress,
}: {
  onLayoutY: (y: number) => void;
  section: Section;
  progress: Progress;
  upcoming: Lesson | null;
  isExpanded: (unit: Unit) => boolean;
  onUnitPress: (unit: Unit, state: UnitState, expanded: boolean) => void;
  onNodePress: (lesson: Lesson) => void;
}) {
  const theme = useTheme();

  return (
    <View style={styles.section} onLayout={(event) => onLayoutY(event.nativeEvent.layout.y)}>
      <View style={styles.sectionHeader}>
        <Image
          source={SectionBanner[section.id]}
          style={styles.banner}
          contentFit="cover"
          accessibilityIgnoresInvertColors
        />
        <View style={styles.sectionTitle}>
          <ThemedText variant="overline" color={theme.tint}>
            Section {section.id}
          </ThemedText>
          <ThemedText variant="title">{section.title}</ThemedText>
          <ThemedText variant="caption" themeColor="textSecondary">
            {section.blurb}
          </ThemedText>
          {section.id === SECTIONS[0].id ? null : (
            <ThemedText
              variant="caption"
              themeColor="textTertiary"
              testID={`section-${section.id}-access`}
            >
              {isSectionUnlocked(progress, section)
                ? 'Open — take the chapters in any order.'
                : `Unlocks after ${SECTIONS[0].title}.`}
            </ThemedText>
          )}
        </View>
      </View>

      <View style={styles.units}>
        {/* The trail: one line down the badge column, behind every unit. */}
        <View
          style={[styles.trail, { backgroundColor: withAlpha(theme.textTertiary, 0.22) }]}
          pointerEvents="none"
        />

        {section.units.map((unit) => {
          const state = unitStateFor(progress, unit, upcoming);
          const expanded = state !== 'locked' && isExpanded(unit);
          return (
            <View key={unit.id} style={styles.unit} testID={`unit-${unit.id}`}>
              <UnitRow
                unit={unit}
                state={state}
                stats={unitProgress(progress, unit.lessons)}
                expanded={expanded}
                onPress={() => onUnitPress(unit, state, expanded)}
              />

              {expanded ? (
                <View style={styles.lessons}>
                  <View style={styles.lessonRow}>
                    <View
                      style={[styles.lessonLine, { backgroundColor: withAlpha(theme.textTertiary, 0.25) }]}
                      pointerEvents="none"
                    />
                    {unit.lessons.map((lesson) => (
                      <LessonNode
                        key={lesson.id}
                        lesson={lesson}
                        status={statusFor(progress, lesson)}
                        crowns={crownsFor(progress, lesson.id)}
                        isNext={lesson.id === upcoming?.id}
                        onPress={() => onNodePress(lesson)}
                      />
                    ))}
                  </View>

                  {state === 'current' ? (
                    <Image
                      source={Mascot.sitting}
                      style={styles.mascot}
                      contentFit="contain"
                      accessible={false}
                    />
                  ) : null}
                </View>
              ) : null}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const NODE_FACE = 52;

const styles = StyleSheet.create({
  header: {
    gap: Spacing.three,
  },
  jump: {
    gap: Spacing.two,
  },
  jumpRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  jumpChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two,
    paddingLeft: Spacing.two,
    paddingRight: Spacing.three,
    borderRadius: Radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
  },
  jumpNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
  goal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  goalArt: {
    width: 40,
    height: 40,
  },
  goalText: {
    gap: 0,
  },
  goalBar: {
    flex: 1,
  },
  upNext: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderWidth: 1.5,
  },
  upNextBadge: {
    width: 46,
    height: 46,
  },
  upNextText: {
    flex: 1,
    gap: 1,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two + 2,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
  },
  section: {
    marginTop: Spacing.seven,
    gap: Spacing.five,
  },
  sectionHeader: {
    gap: Spacing.three,
  },
  banner: {
    width: '100%',
    aspectRatio: BANNER_ASPECT,
    borderRadius: Radius.lg,
  },
  sectionTitle: {
    gap: Spacing.one,
  },
  units: {
    gap: Spacing.four,
  },
  trail: {
    position: 'absolute',
    left: NODE_COLUMN / 2 - 2,
    top: Spacing.five,
    bottom: Spacing.five,
    width: 4,
    borderRadius: 2,
  },
  unit: {
    gap: Spacing.two,
  },
  lessons: {
    marginLeft: NODE_COLUMN + Spacing.three,
  },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  /** Joins the four lesson nodes through their centres. */
  lessonLine: {
    position: 'absolute',
    left: '12.5%',
    right: '12.5%',
    // START bubble space + half a node + the node's 3D shelf.
    top: 30 + NODE_FACE / 2,
    height: 4,
    borderRadius: 2,
  },
  mascot: {
    width: 104,
    height: 104,
    alignSelf: 'flex-end',
    marginTop: -Spacing.two,
  },
  hintWrap: {
    position: 'absolute',
    left: Spacing.four,
    right: Spacing.four,
    alignItems: 'center',
  },
  hint: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    borderRadius: Radius.pill,
    maxWidth: 420,
  },
  hintText: {
    textAlign: 'center',
  },
});
