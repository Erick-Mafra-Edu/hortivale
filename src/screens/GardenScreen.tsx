import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ActionButton, Body, Card, Heading, IconTile, Label, ProgressBar, ScreenTitle, SectionTitle } from '../components';
import { colors, typography } from '../theme';

type Props = { watered: boolean; onWater: () => void; onExplore: () => void };

export function GardenScreen({ watered, onWater, onExplore }: Props) {
  return (
    <View style={styles.screen}>
      <ScreenTitle eyebrow="SEU PEDACINHO DE NATUREZA" title="Minha horta" subtitle="Cada cuidado faz uma nova história crescer." />

      <Card style={styles.gardenSummary}>
        <View style={styles.summaryTop}>
          <View>
            <Label style={styles.summaryLabel}>CANTINHO VERDE</Label>
            <Heading style={styles.summaryTitle}>4 plantinhas felizes</Heading>
          </View>
          <View style={styles.sunIcon}><Text style={styles.sunEmoji}>☀️</Text></View>
        </View>
        <Body style={styles.summaryBody}>Seu cuidado de hoje está fazendo a diferença.</Body>
        <View style={styles.summaryProgressRow}>
          <ProgressBar progress={watered ? 1 : 0.5} color={watered ? colors.leaf : colors.blue} />
          <Text style={styles.summaryProgress}>{watered ? '2/2' : '1/2'}</Text>
        </View>
        <Text style={styles.summaryProgressLabel}>cuidados de hoje</Text>
      </Card>

      <SectionTitle title="Cuidados de hoje" />
      <View style={styles.reminder}>
        <View style={[styles.reminderDot, { backgroundColor: watered ? colors.leaf : colors.blue }]} />
        <Card style={styles.reminderCard}>
          <View style={styles.reminderRow}>
            <IconTile color="#E1F4F4" size={48}><Text style={styles.reminderEmoji}>💧</Text></IconTile>
            <View style={styles.reminderCopy}>
              <Label style={styles.reminderTime}>{watered ? 'CUIDADO FEITO · AGORA' : 'AGORA · MANHÃ'}</Label>
              <Heading style={styles.reminderTitle}>Regar o manjericão</Heading>
              <Body>Um pouquinho de água na base.</Body>
            </View>
          </View>
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: watered }}
            onPress={onWater}
            style={[styles.checkAction, watered && styles.checkActionDone]}
          >
            <Text style={[styles.checkMark, watered && styles.checkMarkDone]}>{watered ? '✓' : '○'}</Text>
            <Text style={[styles.checkText, watered && styles.checkTextDone]}>{watered ? 'Regado com carinho!' : 'Marcar como regado'}</Text>
          </Pressable>
        </Card>
      </View>

      <View style={styles.reminder}>
        <View style={[styles.reminderDot, { backgroundColor: colors.yellow }]} />
        <Card style={styles.reminderCard}>
          <View style={styles.reminderRow}>
            <IconTile color="#FFF2CD" size={48}><Text style={styles.reminderEmoji}>🌼</Text></IconTile>
            <View style={styles.reminderCopy}>
              <Label style={styles.reminderTime}>HOJE · FIM DA TARDE</Label>
              <Heading style={styles.reminderTitle}>Olhar as folhas</Heading>
              <Body>Calêndula: veja se há flores novas.</Body>
            </View>
          </View>
          <View style={styles.laterTag}><Text style={styles.laterText}>◷  Lembrete às 17h</Text></View>
        </Card>
      </View>

      <SectionTitle title="Suas companheiras" />
      <View style={styles.plantList}>
        <PlantRow emoji="🌿" name="Manjericão" status={watered ? 'Regado hoje' : 'Pede água hoje'} tint="#EAF6D9" />
        <PlantRow emoji="🍃" name="Hortelã" status="Solo úmido · tudo bem" tint="#DDF3E4" />
        <PlantRow emoji="🌱" name="Alecrim" status="Próxima rega amanhã" tint="#F2E6CE" />
        <PlantRow emoji="🌼" name="Calêndula" status="Florescendo feliz" tint="#FFF0CC" />
      </View>

      <Card style={styles.careTip}>
        <Text style={styles.tipEmoji}>🪴</Text>
        <View style={styles.tipCopy}>
          <Label style={styles.tipLabel}>DICA DE CUIDADO</Label>
          <Heading style={styles.tipTitle}>Conheça a sua plantinha</Heading>
          <Body>Toque a terra com o dedo antes de regar. Se ainda estiver úmida, espere mais um pouquinho.</Body>
        </View>
      </Card>
      <ActionButton label="Aprender mais sobre cuidados" secondary onPress={onExplore} />
    </View>
  );
}

function PlantRow({ emoji, name, status, tint }: { emoji: string; name: string; status: string; tint: string }) {
  return (
    <Card style={styles.plantRow}>
      <IconTile color={tint} size={45}><Text style={styles.plantEmoji}>{emoji}</Text></IconTile>
      <View style={styles.plantCopy}>
        <Heading style={styles.plantName}>{name}</Heading>
        <Body style={styles.plantStatus}>{status}</Body>
      </View>
      <Text style={styles.plantArrow}>›</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 30 },
  gardenSummary: { padding: 18, backgroundColor: colors.creamGreen, borderColor: '#DDEBCB', marginBottom: 23 },
  summaryTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  summaryLabel: { color: colors.leaf, fontSize: 9, marginBottom: 4 },
  summaryTitle: { fontSize: 21 },
  sunIcon: { width: 43, height: 43, borderRadius: 15, backgroundColor: '#FDF1CC', alignItems: 'center', justifyContent: 'center' },
  sunEmoji: { fontSize: 22 },
  summaryBody: { color: colors.text, marginTop: 6 },
  summaryProgressRow: { flexDirection: 'row', gap: 9, alignItems: 'center', marginTop: 14 },
  summaryProgress: { color: colors.leafDark, fontFamily: typography.bodyExtraBold, fontSize: 11 },
  summaryProgressLabel: { color: colors.muted, fontFamily: typography.body, fontSize: 10, marginTop: 4 },
  reminder: { flexDirection: 'row', gap: 11, marginBottom: 11 },
  reminderDot: { width: 9, height: 9, borderRadius: 5, marginTop: 20 },
  reminderCard: { flex: 1, padding: 13 },
  reminderRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  reminderEmoji: { fontSize: 22 },
  reminderCopy: { flex: 1 },
  reminderTime: { fontSize: 8, color: colors.leaf, marginBottom: 3 },
  reminderTitle: { fontSize: 16, marginBottom: 1 },
  checkAction: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 12, paddingVertical: 8, paddingHorizontal: 10, backgroundColor: '#EAF6F5', borderRadius: 12 },
  checkActionDone: { backgroundColor: colors.creamGreen },
  checkMark: { color: '#4C9CA3', fontSize: 16, fontWeight: '700' },
  checkMarkDone: { color: colors.leaf },
  checkText: { color: '#41858C', fontFamily: typography.bodyExtraBold, fontSize: 11 },
  checkTextDone: { color: colors.leafDark },
  laterTag: { marginTop: 11, alignSelf: 'flex-start', borderRadius: 9, backgroundColor: '#FFF6DE', paddingHorizontal: 8, paddingVertical: 5 },
  laterText: { color: '#997A35', fontFamily: typography.bodyBold, fontSize: 10 },
  plantList: { gap: 8, marginBottom: 19 },
  plantRow: { flexDirection: 'row', alignItems: 'center', padding: 11, gap: 10, borderRadius: 19 },
  plantEmoji: { fontSize: 22 },
  plantCopy: { flex: 1 },
  plantName: { fontSize: 15, marginBottom: 1 },
  plantStatus: { fontSize: 11 },
  plantArrow: { fontSize: 25, color: colors.muted, marginRight: 4 },
  careTip: { flexDirection: 'row', gap: 11, backgroundColor: '#FFF7E2', borderColor: '#F4E9CA', padding: 15, marginBottom: 13 },
  tipEmoji: { fontSize: 25, marginTop: 2 },
  tipCopy: { flex: 1 },
  tipLabel: { color: '#A47B22', fontSize: 9, marginBottom: 2 },
  tipTitle: { fontSize: 16, marginBottom: 2 },
});
