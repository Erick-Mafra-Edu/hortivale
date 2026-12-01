import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Body, Card, Heading, HorizontalList, IconTile, Label, Pill, ScreenTitle, SectionTitle } from '../components';
import { filters, lessons, plants } from '../data';
import { colors, typography } from '../theme';

export function ExploreScreen() {
  const [category, setCategory] = useState('Todas');
  const [query, setQuery] = useState('');
  const filteredPlants = useMemo(
    () => plants.filter((plant) => (category === 'Todas' || plant.category === category) && plant.name.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR'))),
    [category, query],
  );

  return (
    <View style={styles.screen}>
      <ScreenTitle eyebrow="CURIOSIDADE QUE FLORESCE" title="Aprenda e cultive" subtitle="Conhecimento para deixar sua horta crescer." />
      <View style={styles.search}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          accessibilityLabel="Buscar plantas"
          placeholder="Buscar uma plantinha..."
          placeholderTextColor="#A39A8E"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
          returnKeyType="search"
        />
        <Text style={styles.searchFilter}>☷</Text>
      </View>

      <SectionTitle title="Catálogo de espécies" />
      <HorizontalList>
        {filters.map((filter) => <Pill key={filter} label={filter} selected={category === filter} onPress={() => setCategory(filter)} />)}
      </HorizontalList>

      <View style={styles.plantGrid}>
        {filteredPlants.map((plant) => (
          <Card key={plant.name} style={styles.plantCard}>
            <View style={[styles.plantArt, { backgroundColor: plant.color }]}>
              <Text style={styles.plantEmoji}>{plant.emoji}</Text>
              <View style={styles.categoryBadge}><Text style={styles.categoryText}>{plant.category}</Text></View>
            </View>
            <Heading style={styles.plantName}>{plant.name}</Heading>
            <View style={styles.careRow}>
              <Text style={styles.careIcon}>☀</Text>
              <Text style={styles.careText}>{plant.sunlight}</Text>
            </View>
            <View style={styles.careRow}>
              <Text style={styles.careIcon}>💧</Text>
              <Text style={styles.careText}>{plant.water}</Text>
            </View>
            <Body style={styles.plantNote}>{plant.note}</Body>
          </Card>
        ))}
        {filteredPlants.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>🔎</Text>
            <Heading style={styles.emptyTitle}>Não encontramos essa plantinha</Heading>
            <Body>Tente outro nome ou escolha uma categoria diferente.</Body>
          </Card>
        ) : null}
      </View>

      <SectionTitle title="Receitas de quintal" />
      <Card style={styles.recipe}>
        <IconTile color="#FBE8D9" size={54}><Text style={styles.recipeEmoji}>🍵</Text></IconTile>
        <View style={styles.recipeCopy}>
          <Label style={styles.recipeTag}>SABERES DA VOVÓ · 10 MIN</Label>
          <Heading style={styles.recipeTitle}>Chá de erva-cidreira</Heading>
          <Body>Uma pausa quentinha com folhas frescas da horta.</Body>
        </View>
        <Text style={styles.recipeArrow}>›</Text>
      </Card>
      <Card style={[styles.recipe, styles.secondRecipe]}>
        <IconTile color="#EAF6D9" size={54}><Text style={styles.recipeEmoji}>🥣</Text></IconTile>
        <View style={styles.recipeCopy}>
          <Label style={styles.recipeTag}>COZINHA SEM DESPERDÍCIO</Label>
          <Heading style={styles.recipeTitle}>Pesto de talos verdes</Heading>
          <Body>Manjericão, talos e um fio de azeite.</Body>
        </View>
        <Text style={styles.recipeArrow}>›</Text>
      </Card>

      <View style={styles.localStory}>
        <View style={styles.storyHeader}>
          <IconTile color="#D9ECE2" size={46}><Text style={styles.storyEmoji}>🐚</Text></IconTile>
          <Label style={styles.storyTag}>NOSSO LUGAR · BOMBINHAS, SC</Label>
        </View>
        <Heading style={styles.storyTitle}>Da terra e do mar</Heading>
        <Body style={styles.storyBody}>Em Bombinhas, o cultivo de quintal se encontra com a cultura agroalimentar caiçara. Valorizar os saberes de quem planta e pesca também é cuidar do território.</Body>
        <View style={styles.storyDivider} />
        <Text style={styles.storyFoot}>🌊  Respeite os ciclos da natureza e prefira alimentos da estação.</Text>
      </View>

      <SectionTitle title="Trilhas para florescer" />
      {lessons.map((lesson, index) => (
        <Card style={styles.lesson} key={lesson.title}>
          <View style={styles.lessonRow}>
            <View style={[styles.lessonNumber, { backgroundColor: index === 0 ? '#EAF6D9' : index === 1 ? '#FFF0CC' : '#E1F4F4' }]}>
              <Text style={styles.lessonEmoji}>{lesson.emoji}</Text>
            </View>
            <View style={styles.lessonCopy}>
              <Heading style={styles.lessonTitle}>{lesson.title}</Heading>
              <Body>Uma descoberta leve para hoje · {lesson.duration}</Body>
            </View>
            <Text style={styles.lessonArrow}>›</Text>
          </View>
        </Card>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 28 },
  search: { height: 49, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, borderRadius: 16, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, marginBottom: 23 },
  searchIcon: { color: colors.leaf, fontSize: 23, marginRight: 7 },
  searchInput: { flex: 1, fontFamily: typography.body, fontSize: 14, color: colors.text, paddingVertical: 0 },
  searchFilter: { color: colors.leaf, fontSize: 21 },
  plantGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 11, paddingTop: 12, paddingBottom: 23 },
  plantCard: { width: '48%', padding: 10, borderRadius: 20 },
  plantArt: { height: 97, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginBottom: 9 },
  plantEmoji: { fontSize: 42 },
  categoryBadge: { position: 'absolute', bottom: 6, left: 6, backgroundColor: '#FFFFFFE8', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  categoryText: { color: colors.leafDark, fontFamily: typography.bodyBold, fontSize: 8 },
  plantName: { fontSize: 17, marginBottom: 4 },
  careRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 1 },
  careIcon: { color: colors.leaf, fontSize: 11 },
  careText: { color: colors.muted, fontFamily: typography.body, fontSize: 10 },
  plantNote: { fontSize: 10, lineHeight: 14, marginTop: 7, minHeight: 27 },
  emptyCard: { width: '100%', alignItems: 'center', padding: 24 },
  emptyEmoji: { fontSize: 28, marginBottom: 6 },
  emptyTitle: { fontSize: 17, textAlign: 'center', marginBottom: 4 },
  recipe: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 13, marginBottom: 10 },
  recipeEmoji: { fontSize: 24 },
  recipeCopy: { flex: 1 },
  recipeTag: { color: colors.leaf, fontSize: 8, marginBottom: 3 },
  recipeTitle: { fontSize: 16, marginBottom: 1 },
  recipeArrow: { color: colors.leaf, fontSize: 26 },
  secondRecipe: { marginBottom: 23 },
  localStory: { backgroundColor: '#F1F4E8', borderRadius: 23, padding: 18, marginBottom: 24, borderWidth: 1, borderColor: '#E2E9D5' },
  storyHeader: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 12 },
  storyEmoji: { fontSize: 23 },
  storyTag: { color: colors.leafDark, fontSize: 9 },
  storyTitle: { fontSize: 22, marginBottom: 5 },
  storyBody: { color: colors.text, fontSize: 13, lineHeight: 19 },
  storyDivider: { height: 1, backgroundColor: '#DEE7D2', marginVertical: 12 },
  storyFoot: { color: colors.leafDark, fontFamily: typography.bodyBold, fontSize: 11, lineHeight: 16 },
  lesson: { padding: 13, marginBottom: 9 },
  lessonRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  lessonNumber: { width: 45, height: 45, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  lessonEmoji: { fontSize: 22 },
  lessonCopy: { flex: 1 },
  lessonTitle: { fontSize: 16, marginBottom: 2 },
  lessonArrow: { fontSize: 26, color: colors.muted },
});
