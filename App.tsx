import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Flower2 } from 'lucide-react-native';
import { AccessibilityInfo, SafeAreaView, ScrollView, StyleSheet, View, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display/400Regular';
import { NunitoSans_400Regular } from '@expo-google-fonts/nunito-sans/400Regular';
import { NunitoSans_700Bold } from '@expo-google-fonts/nunito-sans/700Bold';
import { NunitoSans_800ExtraBold } from '@expo-google-fonts/nunito-sans/800ExtraBold';
import { ActionButton, Body, TabBar, TopBar } from './src/components';
import { GardenScreen } from './src/screens/GardenScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { darkColors, lightColors } from './src/theme';
import { DetailModal, type Detail } from './src/screens/DetailModal';
import { dataSource, type AppData, type Plant } from './src/data';
import { PlantGardenActions } from './src/screens/PlantGardenActions';
import { gardenDay, useGarden, type GardenEntry } from './src/garden';
import { cancelCareReminder, scheduleCareReminder } from './src/gardenReminders';
import { ThemeContext } from './src/ThemeContext';

const introProgressKey = 'hortivale.intro-progress.v1';

const fontMap = {
  DMSerifDisplay_400Regular,
  NunitoSans_400Regular,
  NunitoSans_700Bold,
  NunitoSans_800ExtraBold,
};

export default function App() {
  const systemScheme = useColorScheme();
  const [themeOverride, setThemeOverride] = useState<boolean | null>(null);
  const dark = themeOverride ?? systemScheme === 'dark';
  const colors = dark ? darkColors : lightColors;
  const styles = makeStyles(colors);
  const [activeTab, setActiveTab] = useState('home');
  const [detail, setDetail] = useState<Detail | null>(null);
  const [introProgress, setIntroProgress] = useState<number | null>(null);
  const [introSaving, setIntroSaving] = useState(false);
  const [introError, setIntroError] = useState<string | null>(null);
  const { garden, busy, error: gardenError, update: updateGarden } = useGarden();
  const [fontsLoaded] = useFonts(fontMap);

  const [data, setData] = useState<AppData | null>(null);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(introProgressKey).then((raw) => {
      const value = raw === null ? NaN : Number(raw);
      if (active && Number.isInteger(value) && value >= 0) setIntroProgress(value);
    }).catch(() => {
      if (active) setIntroError('Não foi possível carregar o progresso da trilha.');
    });
    dataSource.load().then(
      (result) => { if (active) setData(result); },
      (error: unknown) => {
        if (active) setDataError(error instanceof Error ? error.message : 'Não foi possível carregar os dados.');
      },
    );
    return () => { active = false; };
  }, []);

  if (!fontsLoaded || (!data && !dataError)) {
    return (
      <SafeAreaView style={styles.loading}>
        <Flower2 size={44} color={colors.leaf} />
      </SafeAreaView>
    );
  }

  if (!data) {
    return (
      <ThemeContext.Provider value={{ colors, dark, toggleTheme: () => setThemeOverride(!dark) }}>
        <SafeAreaView style={styles.loading}>
          <View accessibilityRole="alert"><Body>{dataError}</Body></View>
        </SafeAreaView>
      </ThemeContext.Provider>
    );
  }

  const plantCount = data.plants.filter((item) => garden?.[item.id]).length;
  const trail = {
    ...data.gardenTrail,
    completed: Math.min(introProgress ?? data.gardenTrail.completed, data.gardenTrail.lessons.length),
  };
  const currentLesson = trail.lessons[trail.completed] ?? trail.lessons.at(-1);
  const openTrail = () => setDetail({ kind: 'trail', item: trail });

  const plant = detail?.kind === 'plant' ? detail.item : undefined;
  const plantTrail = plant ? data.plantTrails[plant.id] : undefined;
  const lessonTrail = detail?.kind === 'lesson' ? detail.fromTrail : undefined;
  const trailPlant = lessonTrail?.plant;
  const trailEntry = trailPlant ? garden?.[trailPlant.id] : undefined;
  const completedLessons = trailPlant ? trailEntry?.completed : trail.completed;
  const nextLesson = lessonTrail && completedLessons !== undefined ? lessonTrail.item.lessons[completedLessons] : undefined;

  function savePlant(plant: Plant, entry?: GardenEntry) {
    return updateGarden(async (current) => {
      if (current[plant.id]?.reminderEnabled && !entry?.reminderEnabled) await cancelCareReminder(plant.id);
      const next = { ...current };
      if (entry) next[plant.id] = entry;
      else delete next[plant.id];
      return next;
    });
  }

  function toggleReminder(plant: Plant) {
    return updateGarden(async (current) => {
      const entry = current[plant.id];
      const reminder = data?.plantTrails[plant.id]?.reminder;
      if (!entry || entry.status !== 'growing' || !reminder) return current;
      if (entry.reminderEnabled) await cancelCareReminder(plant.id);
      else await scheduleCareReminder(plant, reminder);
      return { ...current, [plant.id]: { ...entry, reminderEnabled: !entry.reminderEnabled } };
    });
  }

  function completeCare(plantId: string) {
    return updateGarden(async (current) => {
      const entry = current[plantId];
      if (entry?.status !== 'growing') return current;
      return { ...current, [plantId]: { ...entry, checkedOn: gardenDay() } };
    });
  }

  async function completeLesson() {
    if (!lessonTrail || completedLessons === undefined || introSaving) return;
    const completed = completedLessons + 1;
    if (trailPlant) {
      if (!trailEntry || !(await savePlant(trailPlant, { ...trailEntry, completed }))) return;
    } else {
      setIntroSaving(true);
      setIntroError(null);
      try {
        await AsyncStorage.setItem(introProgressKey, String(completed));
        setIntroProgress(completed);
      } catch {
        setIntroError('Não foi possível salvar o progresso. Tente novamente.');
        return;
      } finally {
        setIntroSaving(false);
      }
    }
    const animated = !(await AccessibilityInfo.isReduceMotionEnabled().catch(() => true));
    setDetail((current) => current === detail ? { ...lessonTrail, item: { ...lessonTrail.item, completed }, justCompleted: animated } : current);
  }

  function closeDetail() {
    if (detail?.kind === 'lesson' && detail.fromTrail) setDetail(detail.fromTrail);
    else if (detail?.kind === 'trail' && detail.plant) setDetail({ kind: 'plant', item: detail.plant });
    else setDetail(null);
  }

  return (
    <ThemeContext.Provider value={{ colors, dark, toggleTheme: () => setThemeOverride(!dark) }}>
    <SafeAreaView style={styles.app}>
      <StatusBar style={dark ? "light" : "dark"} />
      <TopBar streak />
      <ScrollView
        key={activeTab}
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {activeTab === 'home' ? (
          <HomeScreen
            plantCount={plantCount}
            gardenTrail={trail}
            currentLesson={currentLesson}
            onTrail={openTrail}
            onLesson={() => currentLesson ? setDetail({ kind: 'lesson', item: currentLesson, fromTrail: { kind: 'trail', item: trail } }) : openTrail()}
            onGarden={() => setActiveTab('garden')}
          />
        ) : null}
        {activeTab === 'explore' ? <ExploreScreen data={data} onLesson={(item) => setDetail({ kind: 'lesson', item })} onPlant={(item) => setDetail({ kind: 'plant', item })} onRecipe={(item) => setDetail({ kind: 'recipe', item })} /> : null}
        {activeTab === 'garden' ? (
          <GardenScreen
            data={data}
            garden={garden}
            busy={busy}
            error={gardenError}
            onCare={completeCare}
            onPlant={(item) => setDetail({ kind: 'plant', item })}
            onExplore={() => setActiveTab('explore')}
          />
        ) : null}
        {activeTab === 'profile' ? <ProfileScreen plantCount={plantCount} /> : null}
      </ScrollView>
      <DetailModal
        detail={detail}
        specialCare={plantTrail?.specialCare}
        onClose={closeDetail}
        onTrailLesson={(item) => {
          if (detail?.kind === 'trail') setDetail({ kind: 'lesson', item, fromTrail: { ...detail, justCompleted: false } });
        }}
        plantActions={plant && garden ? (
          <PlantGardenActions
            key={plant.id}
            entry={garden[plant.id]}
            trail={plantTrail}
            busy={busy}
            error={gardenError}
            onSave={(entry) => { void savePlant(plant, entry); }}
            onRemove={() => { void savePlant(plant); }}
            onReminder={() => { void toggleReminder(plant); }}
            onTrail={() => {
              if (plantTrail) setDetail({ kind: 'trail', plant, item: { ...plantTrail, completed: garden[plant.id]?.completed ?? 0 } });
            }}
          />
        ) : plant ? <Body>{gardenError ?? 'Carregando sua horta…'}</Body> : null}
        lessonAction={detail?.kind === 'lesson' && detail.item === nextLesson ? (
          busy || introSaving ? <Body>Salvando progresso…</Body> : (
            <>
              {(trailPlant ? gardenError : introError) ? <Body>{trailPlant ? gardenError : introError}</Body> : null}
              <ActionButton label={completedLessons === (lessonTrail?.item.lessons.length ?? 0) - 1 ? "Concluir trilha" : "Concluir aula"} onPress={() => { void completeLesson(); }} />
            </>
          )
        ) : null}
      />
      <View>
        <TabBar active={activeTab} onChange={setActiveTab} />
      </View>
    </SafeAreaView>
    </ThemeContext.Provider>
  );
}

const makeStyles = (colors: typeof lightColors) => StyleSheet.create({
  app: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { flexGrow: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  loadingMark: { color: colors.leaf, fontSize: 44 },
});
