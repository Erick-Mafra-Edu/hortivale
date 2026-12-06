import { useState } from 'react';
import { Celebration } from '../Celebration';
import { ChevronRight, Droplet } from 'lucide-react-native';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { ActionButton, Body, Card, Heading, IconTile, Label, ScreenTitle, SectionTitle } from '../components';
import { contentIcons } from '../contentIcons';
import type { AppData, Plant } from '../data';
import { gardenDay, type Garden } from '../garden';
import { useTheme } from '../ThemeContext';

type Props = {
  data: AppData;
  garden: Garden | null;
  error: string | null;
  busy: boolean;
  onExplore: () => void;
  onPlant: (plant: Plant) => void;
  onCare: (plantId: string) => Promise<boolean>;
};

export function GardenScreen({ data, garden, error, busy, onExplore, onPlant, onCare }: Props) {
  const { colors } = useTheme();
  const styles = makeStyles(colors);
  const [celebrating, setCelebrating] = useState<string | null>(null);
  const selectedPlants = data.plants.filter((plant) => garden?.[plant.id]);
  const growing = selectedPlants.filter((plant) => garden?.[plant.id]?.status === 'growing');
  const today = gardenDay();

  async function completeCare(plantId: string) {
    if (await onCare(plantId) && !(await AccessibilityInfo.isReduceMotionEnabled())) {
      setCelebrating(plantId);
    }
  }

  return (
    <View style={styles.screen}>
      <ScreenTitle title="Minha horta" subtitle="Planeje o que quer cultivar e acompanhe os cuidados das suas plantas." />
      <Card style={styles.gardenSummary}>
        <Heading style={styles.summaryTitle}>{growing.length} em cultivo · {selectedPlants.length - growing.length} planejadas</Heading>
        <ActionButton label="Escolher plantas no catálogo" onPress={onExplore} />
      </Card>
      {error ? <Body>{error}</Body> : null}
      {!garden && !error ? <Body>Carregando sua horta…</Body> : null}

      <SectionTitle title="Minhas plantas" />
      <View style={styles.plantList}>
        {garden && selectedPlants.length === 0 ? <Body>Escolha uma espécie no catálogo para iniciar sua horta.</Body> : null}
        {selectedPlants.map((plant) => {
          const entry = garden?.[plant.id];
          const Icon = contentIcons[plant.icon];
          return (
            <Card key={plant.id} style={styles.plantRow} onPress={() => onPlant(plant)} accessibilityLabel={`Abrir ${plant.name}`}>
              <IconTile color={colors.creamGreen} size={45}><Icon size={22} color={colors.leaf} /></IconTile>
              <View style={styles.plantCopy}>
                <Heading style={styles.plantName}>{plant.name}</Heading>
                <Body>{entry?.status === 'growing' ? 'Em cultivo' : 'Quero cultivar'}</Body>
              </View>
              <ChevronRight size={20} color={colors.leaf} />
            </Card>
          );
        })}
      </View>

      <SectionTitle title="Cuidados de hoje" />
      {garden && growing.length === 0 ? <Body>Marque uma planta como em cultivo para ver os cuidados aqui.</Body> : null}
      {growing.map((plant) => {
        const reminder = data.plantTrails[plant.id]?.reminder;
        if (!reminder) return null;
        const done = garden?.[plant.id]?.checkedOn === today;
        return (
          <Card key={plant.id} style={styles.reminderCard}>
            <IconTile color={colors.creamGreen} size={40}><Droplet size={20} color={colors.leaf} /></IconTile>
            <Label>{done ? 'CUIDADO CONCLUÍDO HOJE' : 'VERIFICAR HOJE'}</Label>
            <Heading style={styles.plantName}>{plant.name}</Heading>
            <Body>{reminder.text}</Body>
            {!done && !busy ? <ActionButton label="Concluir cuidado" secondary onPress={() => { void completeCare(plant.id); }} /> : null}
            {celebrating === plant.id ? <Celebration onFinish={() => setCelebrating(null)} /> : null}
          </Card>
        );
      })}
    </View>
  );
}

const makeStyles = (colors: typeof import('../theme').lightColors) => StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 30 },
  gardenSummary: { padding: 18, backgroundColor: colors.creamGreen, borderColor: colors.line, marginBottom: 23, gap: 10 },
  summaryTitle: { fontSize: 21 },
  reminderCard: { padding: 13, gap: 8, marginBottom: 10 },
  plantList: { gap: 8, marginBottom: 19 },
  plantRow: { flexDirection: 'row', alignItems: 'center', padding: 11, gap: 10, borderRadius: 19 },
  plantCopy: { flex: 1 },
  plantName: { fontSize: 15, marginBottom: 1 },
  plantArrow: { fontSize: 25, color: colors.muted, marginRight: 4 },
});
