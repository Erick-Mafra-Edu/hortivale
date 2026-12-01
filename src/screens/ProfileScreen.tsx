import { StyleSheet, Text, View } from 'react-native';
import { Body, Card, Heading, IconTile, Label, Mascot, ProgressBar, ScreenTitle, SectionTitle } from '../components';
import { colors, typography } from '../theme';

export function ProfileScreen() {
  return (
    <View style={styles.screen}>
      <ScreenTitle eyebrow="SUA JORNADA VERDE" title="Meu cantinho" subtitle="Olha só tudo o que você já fez florescer." />

      <Card style={styles.profileCard}>
        <View style={styles.profileTop}>
          <View style={styles.avatar}><Mascot size={74} /></View>
          <View style={styles.profileIdentity}>
            <Heading style={styles.profileName}>Jardineiro(a)</Heading>
            <Body>Aprendiz da natureza desde hoje</Body>
            <View style={styles.levelBadge}><Text style={styles.levelText}>🌱  Nível 2 · Brotinho</Text></View>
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
          <Text style={styles.statEmoji}>📚</Text>
          <Heading style={styles.statValue}>8</Heading>
          <Body style={styles.statLabel}>aulas feitas</Body>
        </Card>
        <Card style={styles.achievementStat}>
          <Text style={styles.statEmoji}>🔥</Text>
          <Heading style={styles.statValue}>3</Heading>
          <Body style={styles.statLabel}>dias seguidos</Body>
        </Card>
        <Card style={styles.achievementStat}>
          <Text style={styles.statEmoji}>🌿</Text>
          <Heading style={styles.statValue}>4</Heading>
          <Body style={styles.statLabel}>plantas cuidadas</Body>
        </Card>
      </View>

      <SectionTitle title="Conquistas" />
      <View style={styles.badges}>
        <Badge emoji="🌱" title="Primeiro broto" description="Sua primeira aula" tint="#EAF6D9" />
        <Badge emoji="💧" title="Mão cuidadosa" description="Regou 5 vezes" tint="#E1F4F4" />
        <Badge emoji="🔥" title="Raiz firme" description="3 dias de sequência" tint="#FBE8D9" />
        <Badge emoji="🦋" title="Amigo dos polinizadores" description="Desafio da semana" tint="#FFF0CC" locked />
      </View>

      <SectionTitle title="Desafios em andamento" />
      <Card style={styles.challengeCard}>
        <View style={styles.challengeHeader}>
          <IconTile color="#FFF0CC" size={45}><Text style={styles.challengeEmoji}>🌻</Text></IconTile>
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
        <Text style={styles.reward}>🎁  Recompensa: 50 XP + selo especial</Text>
      </Card>

      <View style={styles.ecoMessage}>
        <Text style={styles.ecoEmoji}>🌎</Text>
        <View style={styles.ecoCopy}>
          <Label style={styles.ecoLabel}>VOCÊ FAZ A DIFERENÇA</Label>
          <Body style={styles.ecoText}>Cultivar em casa aproxima você da natureza e ajuda a espalhar cuidado pelo mundo.</Body>
        </View>
      </View>
    </View>
  );
}

function Badge({ emoji, title, description, tint, locked = false }: { emoji: string; title: string; description: string; tint: string; locked?: boolean }) {
  return (
    <Card style={[styles.badge, locked && styles.badgeLocked]}>
      <IconTile color={tint} size={48}><Text style={styles.badgeEmoji}>{locked ? '🔒' : emoji}</Text></IconTile>
      <Heading style={styles.badgeTitle}>{title}</Heading>
      <Body style={styles.badgeDescription}>{locked ? 'Continue cultivando' : description}</Body>
    </Card>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 28 },
  profileCard: { padding: 17, backgroundColor: '#F4F7EB', borderColor: '#E4EAD8', marginBottom: 13 },
  profileTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 15 },
  avatar: { width: 78, height: 78, backgroundColor: '#EAF6D9', borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  profileIdentity: { flex: 1 },
  profileName: { fontSize: 22 },
  levelBadge: { alignSelf: 'flex-start', marginTop: 6, backgroundColor: '#E2EFCF', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 9 },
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
  badgeLocked: { backgroundColor: '#F7F5F0', opacity: 0.8 },
  badgeEmoji: { fontSize: 23 },
  badgeTitle: { fontSize: 13, textAlign: 'center', marginTop: 7, minHeight: 34 },
  badgeDescription: { fontSize: 10, textAlign: 'center' },
  challengeCard: { padding: 15, marginBottom: 17 },
  challengeHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  challengeEmoji: { fontSize: 21 },
  challengeCopy: { flex: 1 },
  challengeLabel: { fontSize: 8, color: '#A47B22', marginBottom: 2 },
  challengeTitle: { fontSize: 15, lineHeight: 19 },
  challengeDescription: { color: colors.text, fontSize: 12, marginTop: 9, marginBottom: 8 },
  challengeProgressRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  challengeProgressText: { color: '#9B792F', fontFamily: typography.bodyExtraBold, fontSize: 10 },
  reward: { color: colors.leafDark, fontFamily: typography.bodyBold, fontSize: 10, marginTop: 8 },
  ecoMessage: { flexDirection: 'row', gap: 11, padding: 15, borderRadius: 20, backgroundColor: '#EAF6F5' },
  ecoEmoji: { fontSize: 23 },
  ecoCopy: { flex: 1 },
  ecoLabel: { color: '#4C9CA3', fontSize: 9, marginBottom: 2 },
  ecoText: { color: colors.text, fontSize: 12, lineHeight: 17 },
});
