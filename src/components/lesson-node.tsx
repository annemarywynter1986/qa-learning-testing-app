import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { darken, withAlpha } from '@/components/pill';
import { ThemedText } from '@/components/themed-text';
import { GameIcon } from '@/constants/art';
import { Radius, Spacing } from '@/constants/theme';
import { MAX_CROWNS, type Lesson } from '@/data';
import { useTheme } from '@/hooks/use-theme';

export type NodeStatus = 'locked' | 'current' | 'complete' | 'gilded';

type LessonNodeProps = {
  lesson: Lesson;
  status: NodeStatus;
  crowns: number;
  /** The lesson "Up next" points at: carries the START bubble. */
  isNext: boolean;
  onPress: () => void;
};

const SIZE = 52;
const DEPTH = 5;
/** Room above every node for the START bubble, so the row's nodes stay level. */
export const BUBBLE_SPACE = 30;

/**
 * One lesson in a unit's row: a round 3D button whose fill says where it stands
 * (gold when done, teal when open, grey when locked), with crown dashes and the
 * lesson name underneath. Locked nodes stay pressable so a tap can explain why
 * they are shut rather than doing nothing.
 */
export function LessonNode({ lesson, status, crowns, isNext, onPress }: LessonNodeProps) {
  const theme = useTheme();

  const isLocked = status === 'locked';
  const isDone = status === 'complete' || status === 'gilded';
  const fill = isLocked ? theme.well : isDone ? theme.xp : theme.tint;

  const label = `${lesson.title}${
    isLocked ? ', locked' : `, ${crowns} of ${MAX_CROWNS} crowns`
  }`;

  return (
    <View style={styles.wrapper}>
      {isNext ? (
        <View style={styles.bubbleWrap} pointerEvents="none">
          <View style={[styles.bubble, { backgroundColor: theme.tint }]}>
            <ThemedText variant="overline" color={theme.textOnAccent}>
              Start
            </ThemedText>
          </View>
          <View style={[styles.bubbleTail, { borderTopColor: theme.tint }]} />
        </View>
      ) : null}

      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint={
          isLocked ? 'Finish the lesson before this one to open it.' : 'Start this lesson'
        }
        accessibilityState={{ disabled: false }}
        testID={`lesson-node-${lesson.id}`}
        style={({ pressed }) => [
          styles.shelf,
          {
            backgroundColor: darken(fill, isLocked ? 0.08 : 0.3),
            paddingTop: pressed ? DEPTH : 0,
            paddingBottom: pressed ? 0 : DEPTH,
          },
          isNext && { boxShadow: `0 0 0 4px ${withAlpha(theme.tint, 0.22)}` },
        ]}>
        <View style={[styles.face, { backgroundColor: fill }]}>
          <NodeGlyph lesson={lesson} status={status} isLocked={isLocked} />
        </View>
      </Pressable>

      <View style={styles.pips}>
        {Array.from({ length: MAX_CROWNS }, (_, index) => (
          <View
            key={index}
            style={[
              styles.pip,
              {
                backgroundColor:
                  index < crowns ? theme.xp : withAlpha(theme.textTertiary, 0.25),
              },
            ]}
          />
        ))}
      </View>

      <ThemedText
        variant={isNext ? 'captionStrong' : 'caption'}
        themeColor={isLocked ? 'textTertiary' : 'text'}
        style={styles.title}
        numberOfLines={2}>
        {lesson.title}
      </ThemedText>
    </View>
  );
}

function NodeGlyph({
  lesson,
  status,
  isLocked,
}: {
  lesson: Lesson;
  status: NodeStatus;
  isLocked: boolean;
}) {
  const theme = useTheme();

  // The review and a maxed-out lesson use the illustrated trophy and crown;
  // the rest are plain glyphs that sit on the coloured face.
  if (status === 'gilded') {
    return <Image source={GameIcon.crown} style={styles.art} contentFit="contain" />;
  }
  if (lesson.kind === 'review') {
    return (
      <Image
        source={GameIcon.trophy}
        style={[styles.art, isLocked && styles.artLocked]}
        contentFit="contain"
      />
    );
  }

  const glyph = isLocked ? 'lock.fill' : status === 'complete' ? 'checkmark' : 'play.fill';
  return (
    <Icon name={glyph} size={22} color={isLocked ? theme.textTertiary : theme.textOnAccent} />
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.one,
    paddingTop: BUBBLE_SPACE,
    paddingHorizontal: 2,
  },
  bubbleWrap: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
  },
  bubble: {
    paddingHorizontal: Spacing.two + 2,
    paddingVertical: 3,
    borderRadius: Radius.sm,
  },
  bubbleTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  shelf: {
    borderRadius: Radius.pill,
  },
  face: {
    width: SIZE,
    height: SIZE,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  art: {
    width: 30,
    height: 30,
  },
  artLocked: {
    opacity: 0.4,
  },
  pips: {
    flexDirection: 'row',
    gap: 3,
    marginTop: Spacing.half,
  },
  pip: {
    width: 10,
    height: 4,
    borderRadius: 2,
  },
  title: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 15,
  },
});
