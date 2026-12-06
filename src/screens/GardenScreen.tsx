import { Droplet, Flower2, Leaf, Sprout, Sun } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { ActionButton, Body, Card, Heading, IconTile, Label, ProgressBar, ScreenTitle, SectionTitle } from '../components';
import { typography, themedColor } from '../theme';
import { plants, type Plant } from '../data';
import { media } from '../media';
import { useTheme } from '../ThemeContext';

type Props = { watered: boolean; onWater: () => void; onExplore: () => void; onPlant: (plant: Plant) => void };

export function GardenScreen({ watered, onWater, onExplore, onPlant }: Props) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  return (
    <View style={styles.screen}>
      <ScreenTitle eyebrow="SEU PEDACINHO DE NATUREZA" title="Minha horta" subtitle="Cada cuidado faz uma nova história crescer." />

      <Card style={styles.gardenSummary}>
        <View style={styles.summaryTop}>
          <View>
            <Label style={styles.summaryLabel}>CANTINHO VERDE</Label>
            <Heading style={styles.summaryTitle}>4 plantinhas felizes</Heading>
          </View>
          <View style={styles.sunIcon}><Sun size={22} color={colors.leaf} /></View>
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
            <IconTile color={themedColor('#E1F4F4', dark)} size={48}><Droplet size={22} color={colors.leaf} /></IconTile>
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
            <IconTile color={themedColor('#FFF2CD', dark)} size={48}><Flower2 size={22} color={colors.leaf} /></IconTile>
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
        <PlantRow onPlant={onPlant} icon={Leaf} name="Manjericão" status={watered ? 'Regado hoje' : 'Pede água hoje'} tint={themedColor('#EAF6D9', dark)} />
        <PlantRow onPlant={onPlant} icon={Leaf} name="Hortelã" status="Solo úmido · tudo bem" tint={themedColor('#DDF3E4', dark)} />
        <PlantRow onPlant={onPlant} icon={Sprout} name="Alecrim" status="Próxima rega amanhã" tint={themedColor('#F2E6CE', dark)} />
        <PlantRow onPlant={onPlant} icon={Flower2} name="Calêndula" status="Florescendo feliz" tint={themedColor('#FFF0CC', dark)} />
      </View>

      <Card style={styles.careTip}>
        <Sprout size={22} color={colors.leaf} />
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

function PlantRow({ icon: Icon, name, status, tint, onPlant }: { onPlant: (plant: Plant) => void; icon: typeof Leaf; name: string; status: string; tint: string }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  const plant = plants.find((item) => item.name === name);
  if (!plant) return null;
  const source = media.plants[plant.id];
  return (
    <Card style={styles.plantRow} onPress={() => onPlant(plant)} accessibilityLabel={`Abrir ${name}`}>
      {source ? <Image source={source} style={{ width: 45, height: 45, borderRadius: 15 }} /> : <IconTile color={tint} size={45}><Icon size={22} color={colors.leaf} /></IconTile>}
      <View style={styles.plantCopy}>
        <Heading style={styles.plantName}>{name}</Heading>
        <Body style={styles.plantStatus}>{status}</Body>
      </View>
      <Text style={styles.plantArrow}>›</Text>
    </Card>
  );
}

const makeStyles = (colors: typeof import('../theme').lightColors, dark: boolean) => StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 30 },
  gardenSummary: { padding: 18, backgroundColor: colors.creamGreen, borderColor: themedColor('#DDEBCB', dark), marginBottom: 23 },
  summaryTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  summaryLabel: { color: colors.leaf, fontSize: 9, marginBottom: 4 },
  summaryTitle: { fontSize: 21 },
  sunIcon: { width: 43, height: 43, borderRadius: 15, backgroundColor: themedColor('#FDF1CC', dark), alignItems: 'center', justifyContent: 'center' },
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
  checkAction: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 12, paddingVertical: 8, paddingHorizontal: 10, backgroundColor: themedColor('#EAF6F5', dark), borderRadius: 12 },
  checkActionDone: { backgroundColor: colors.creamGreen },
  checkMark: { color: themedColor('#4C9CA3', dark), fontSize: 16, fontWeight: '700' },
  checkMarkDone: { color: colors.leaf },
  checkText: { color: themedColor('#41858C', dark), fontFamily: typography.bodyExtraBold, fontSize: 11 },
  checkTextDone: { color: colors.leafDark },
  laterTag: { marginTop: 11, alignSelf: 'flex-start', borderRadius: 9, backgroundColor: themedColor('#FFF6DE', dark), paddingHorizontal: 8, paddingVertical: 5 },
  laterText: { color: themedColor('#997A35', dark), fontFamily: typography.bodyBold, fontSize: 10 },
  plantList: { gap: 8, marginBottom: 19 },
  plantRow: { flexDirection: 'row', alignItems: 'center', padding: 11, gap: 10, borderRadius: 19 },
  plantEmoji: { fontSize: 22 },
  plantCopy: { flex: 1 },
  plantName: { fontSize: 15, marginBottom: 1 },
  plantStatus: { fontSize: 11 },
  plantArrow: { fontSize: 25, color: colors.muted, marginRight: 4 },
  careTip: { flexDirection: 'row', gap: 11, backgroundColor: themedColor('#FFF7E2', dark), borderColor: themedColor('#F4E9CA', dark), padding: 15, marginBottom: 13 },
  tipEmoji: { fontSize: 25, marginTop: 2 },
  tipCopy: { flex: 1 },
  tipLabel: { color: themedColor('#A47B22', dark), fontSize: 9, marginBottom: 2 },
  tipTitle: { fontSize: 16, marginBottom: 2 },
});
