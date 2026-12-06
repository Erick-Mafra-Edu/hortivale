import { ChartNoAxesColumnIncreasing, Droplet, Search, Shell, SlidersHorizontal, Sun } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { Body, Card, Heading, HorizontalList, IconTile, Label, Pill, ScreenTitle, SectionTitle } from '../components';
import type { AppData, Lesson, Plant, Recipe } from '../data';
import { contentIcons } from '../contentIcons';
import { typography, themedColor } from '../theme';
import { media } from '../media';
import { useTheme } from '../ThemeContext';

export function ExploreScreen({ data: { plants, filters, lessons, recipes }, onPlant, onRecipe, onLesson }: { data: AppData; onPlant: (plant: Plant) => void; onRecipe: (recipe: Recipe) => void; onLesson: (lesson: Lesson) => void }) {
  const { colors, dark } = useTheme();
  const styles = makeStyles(colors, dark);
  const [category, setCategory] = useState('Todas');
  const [query, setQuery] = useState('');
  const filteredPlants = useMemo(
    () => plants.filter((plant) => (category === 'Todas' || plant.category === category) && plant.name.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR'))),
    [plants, category, query],
  );

  return (
    <View style={styles.screen}>
      <ScreenTitle eyebrow="CURIOSIDADE QUE FLORESCE" title="Aprenda e cultive" subtitle="Conhecimento para deixar sua horta crescer." />
      <View style={styles.search}>
        <Search size={22} color={colors.leaf} />
        <TextInput
          accessibilityLabel="Buscar plantas"
          placeholder="Buscar uma plantinha..."
          placeholderTextColor={themedColor('#A39A8E', dark)}
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
          returnKeyType="search"
        />
        <SlidersHorizontal size={22} color={colors.leaf} />
      </View>

      <SectionTitle title="Catálogo de espécies" />
      <HorizontalList>
        {filters.map((filter) => <Pill key={filter} label={filter} selected={category === filter} onPress={() => setCategory(filter)} />)}
      </HorizontalList>

      <View style={styles.plantGrid}>
        {filteredPlants.map((plant) => {
          const Icon = contentIcons[plant.icon];
          return (
            <Card key={plant.id} style={styles.plantCard} onPress={() => onPlant(plant)} accessibilityLabel={`Abrir ${plant.name}, dificuldade ${plant.difficulty}`}>
              <View style={[styles.plantArt, { backgroundColor: themedColor(plant.color, dark) }]}>
                {media.plants[plant.id] ? <Image source={media.plants[plant.id]} style={{ width: '100%', height: '100%', borderRadius: 15 }} /> : <Icon size={40} color={colors.leaf} />}
                <View style={styles.categoryBadge}><Text style={styles.categoryText}>{plant.category}</Text></View>
              </View>
              <Heading style={styles.plantName}>{plant.name}</Heading>
              <View style={styles.careRow}>
                <Sun size={13} color={colors.leaf} />
                <Text style={styles.careText}>{plant.sunlight}</Text>
              </View>
              <View style={styles.careRow}>
                <Droplet size={13} color={colors.leaf} />
                <Text style={styles.careText}>{plant.water}</Text>
              </View>
              <View style={styles.careRow}>
                <ChartNoAxesColumnIncreasing size={13} color={colors.leaf} />
                <Text style={styles.careText}>{plant.difficulty}</Text>
              </View>
              <Body style={styles.plantNote}>{plant.note}</Body>
            </Card>
          );
        })}
        {filteredPlants.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Search size={22} color={colors.leaf} />
            <Heading style={styles.emptyTitle}>Não encontramos essa plantinha</Heading>
            <Body>Tente outro nome ou escolha uma categoria diferente.</Body>
          </Card>
        ) : null}
      </View>

      <SectionTitle title="Receitas de quintal" />
      {recipes.map((recipe) => {
        const Icon = contentIcons[recipe.icon];
        return (
          <Card key={recipe.id} style={styles.recipe} onPress={() => onRecipe(recipe)} accessibilityLabel={`Abrir receita: ${recipe.name}`}>
            {media.recipes[recipe.id] ? <Image source={media.recipes[recipe.id]} style={{ width: 54, height: 54, borderRadius: 16 }} /> : <IconTile color={themedColor(recipe.color, dark)} size={54}><Icon size={22} color={colors.leaf} /></IconTile>}
            <View style={styles.recipeCopy}>
              <Label style={styles.recipeTag}>{recipe.category}</Label>
              <Heading style={styles.recipeTitle}>{recipe.name}</Heading>
              <Body>{recipe.note}</Body>
            </View>
            <Text style={styles.recipeArrow}>›</Text>
          </Card>
        );
      })}

      <View style={styles.localStory}>
        <View style={styles.storyHeader}>
          <IconTile color={themedColor('#D9ECE2', dark)} size={46}><Shell size={22} color={colors.leaf} /></IconTile>
          <Label style={styles.storyTag}>NOSSO LUGAR · BOMBINHAS, SC</Label>
        </View>
        <Heading style={styles.storyTitle}>Da terra e do mar</Heading>
        <Body style={styles.storyBody}>Em Bombinhas, o cultivo de quintal se encontra com a cultura agroalimentar caiçara. Valorizar os saberes de quem planta e pesca também é cuidar do território.</Body>
        <View style={styles.storyDivider} />
        <Text style={styles.storyFoot}>Respeite os ciclos da natureza e prefira alimentos da estação.</Text>
      </View>

      <SectionTitle title="Trilhas para florescer" />
      {lessons.map((lesson, index) => {
        const Icon = contentIcons[lesson.icon];
        return (
          <Card style={styles.lesson} key={lesson.name} onPress={() => onLesson(lesson)} accessibilityLabel={`Abrir aula: ${lesson.name}`}>
            <View style={styles.lessonRow}>
              <View style={[styles.lessonNumber, { backgroundColor: index === 0 ? themedColor('#EAF6D9', dark) : index === 1 ? themedColor('#FFF0CC', dark) : themedColor('#E1F4F4', dark) }]}>
                <Icon size={22} color={colors.leaf} />
              </View>
              <View style={styles.lessonCopy}>
                <Heading style={styles.lessonTitle}>{lesson.name}</Heading>
                <Body>{lesson.note} · {lesson.category}</Body>
              </View>
              <Text style={styles.lessonArrow}>›</Text>
            </View>
          </Card>
        );
      })}
    </View>
  );
}

const makeStyles = (colors: typeof import('../theme').lightColors, dark: boolean) => StyleSheet.create({
  screen: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 28 },
  search: { height: 49, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, borderRadius: 16, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, marginBottom: 23 },
  searchIcon: { color: colors.leaf, fontSize: 23, marginRight: 7 },
  searchInput: { flex: 1, fontFamily: typography.body, fontSize: 14, color: colors.text, paddingVertical: 0 },
  searchFilter: { color: colors.leaf, fontSize: 21 },
  plantGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 11, paddingTop: 12, paddingBottom: 23 },
  plantCard: { width: '48%', padding: 10, borderRadius: 20 },
  plantArt: { height: 97, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginBottom: 9 },
  plantEmoji: { fontSize: 42 },
  categoryBadge: { position: 'absolute', bottom: 6, left: 6, backgroundColor: themedColor('#FFFFFFE8', dark), paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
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
  localStory: { marginTop: 13, backgroundColor: themedColor('#F1F4E8', dark), borderRadius: 23, padding: 18, marginBottom: 24, borderWidth: 1, borderColor: themedColor('#E2E9D5', dark) },
  storyHeader: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 12 },
  storyEmoji: { fontSize: 23 },
  storyTag: { color: colors.leafDark, fontSize: 9 },
  storyTitle: { fontSize: 22, marginBottom: 5 },
  storyBody: { color: colors.text, fontSize: 13, lineHeight: 19 },
  storyDivider: { height: 1, backgroundColor: themedColor('#DEE7D2', dark), marginVertical: 12 },
  storyFoot: { color: colors.leafDark, fontFamily: typography.bodyBold, fontSize: 11, lineHeight: 16 },
  lesson: { padding: 13, marginBottom: 9 },
  lessonRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  lessonNumber: { width: 45, height: 45, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  lessonEmoji: { fontSize: 22 },
  lessonCopy: { flex: 1 },
  lessonTitle: { fontSize: 16, marginBottom: 2 },
  lessonArrow: { fontSize: 26, color: colors.muted },
});
