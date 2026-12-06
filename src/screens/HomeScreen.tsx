import { Droplet, Earth, Flame, Flower2, Leaf, Medal, Sparkles, Sprout } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { ActionButton, Body, Card, Heading, IconTile, Label, Mascot, ProgressBar, SectionTitle } from '../components';
import { typography, themedColor } from '../theme';
import type { Lesson, Trail } from '../data';
import { useTheme } from '../ThemeContext';

type Props = { plantCount: number; gardenTrail: Trail; currentLesson?: Lesson; onLesson: () => void; onTrail: () => void; onGarden: () => void };

export function HomeScreen({ plantCount, gardenTrail, currentLesson, onLesson, onTrail, onGarden }: Props) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  const { width } = useWindowDimensions();
  const mascotSize = Math.min(184, Math.max(78, (Math.min(width, 560) - 76) * 0.38));
  const today = new Date()
    .toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })
    .toLocaleUpperCase('pt-BR');

  return (
    <View style={styles.screen}>
      <View style={styles.welcome}>
        <View style={styles.welcomeText}>
          <Label style={styles.welcomeEyebrow}>{today}</Label>
          <Heading style={styles.greeting}>Oi, jardineiro!</Heading>
          <Body>Um pouquinho de cuidado muda tudo.</Body>
        </View>
        <View style={styles.avatar}>
          <Flower2 size={22} color={colors.leaf} />
        </View>
      </View>

      <Card style={styles.hero}>
        <Svg pointerEvents="none" width="100%" height="100%" viewBox="0 0 748 410" preserveAspectRatio="none" style={StyleSheet.absoluteFill}>
          <Path d="M440 410 Q550 307 748 343 V410Z" fill={dark ? '#304B32' : '#D5EAC0'} />
          <Path d="M565 410 Q656 345 748 375 V410Z" fill={dark ? '#3A5637' : '#C6E1AB'} />
          <Path d="M701 80 V104 M689 92 H713 M454 104 l-9 -12 M449 121 l-15 -3" fill="none" stroke={dark ? colors.leaf : '#8CB64E'} strokeWidth={5} strokeLinecap="round" />
        </Svg>
        <View style={styles.heroCopy}>
          <View style={styles.levelPill}><Text style={styles.levelPillText}>NÍVEL 2 · BROTINHO</Text></View>
          <Heading style={styles.heroTitle}>Sua jornada verde começou!</Heading>
          <Text style={styles.heroBody}>Aprenda no seu ritmo e plante um futuro mais bonito.</Text>
          <ActionButton label="Continuar trilha  →" onPress={onLesson} />
        </View>
        <View style={styles.heroMascot}><Mascot size={mascotSize} /></View>
      </Card>

      <View style={styles.stats}>
        <Card style={styles.statCard}>
          <Sparkles size={22} color={colors.leaf} />
          <Text style={styles.statValue}>240</Text>
          <Text style={styles.statLabel}>pontos XP</Text>
        </Card>
        <Card style={styles.statCard}>
          <Flame size={22} color={colors.leaf} />
          <Text style={styles.statValue}>3 dias</Text>
          <Text style={styles.statLabel}>de sequência</Text>
        </Card>
        <Card style={styles.statCard}>
          <Sprout size={22} color={colors.leaf} />
          <Text style={styles.statValue}>{plantCount}</Text>
          <Text style={styles.statLabel}>plantinhas</Text>
        </Card>
      </View>

      <SectionTitle title="Sua missão de hoje" action="Ver trilha" onAction={onTrail} />
      {currentLesson ? <Card style={styles.lesson}>
        <View style={styles.lessonTop}>
          <IconTile color={colors.creamGreen} size={54}><Leaf size={22} color={colors.leaf} /></IconTile>
          <View style={styles.lessonCopy}>
            <Label style={styles.lessonTag}>{currentLesson.category}</Label>
            <Heading style={styles.lessonTitle}>{currentLesson.name}</Heading>
            <Body>{currentLesson.note}</Body>
          </View>
          <Text style={styles.lessonArrow}>›</Text>
        </View>
        <View style={styles.lessonProgress}>
          <ProgressBar progress={gardenTrail.completed / gardenTrail.lessons.length} />
          <Text style={styles.lessonProgressText}>{gardenTrail.completed} de {gardenTrail.lessons.length} aulas</Text>
        </View>
        <Pressable onPress={onLesson} accessibilityRole="button" style={styles.lessonAction}>
          <Text style={styles.lessonActionText}>Continuar aprendendo  →</Text>
        </Pressable>
      </Card> : null}

      <SectionTitle title="Um carinho na sua horta" action="Minha horta" onAction={onGarden} />
      <Pressable onPress={onGarden} accessibilityRole="button">
        <Card style={styles.taskCard}>
          <View style={styles.taskIcon}><Droplet size={22} color={colors.leaf} /></View>
          <View style={styles.taskCopy}>
            <Heading style={styles.taskTitle}>Cuidados da sua horta</Heading>
            <Body>Veja suas plantas e o que cuidar hoje.</Body>
          </View>
          <Text style={styles.taskArrow}>›</Text>
        </Card>
      </Pressable>

      <View style={styles.challenge}>
        <View style={styles.challengeIcon}><Medal size={22} color={colors.leaf} /></View>
        <View style={styles.challengeCopy}>
          <Label style={styles.challengeLabel}>DESAFIO DA SEMANA</Label>
          <Text style={styles.challengeTitle}>Pequenas ações, grande impacto</Text>
          <Text style={styles.challengeText}>Complete 3 cuidados para ganhar 50 XP.</Text>
          <View style={styles.challengeProgress}>
            <ProgressBar progress={0.33} color={colors.yellow} />
            <Text style={styles.challengeCount}>1/3</Text>
          </View>
        </View>
      </View>

      <View style={styles.tip}>
        <Earth size={22} color={colors.leaf} />
        <View style={styles.tipCopy}>
          <Label style={styles.tipLabel}>SABER DA TERRA</Label>
          <Body style={styles.tipText}>A água de lavar verduras pode hidratar suas plantas — só evite água com sal ou detergente.</Body>
        </View>
      </View>
    </View>
  );
}

const makeStyles = (colors: typeof import('../theme').lightColors, dark: boolean) => StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 26 },
  welcome: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 17 },
  welcomeText: { flex: 1 },
  welcomeEyebrow: { fontSize: 10, marginBottom: 3 },
  greeting: { fontSize: 27 },
  avatar: { width: 43, height: 43, alignItems: 'center', justifyContent: 'center', borderRadius: 16, backgroundColor: themedColor('#FFF0CC', dark) },
  avatarText: { fontSize: 23 },
  hero: { flexDirection: 'row', backgroundColor: dark ? colors.creamGreen : '#E8F4D9', borderColor: dark ? colors.line : '#D6E8C5', padding: 18, marginBottom: 13, minHeight: 206, overflow: 'hidden' },
  heroCopy: { flex: 1, alignItems: 'flex-start', justifyContent: 'center', zIndex: 1 },
  levelPill: { backgroundColor: dark ? themedColor('#D4E9BD', dark) : '#D1E7BC', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 12, marginBottom: 8 },
  levelPillText: { color: colors.leafDark, fontFamily: typography.bodyExtraBold, fontSize: 9 },
  heroTitle: { fontSize: 24, marginBottom: 7 },
  heroBody: { color: colors.text, fontFamily: typography.body, fontSize: 13, maxWidth: 210, marginBottom: 12 },
  heroMascot: { justifyContent: 'center' },
  stats: { flexDirection: 'row', gap: 9, marginBottom: 22 },
  statCard: { flex: 1, alignItems: 'center', paddingHorizontal: 5, paddingVertical: 11, borderRadius: 19 },
  statIcon: { fontSize: 16, marginBottom: 3 },
  statValue: { fontFamily: typography.bodyExtraBold, color: colors.text, fontSize: 15 },
  statLabel: { fontFamily: typography.body, color: colors.muted, fontSize: 10 },
  lesson: { marginBottom: 21, padding: 15 },
  lessonTop: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  lessonEmoji: { fontSize: 26 },
  lessonCopy: { flex: 1 },
  lessonTag: { fontSize: 9, color: colors.leaf, marginBottom: 2 },
  lessonTitle: { fontSize: 17, marginBottom: 1 },
  lessonArrow: { color: colors.leaf, fontSize: 29, marginLeft: 2 },
  lessonProgress: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 15 },
  lessonProgressText: { color: colors.muted, fontFamily: typography.bodyBold, fontSize: 10 },
  lessonAction: { paddingTop: 13, marginTop: 11, borderTopWidth: 1, borderTopColor: colors.line },
  lessonActionText: { color: colors.leaf, fontFamily: typography.bodyExtraBold, fontSize: 12 },
  taskCard: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, marginBottom: 20 },
  taskIcon: { width: 46, height: 46, borderRadius: 16, backgroundColor: themedColor('#E1F4F4', dark), alignItems: 'center', justifyContent: 'center' },
  taskEmoji: { fontSize: 22 },
  taskCopy: { flex: 1 },
  taskTitle: { fontSize: 16, marginBottom: 1 },
  taskArrow: { fontSize: 26, color: colors.muted },
  challenge: { flexDirection: 'row', backgroundColor: themedColor('#FFF7E2', dark), borderRadius: 23, padding: 16, gap: 12, marginBottom: 14 },
  challengeIcon: { width: 43, height: 43, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: themedColor('#FCE9B3', dark) },
  challengeEmoji: { fontSize: 22 },
  challengeCopy: { flex: 1 },
  challengeLabel: { color: themedColor('#A47B22', dark), fontSize: 9 },
  challengeTitle: { color: colors.text, fontFamily: typography.bodyExtraBold, fontSize: 14, marginTop: 2 },
  challengeText: { color: colors.muted, fontFamily: typography.body, fontSize: 11, marginTop: 2 },
  challengeProgress: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 9 },
  challengeCount: { color: themedColor('#9B792F', dark), fontFamily: typography.bodyExtraBold, fontSize: 10 },
  tip: { flexDirection: 'row', backgroundColor: themedColor('#EAF6F5', dark), borderRadius: 20, padding: 15, gap: 12, marginBottom: 7 },
  tipIcon: { fontSize: 23, marginTop: 1 },
  tipCopy: { flex: 1 },
  tipLabel: { color: themedColor('#4C9CA3', dark), fontSize: 9, marginBottom: 3 },
  tipText: { color: colors.text, fontSize: 12, lineHeight: 17 },
});
