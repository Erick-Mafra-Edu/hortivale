import { LockKeyhole, BookOpen, Droplet, Earth, Flame, Flower2, Leaf, Sprout } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { Body, Card, Heading, IconTile, Label, Mascot, ProgressBar, ScreenTitle, SectionTitle } from '../components';
import { typography, themedColor } from '../theme';
import { useTheme } from '../ThemeContext';

export function ProfileScreen({ plantCount }: { plantCount: number }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <View style={styles.screen}>
      <ScreenTitle eyebrow="SUA JORNADA VERDE" title="Meu cantinho" subtitle="Olha só tudo o que você já fez florescer." />

      <Card style={styles.profileCard}>
        <View style={styles.profileTop}>
          <View style={styles.avatar}><Mascot size={74} /></View>
          <View style={styles.profileIdentity}>
            <Heading style={styles.profileName}>Jardineiro(a)</Heading>
            <Body>Aprendiz da natureza desde hoje</Body>
            <View style={styles.levelBadge}><Text style={styles.levelText}>Nível 2 · Brotinho</Text></View>
          </View>
        </View>
        <View style={styles.xpRow}>
          <Text style={styles.xpText}>240 XP</Text>
          <Text style={styles.xpNext}>60 XP para o nível 3</Text>
        </View>
        <ProgressBar progress={0.8} color={colors.leaf} />
      </Card>

      <View style={styles.achievementStats}>
        <Card style={styles.achievementStat}>
          <BookOpen size={22} color={colors.leaf} />
          <Heading style={styles.statValue}>8</Heading>
          <Body style={styles.statLabel}>aulas feitas</Body>
        </Card>
        <Card style={styles.achievementStat}>
          <Flame size={22} color={colors.leaf} />
          <Heading style={styles.statValue}>3</Heading>
          <Body style={styles.statLabel}>dias seguidos</Body>
        </Card>
        <Card style={styles.achievementStat}>
          <Leaf size={22} color={colors.leaf} />
          <Heading style={styles.statValue}>{plantCount}</Heading>
          <Body style={styles.statLabel}>plantas cuidadas</Body>
        </Card>
      </View>

      <SectionTitle title="Conquistas" />
      <View style={styles.badges}>
        <Badge icon={Sprout} title="Primeiro broto" description="Sua primeira aula" tint={themedColor('#EAF6D9', dark)} />
        <Badge icon={Droplet} title="Mão cuidadosa" description="Regou 5 vezes" tint={themedColor('#E1F4F4', dark)} />
        <Badge icon={Flame} title="Raiz firme" description="3 dias de sequência" tint={themedColor('#FBE8D9', dark)} />
        <Badge icon={Flower2} title="Amigo dos polinizadores" description="Desafio da semana" tint={themedColor('#FFF0CC', dark)} locked />
      </View>

      <SectionTitle title="Desafios em andamento" />
      <Card style={styles.challengeCard}>
        <View style={styles.challengeHeader}>
          <IconTile color={themedColor('#FFF0CC', dark)} size={45}><Flower2 size={22} color={colors.leaf} /></IconTile>
          <View style={styles.challengeCopy}>
            <Label style={styles.challengeLabel}>DESAFIO SEMANAL</Label>
            <Heading style={styles.challengeTitle}>Pequenas ações, grande impacto</Heading>
          </View>
        </View>
        <Body style={styles.challengeDescription}>Faça 3 cuidados com a sua horta nesta semana.</Body>
        <View style={styles.challengeProgressRow}>
          <ProgressBar progress={0.33} color={colors.yellow} />
          <Text style={styles.challengeProgressText}>1/3</Text>
        </View>
        <Text style={styles.reward}>Recompensa: 50 XP + selo especial</Text>
      </Card>

      <View style={styles.ecoMessage}>
        <Earth size={22} color={colors.leaf} />
        <View style={styles.ecoCopy}>
          <Label style={styles.ecoLabel}>VOCÊ FAZ A DIFERENÇA</Label>
          <Body style={styles.ecoText}>Cultivar em casa aproxima você da natureza e ajuda a espalhar cuidado pelo mundo.</Body>
        </View>
      </View>
    </View>
  );
}

function Badge({ icon: Icon, title, description, tint, locked = false }: { icon: typeof Leaf; title: string; description: string; tint: string; locked?: boolean }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <Card style={[styles.badge, locked && styles.badgeLocked]}>
      <IconTile color={tint} size={48}>{locked ? <LockKeyhole size={23} color={colors.muted} /> : <Icon size={23} color={colors.leaf} />}</IconTile>
      <Heading style={styles.badgeTitle}>{title}</Heading>
      <Body style={styles.badgeDescription}>{locked ? 'Continue cultivando' : description}</Body>
    </Card>
  );
}

const makeStyles = (colors: typeof import('../theme').lightColors, dark: boolean) => StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 28 },
  profileCard: { padding: 17, backgroundColor: themedColor('#F4F7EB', dark), borderColor: themedColor('#E4EAD8', dark), marginBottom: 13 },
  profileTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 15 },
  avatar: { width: 78, height: 78, backgroundColor: themedColor('#EAF6D9', dark), borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  profileIdentity: { flex: 1 },
  profileName: { fontSize: 22 },
  levelBadge: { alignSelf: 'flex-start', marginTop: 6, backgroundColor: themedColor('#E2EFCF', dark), paddingHorizontal: 8, paddingVertical: 4, borderRadius: 9 },
  levelText: { color: colors.leafDark, fontFamily: typography.bodyExtraBold, fontSize: 9 },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 7 },
  xpText: { color: colors.leafDark, fontFamily: typography.bodyExtraBold, fontSize: 11 },
  xpNext: { color: colors.muted, fontFamily: typography.body, fontSize: 10 },
  achievementStats: { flexDirection: 'row', gap: 9, marginBottom: 22 },
  achievementStat: { flex: 1, alignItems: 'center', padding: 10, borderRadius: 18 },
  statEmoji: { fontSize: 16 },
  statValue: { fontSize: 18, marginTop: 2 },
  statLabel: { fontSize: 9, textAlign: 'center' },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 9, marginBottom: 22 },
  badge: { width: '48%', alignItems: 'center', padding: 12, borderRadius: 19 },
  badgeLocked: { backgroundColor: themedColor('#F7F5F0', dark), opacity: 0.8 },
  badgeEmoji: { fontSize: 23 },
  badgeTitle: { fontSize: 13, textAlign: 'center', marginTop: 7, minHeight: 34 },
  badgeDescription: { fontSize: 10, textAlign: 'center' },
  challengeCard: { padding: 15, marginBottom: 17 },
  challengeHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  challengeEmoji: { fontSize: 21 },
  challengeCopy: { flex: 1 },
  challengeLabel: { fontSize: 8, color: themedColor('#A47B22', dark), marginBottom: 2 },
  challengeTitle: { fontSize: 15, lineHeight: 19 },
  challengeDescription: { color: colors.text, fontSize: 12, marginTop: 9, marginBottom: 8 },
  challengeProgressRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  challengeProgressText: { color: themedColor('#9B792F', dark), fontFamily: typography.bodyExtraBold, fontSize: 10 },
  reward: { color: colors.leafDark, fontFamily: typography.bodyBold, fontSize: 10, marginTop: 8 },
  ecoMessage: { flexDirection: 'row', gap: 11, padding: 15, borderRadius: 20, backgroundColor: themedColor('#EAF6F5', dark) },
  ecoEmoji: { fontSize: 23 },
  ecoCopy: { flex: 1 },
  ecoLabel: { color: themedColor('#4C9CA3', dark), fontSize: 9, marginBottom: 2 },
  ecoText: { color: colors.text, fontSize: 12, lineHeight: 17 },
});
