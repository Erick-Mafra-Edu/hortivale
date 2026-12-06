import { Flame, Flower2, House, Moon, Sprout, Sun, UserRound } from 'lucide-react-native';
import type { PropsWithChildren, ReactNode } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { typography, themedColor } from './theme';
import { useTheme } from './ThemeContext';
import { media } from './media';

type CardProps = PropsWithChildren<{ style?: StyleProp<ViewStyle>; onPress?: () => void; accessibilityLabel?: string }>;

export function Card({ children, style, onPress, accessibilityLabel }: CardProps) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  if (onPress) return <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress} style={({ pressed }) => [styles.card, style, pressed && styles.pressed]}>{children}</Pressable>;
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Label({ children, style }: PropsWithChildren<{ style?: object }>) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return <Text style={[styles.label, style]}>{children}</Text>;
}

export function Heading({ children, style }: PropsWithChildren<{ style?: object }>) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return <Text style={[styles.heading, style]}>{children}</Text>;
}

export function Body({ children, style }: PropsWithChildren<{ style?: object }>) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return <Text style={[styles.body, style]}>{children}</Text>;
}

export function SectionTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <View style={styles.sectionTitle}>
      <Heading style={styles.sectionHeading}>{title}</Heading>
      {action ? (
        <Pressable onPress={onAction} accessibilityRole="button">
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function ActionButton({ label, onPress, secondary = false }: { label: string; onPress: () => void; secondary?: boolean }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, secondary && styles.secondaryButton, pressed && styles.pressed]}
    >
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>{label}</Text>
    </Pressable>
  );
}

export function ProgressBar({ progress, color }: { progress: number; color?: string }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}
      style={styles.progressTrack}
    >
      <View style={[styles.progressFill, { width: `${Math.min(100, Math.max(0, progress * 100))}%`, backgroundColor: color ?? colors.leaf }]} />
    </View>
  );
}

export function Mascot({ size = 94 }: { size?: number }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  if (media.mascot) return <Image source={media.mascot} accessibilityLabel="Poti, a batatinha mascote do Hortivale" resizeMode="contain" style={{ width: size, height: size }} />;
  return (
    <View
      accessible
      accessibilityLabel="Poti, a batatinha mascote do Hortivale"
      style={[styles.mascotStage, { width: size, height: size }]}
    >
      <View style={styles.sproutStem} />
      <View style={[styles.sproutLeaf, styles.sproutLeft]} />
      <View style={[styles.sproutLeaf, styles.sproutRight]} />
      <View style={styles.potato}>
        <View style={styles.eyeRow}>
          <View style={styles.eye} />
          <View style={styles.eye} />
        </View>
        <View style={styles.cheekRow}>
          <View style={styles.cheek} />
          <Text style={styles.smile}>⌣</Text>
          <View style={styles.cheek} />
        </View>
      </View>
    </View>
  );
}

export function TopBar({ streak = false }: { streak?: boolean }) {
  const { colors, dark, toggleTheme } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <View style={styles.topBar}>
      <View style={styles.brand}>
        <Flower2 size={22} color={colors.leaf} />
        <Text style={styles.brandText}>hortivale</Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <Pressable onPress={toggleTheme} accessibilityRole="button" accessibilityLabel={dark ? "Ativar modo claro" : "Ativar modo escuro"} hitSlop={10}>{dark ? <Sun size={22} color={colors.leaf} /> : <Moon size={22} color={colors.leaf} />}</Pressable>
      {streak ? (
        <View style={styles.streak}>
          <Flame size={22} color={colors.leaf} />
          <Text style={styles.streakText}>3 dias</Text>
        </View>
      ) : null}
      </View>
    </View>
  );
}

export function ScreenTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <View style={styles.screenTitle}>
      {eyebrow ? <Label style={styles.eyebrow}>{eyebrow}</Label> : null}
      <Heading style={styles.screenHeading}>{title}</Heading>
      {subtitle ? <Body style={styles.subtitle}>{subtitle}</Body> : null}
    </View>
  );
}

export function Pill({ label, selected = false, onPress }: { label: string; selected?: boolean; onPress?: () => void }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected }} style={[styles.pill, selected && styles.pillSelected]}>
      <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{label}</Text>
    </Pressable>
  );
}

export function HorizontalList({ children }: PropsWithChildren) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
      {children}
    </ScrollView>
  );
}

export function IconTile({ children, color, size = 48 }: { children: ReactNode; color: string; size?: number }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return <View style={[styles.iconTile, { backgroundColor: color, width: size, height: size, borderRadius: size * 0.34 }]}>{children}</View>;
}

export function TabBar({ active, onChange }: { active: string; onChange: (tab: string) => void }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  const tabs = [
    { key: 'home', icon: House, label: 'Início' },
    { key: 'explore', icon: Flower2, label: 'Aprender' },
    { key: 'garden', icon: Sprout, label: 'Minha horta' },
    { key: 'profile', icon: UserRound, label: 'Perfil' },
  ];

  return (
    <View style={styles.tabBar}>
      {tabs.map((tab) => {
        const selected = active === tab.key;
        return (
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={styles.tab}
          >
            <tab.icon size={22} color={selected ? colors.leaf : colors.muted} />
            <Text style={[styles.tabLabel, selected && styles.tabLabelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const makeStyles = (colors: typeof import('./theme').lightColors, dark: boolean) => StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: themedColor('#F1ECE2', dark),
    shadowColor: themedColor('#796B55', dark),
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
  label: { color: colors.muted, fontFamily: typography.bodyBold, fontSize: 12, letterSpacing: 0.5 },
  heading: { color: colors.text, fontFamily: typography.display },
  body: { color: colors.muted, fontFamily: typography.body, fontSize: 14, lineHeight: 21 },
  sectionTitle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13 },
  sectionHeading: { fontSize: 21 },
  sectionAction: { color: colors.leaf, fontFamily: typography.bodyExtraBold, fontSize: 13 },
  button: { minHeight: 46, borderRadius: 15, backgroundColor: colors.leaf, paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center' },
  secondaryButton: { backgroundColor: colors.creamGreen },
  buttonText: { color: colors.white, fontFamily: typography.bodyExtraBold, fontSize: 14 },
  secondaryButtonText: { color: colors.leafDark },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  progressTrack: { height: 9, overflow: 'hidden', borderRadius: 8, backgroundColor: themedColor('#E9E5DC', dark) },
  progressFill: { height: '100%', borderRadius: 8 },
  mascotStage: { alignItems: 'center', justifyContent: 'flex-end' },
  potato: {
    width: '83%',
    height: '68%',
    borderRadius: 48,
    backgroundColor: colors.naturalBrown,
    borderColor: themedColor('#B67F4E', dark),
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-4deg' }],
  },
  sproutStem: { position: 'absolute', top: '9%', width: 5, height: '18%', borderRadius: 4, backgroundColor: colors.leaf },
  sproutLeaf: { position: 'absolute', top: '4%', width: '18%', height: '13%', borderRadius: 18, backgroundColor: colors.leaf },
  sproutLeft: { left: '35%', transform: [{ rotate: '-36deg' }] },
  sproutRight: { right: '34%', transform: [{ rotate: '36deg' }] },
  eyeRow: { width: '47%', flexDirection: 'row', justifyContent: 'space-between', marginTop: '3%' },
  eye: { width: 6, height: 8, borderRadius: 6, backgroundColor: colors.text },
  cheekRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 1 },
  cheek: { width: 10, height: 6, borderRadius: 10, backgroundColor: colors.pink },
  smile: { color: colors.text, fontFamily: typography.bodyExtraBold, fontSize: 13, marginTop: -7 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 21, paddingTop: 8, paddingBottom: 10 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  brandMark: { color: colors.leaf, fontSize: 24 },
  brandText: { color: colors.leafDark, fontFamily: typography.bodyExtraBold, fontSize: 19, letterSpacing: -0.5 },
  streak: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: themedColor('#FFF3D2', dark), borderRadius: 18, paddingHorizontal: 11, paddingVertical: 7 },
  streakEmoji: { fontSize: 14 },
  streakText: { color: colors.text, fontFamily: typography.bodyExtraBold, fontSize: 12 },
  screenTitle: { marginBottom: 18 },
  eyebrow: { color: colors.leaf, textTransform: 'uppercase', fontSize: 11, letterSpacing: 1.1, marginBottom: 4 },
  screenHeading: { fontSize: 30, lineHeight: 36 },
  subtitle: { marginTop: 5 },
  pill: { borderRadius: 18, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 15, paddingVertical: 9, marginRight: 8 },
  pillSelected: { backgroundColor: colors.leaf, borderColor: colors.leaf },
  pillText: { color: colors.text, fontFamily: typography.bodyBold, fontSize: 13 },
  pillTextSelected: { color: colors.white },
  horizontalList: { paddingRight: 4, paddingBottom: 2 },
  iconTile: { alignItems: 'center', justifyContent: 'center' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 9,
    paddingBottom: 8,
    paddingHorizontal: 8,
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 49, gap: 1 },
  tabIcon: { color: themedColor('#AA9F90', dark), fontSize: 21, lineHeight: 24 },
  tabIconActive: { color: colors.leaf },
  tabLabel: { color: themedColor('#9B9184', dark), fontFamily: typography.bodyBold, fontSize: 10 },
  tabLabelActive: { color: colors.leafDark },
});
