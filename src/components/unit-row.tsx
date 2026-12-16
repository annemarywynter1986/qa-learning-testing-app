import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { withAlpha } from '@/components/pill';
import { ThemedText } from '@/components/themed-text';
import { GameIcon, UnitBadge } from '@/constants/art';
import { Radius, Spacing } from '@/constants/theme';
import type { Unit } from '@/data';
import { useAccent, useTheme } from '@/hooks/use-theme';
import type { UnitProgress } from '@/store/progress-state';

/**
 * - `done`: every lesson cleared.
 * - `current`: holds the lesson "Up next" points at.
 * - `open`: unlocked but not the next stop (only reachable by replaying).
 * - `locked`: its first lesson is still shut.
 */
export type UnitState = 'done' | 'current' | 'open' | 'locked';

/** Width of the column the unit badges sit in; the path trail runs down its middle. */
export const NODE_COLUMN = 64;
const BADGE = 56;

type UnitRowProps = {
  unit: Unit;
  state: UnitState;
  stats: UnitProgress;
  expanded: boolean;
  onPress: () => void;
};

/** A stop on the path: the unit's badge on the trail, and a card naming it. */
export function UnitRow({ unit, state, stats, expanded, onPress }: UnitRowProps) {
  const theme = useTheme();
  const resolveAccent = useAccent();
  const accent = resolveAccent(unit.category.accent);

  const isLocked = state === 'locked';
  const isCurrent = state === 'current';

  const cardColors = isCurrent
    ? { backgroundColor: withAlpha(theme.xp, 0.1), borderColor: withAlpha(theme.xp, 0.55) }
    : isLocked
      ? { backgroundColor: withAlpha(theme.well, 0.6), borderColor: 'transparent' }
      : { backgroundColor: theme.surface, borderColor: theme.border };

  return (
    <View style={styles.row}>
      <View style={styles.nodeColumn}>
        {isLocked ? (
          <View style={[styles.lockedBadge, { backgroundColor: theme.well, borderColor: theme.border }]}>
            <Icon name="lock.fill" size={20} color={theme.textTertiary} />
          </View>
        ) : (
          <View
            style={[
              styles.badgeRing,
              isCurrent && {
                borderColor: theme.xp,
                boxShadow: `0 0 14px 2px ${withAlpha(theme.xp, 0.55)}`,
              },
            ]}>
            <Image source={UnitBadge[unit.id]} style={styles.badge} contentFit="contain" />
            {state === 'done' ? (
              <View style={[styles.doneMark, { backgroundColor: theme.success, borderColor: theme.background }]}>
                <Icon name="checkmark" size={11} color={theme.textOnAccent} />
              </View>
            ) : null}
          </View>
        )}
      </View>

      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Unit ${unit.position}, ${unit.category.name}${
          isLocked ? ', locked' : state === 'done' ? ', complete' : ''
        }`}
        accessibilityHint={
          isLocked ? 'Finish the unit before this one to open it.' : expanded ? 'Hides its lessons' : 'Shows its lessons'
        }
        accessibilityState={{ expanded: isLocked ? undefined : expanded }}
        testID={`unit-card-${unit.id}`}
        style={({ pressed }) => [styles.card, cardColors, pressed && { opacity: 0.85 }]}>
        <View style={styles.cardText}>
          <ThemedText variant="overline" color={isLocked ? theme.textTertiary : accent}>
            Unit {unit.position}
          </ThemedText>
          <ThemedText variant="heading" themeColor={isLocked ? 'textTertiary' : 'text'}>
            {unit.category.name}
          </ThemedText>
          {isLocked ? null : (
            <View style={styles.crowns}>
              <Image source={GameIcon.crown} style={styles.crownArt} contentFit="contain" />
              <ThemedText variant="captionStrong" themeColor={stats.crowns > 0 ? 'text' : 'textTertiary'}>
                {stats.crowns} / {stats.maxCrowns}
              </ThemedText>
            </View>
          )}
        </View>
        {isLocked ? null : (
          <Icon
            name={expanded ? 'chevron.up' : 'chevron.down'}
            size={14}
            color={isCurrent ? theme.text : theme.textTertiary}
          />
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  nodeColumn: {
    width: NODE_COLUMN,
    alignItems: 'center',
  },
  badgeRing: {
    width: BADGE + 8,
    height: BADGE + 8,
    borderRadius: Radius.pill,
    borderWidth: 3,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    width: BADGE,
    height: BADGE,
  },
  doneMark: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 22,
    height: 22,
    borderRadius: Radius.pill,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedBadge: {
    width: BADGE,
    height: BADGE,
    borderRadius: Radius.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    borderRadius: Radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1.5,
  },
  cardText: {
    flex: 1,
    gap: 1,
  },
  crowns: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    marginTop: Spacing.one,
  },
  crownArt: {
    width: 16,
    height: 16,
  },
});
