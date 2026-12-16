import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { SFSymbol } from 'sf-symbols-typescript';

import { Surface } from '@/components/card';
import { withAlpha } from '@/components/pill';
import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type StatTileProps = {
  label: string;
  value: string;
  /** An SF Symbol in a tinted well, or `art` instead. */
  icon?: SFSymbol;
  /** One of the illustrated game icons from `@/constants/art`, shown in place of `icon`. */
  art?: ImageSource | number;
  color?: string;
  /** Optional supporting line under the value. */
  detail?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

export function StatTile({ label, value, icon, art, color, detail, testID, style }: StatTileProps) {
  const theme = useTheme();
  const accent = color ?? theme.tint;

  return (
    <Surface style={[styles.tile, style]} testID={testID}>
      {art ? (
        <Image source={art} style={styles.art} contentFit="contain" />
      ) : icon ? (
        <View style={[styles.iconWell, { backgroundColor: withAlpha(accent, 0.14) }]}>
          <Icon name={icon} size={16} color={accent} />
        </View>
      ) : null}
      {/* The value carries its own testID: on iOS a container view exposes no
          text of its own, so automation has to read the Text node directly. */}
      <ThemedText
        variant="title"
        style={styles.value}
        testID={testID ? `${testID}-value` : undefined}>
        {value}
      </ThemedText>
      <ThemedText variant="caption" themeColor="textSecondary">
        {label}
      </ThemedText>
      {detail ? (
        <ThemedText variant="caption" themeColor="textTertiary">
          {detail}
        </ThemedText>
      ) : null}
    </Surface>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexGrow: 1,
    flexBasis: '30%',
    minWidth: 104,
    gap: Spacing.one,
  },
  iconWell: {
    width: 30,
    height: 30,
    borderRadius: Radius.sm,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  art: {
    width: 34,
    height: 34,
    marginBottom: Spacing.one,
  },
  value: {
    fontVariant: ['tabular-nums'],
  },
});
