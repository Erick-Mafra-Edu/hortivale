import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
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
import { colors } from './src/theme';

const fontMap = {
  DMSerifDisplay_400Regular,
  NunitoSans_400Regular,
  NunitoSans_700Bold,
  NunitoSans_800ExtraBold,
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [watered, setWatered] = useState(false);
  const [fontsLoaded] = useFonts(fontMap);

  if (!fontsLoaded) {
    return (
      <SafeAreaView style={styles.loading}>
        <Text style={styles.loadingMark}>✿</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.app}>
      <StatusBar style="dark" />
      <TopBar streak />
      <ScrollView
        key={activeTab}
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {activeTab === 'home' ? (
          <HomeScreen onExplore={() => setActiveTab('explore')} onGarden={() => setActiveTab('garden')} />
        ) : null}
        {activeTab === 'explore' ? <ExploreScreen /> : null}
        {activeTab === 'garden' ? (
          <GardenScreen
            watered={watered}
            onWater={() => setWatered((value) => !value)}
            onExplore={() => setActiveTab('explore')}
          />
        ) : null}
        {activeTab === 'profile' ? <ProfileScreen /> : null}
      </ScrollView>
      <View>
        <TabBar active={activeTab} onChange={setActiveTab} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { flexGrow: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  loadingMark: { color: colors.leaf, fontSize: 44 },
});
