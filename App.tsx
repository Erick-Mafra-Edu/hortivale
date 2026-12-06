import { useState } from 'react';
import { Flower2 } from 'lucide-react-native';
import { SafeAreaView, ScrollView, StyleSheet, View, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { DMSerifDisplay_400Regular } from '@expo-google-fonts/dm-serif-display/400Regular';
import { NunitoSans_400Regular } from '@expo-google-fonts/nunito-sans/400Regular';
import { NunitoSans_700Bold } from '@expo-google-fonts/nunito-sans/700Bold';
import { NunitoSans_800ExtraBold } from '@expo-google-fonts/nunito-sans/800ExtraBold';
import { TabBar, TopBar } from './src/components';
import { GardenScreen } from './src/screens/GardenScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { darkColors, lightColors } from './src/theme';
import { DetailModal, type Detail } from './src/screens/DetailModal';
import { basilLesson } from './src/data';
import { ThemeContext } from './src/ThemeContext';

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
  const [watered, setWatered] = useState(false);
  const [fontsLoaded] = useFonts(fontMap);

  if (!fontsLoaded) {
    return (
      <SafeAreaView style={styles.loading}>
        <Flower2 size={44} color={colors.leaf} />
      </SafeAreaView>
    );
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
          <HomeScreen onLesson={() => setDetail({ kind: 'lesson', item: basilLesson })} onGarden={() => setActiveTab('garden')} />
        ) : null}
        {activeTab === 'explore' ? <ExploreScreen onLesson={(item) => setDetail({ kind: 'lesson', item })} onPlant={(item) => setDetail({ kind: 'plant', item })} onRecipe={(item) => setDetail({ kind: 'recipe', item })} /> : null}
        {activeTab === 'garden' ? (
          <GardenScreen
            onPlant={(item) => setDetail({ kind: 'plant', item })}
            watered={watered}
            onWater={() => setWatered((value) => !value)}
            onExplore={() => setActiveTab('explore')}
          />
        ) : null}
        {activeTab === 'profile' ? <ProfileScreen /> : null}
      </ScrollView>
      <DetailModal detail={detail} onClose={() => setDetail(null)} />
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
