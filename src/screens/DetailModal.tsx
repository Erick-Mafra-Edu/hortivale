import { Image, Modal, SafeAreaView, ScrollView, View } from 'react-native';
import { ActionButton, Body, Heading, Label } from '../components';
import type { Lesson, Plant, Recipe } from '../data';
import { media } from '../media';
import { useTheme } from '../ThemeContext';

export type Detail = { kind: 'plant'; item: Plant } | { kind: 'recipe'; item: Recipe } | { kind: 'lesson'; item: Lesson };

export function DetailModal({ detail, onClose }: { detail: Detail | null; onClose: () => void }) {
  const { colors } = useTheme();
  if (!detail) return null;
  const { item } = detail;
  const source = detail.kind === 'lesson' ? undefined : media[detail.kind === 'plant' ? 'plants' : 'recipes'][detail.item.id];
  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <ScrollView contentContainerStyle={{ padding: 20, gap: 18, width: '100%', maxWidth: 560, alignSelf: 'center' }}>
          <ActionButton label="← Voltar" secondary onPress={onClose} />
          <View style={{ height: 200, borderRadius: 24, overflow: 'hidden', backgroundColor: colors.creamGreen, alignItems: 'center', justifyContent: 'center' }}>
            {source ? <Image source={source} accessibilityLabel={item.name} style={{ width: '100%', height: '100%' }} /> : <item.icon size={80} color={colors.leaf} />}
          </View>
          <Label>{item.category}</Label>
          <Heading style={{ fontSize: 30 }}>{item.name}</Heading>
          <Body>{item.note}</Body>
          {detail.kind === 'plant' ? (
            <>
              <Heading style={{ fontSize: 22 }}>Cuidados</Heading>
              <Body>Luz: {detail.item.sunlight}</Body>
              <Body>Rega: {detail.item.water}</Body>
              <Body>Confira a umidade da terra antes de regar e use um vaso com furos para a água escoar.</Body>
            </>
          ) : detail.kind === 'recipe' ? (
            <>
              <Heading style={{ fontSize: 22 }}>Ingredientes</Heading>
              {detail.item.ingredients.map((ingredient) => <Body key={ingredient}>• {ingredient}</Body>)}
              <Heading style={{ fontSize: 22 }}>Modo de preparo</Heading>
              {detail.item.steps.map((step, index) => <Body key={step}>{index + 1}. {step}</Body>)}
            </>
          ) : detail.item.paragraphs.map((paragraph) => <Body key={paragraph}>{paragraph}</Body>)}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
