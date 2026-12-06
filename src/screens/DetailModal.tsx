import { useEffect, useState, type ReactNode } from 'react';
import { ChartNoAxesColumnIncreasing, Check } from 'lucide-react-native';
import { Animated, Image, Linking, Modal, SafeAreaView, ScrollView, Text, View } from 'react-native';
import { ActionButton, Body, Card, Heading, IconTile, Label, ProgressBar, ScreenTitle } from '../components';
import type { Lesson, Plant, Recipe, Trail } from '../data';
import { Celebration } from '../Celebration';
import { contentIcons } from '../contentIcons';
import { media, plantPhotoCredits } from '../media';
import { useTheme } from '../ThemeContext';

export type Detail = { kind: 'plant'; item: Plant } | { kind: 'recipe'; item: Recipe } | { kind: 'lesson'; item: Lesson; fromTrail?: TrailDetail } | TrailDetail;
export type TrailDetail = { kind: 'trail'; item: Trail; plant?: Plant; justCompleted?: boolean };

export function DetailModal({ detail, onClose, onTrailLesson, plantActions, lessonAction, specialCare }: { detail: Detail | null; onClose: () => void; onTrailLesson: (lesson: Lesson) => void; plantActions?: ReactNode; lessonAction?: ReactNode; specialCare?: string }) {
  const { colors } = useTheme();
  if (!detail) return null;
  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
        <ScrollView keyboardShouldPersistTaps="handled" key={detail.kind} contentContainerStyle={{ padding: 20, gap: 18, width: '100%', maxWidth: 560, alignSelf: 'center' }}>
          <ActionButton label="← Voltar" secondary onPress={onClose} />
          {detail.kind === 'trail' ? (
            <TrailDetails trail={detail.item} animate={detail.justCompleted ?? false} onLesson={onTrailLesson} />
          ) : (
            <>
              <ItemDetails detail={detail} specialCare={specialCare} />
              {detail.kind === 'plant' ? plantActions : null}
              {detail.kind === 'lesson' ? lessonAction : null}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}


function TrailDetails({ trail, animate, onLesson }: { trail: Trail; animate: boolean; onLesson: (lesson: Lesson) => void }) {
  const { colors } = useTheme();
  const total = trail.lessons.length;
  const finished = total > 0 && trail.completed === total;
  const [celebrating, setCelebrating] = useState(animate && finished);
  const [transition] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!animate) return;
    const animation = Animated.timing(transition, { toValue: 1, duration: 420, useNativeDriver: false });
    animation.start();
    return () => animation.stop();
  }, [animate, transition]);

  const width = transition.interpolate({
    inputRange: [0, 1],
    outputRange: [`${100 * Math.max(0, trail.completed - 1) / Math.max(1, total)}%`, `${100 * trail.completed / Math.max(1, total)}%`],
  });
  const highlight = transition.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 1.035, 1] });

  return (
    <>
      <ScreenTitle eyebrow="Sua trilha" title={trail.name} />
      <Body>{trail.completed} de {total} aulas concluídas</Body>
      {animate ? (
        <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: total, now: trail.completed }}
          style={{ height: 9, borderRadius: 8, overflow: 'hidden', backgroundColor: colors.line }}>
          <Animated.View style={{ width, height: '100%', borderRadius: 8, backgroundColor: colors.leaf }} />
        </View>
      ) : <ProgressBar progress={trail.completed / Math.max(1, total)} />}
      {finished ? (
        <Card style={{ minHeight: 100, justifyContent: 'center', backgroundColor: colors.creamGreen }}>
          <Heading style={{ fontSize: 22 }}>Trilha concluída!</Heading>
          <Body>Você completou todas as aulas.</Body>
          {celebrating ? <Celebration onFinish={() => setCelebrating(false)} /> : null}
        </Card>
      ) : null}
      {trail.lessons.map((lesson, index) => {
        const current = index === trail.completed;
        const done = index < trail.completed;
        const Icon = done ? Check : contentIcons[lesson.icon];
        const status = done ? 'Concluída' : current ? 'Aula atual' : 'Próxima aula';
        return (
          <Animated.View key={lesson.name} style={animate && current ? { transform: [{ scale: highlight }] } : undefined}>
            <Card onPress={() => onLesson(lesson)} style={current ? { borderColor: colors.leaf } : undefined}
              accessibilityLabel={`Aula ${index + 1}, ${lesson.name}. ${status}`}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <IconTile color={colors.creamGreen} size={44}><Icon size={22} color={colors.leaf} /></IconTile>
                <View style={{ flex: 1 }}>
                  <Label>Aula {index + 1} · {status}</Label>
                  <Heading style={{ fontSize: 20 }}>{lesson.name}</Heading>
                  <Body>{lesson.note}</Body>
                </View>
              </View>
            </Card>
          </Animated.View>
        );
      })}
    </>
  );
}

function ItemDetails({ detail, specialCare }: { detail: Exclude<Detail, { kind: 'trail' }>; specialCare?: string }) {
  const { colors } = useTheme();
  const { item } = detail;
  const Icon = contentIcons[item.icon];
  const source = detail.kind === 'lesson' ? undefined : media[detail.kind === 'plant' ? 'plants' : 'recipes'][detail.item.id];
  const credit = detail.kind === 'plant' ? plantPhotoCredits[detail.item.id] : undefined;
  return (
    <>
      <View style={{ height: 200, borderRadius: 24, overflow: 'hidden', backgroundColor: colors.creamGreen, alignItems: 'center', justifyContent: 'center' }}>
        {source ? <Image source={source} accessibilityLabel={item.name} style={{ width: '100%', height: '100%' }} /> : <Icon size={80} color={colors.leaf} />}
      </View>
      {source && credit ? (
        <Body>
          Foto: <Text accessibilityRole="link" style={{ textDecorationLine: 'underline' }} onPress={() => { void Linking.openURL(credit.source); }}>{credit.author}</Text>
          {' · '}
          {credit.license ? (
            <Text accessibilityRole="link" style={{ textDecorationLine: 'underline' }} onPress={() => { if (credit.license) void Linking.openURL(credit.license); }}>{credit.label}</Text>
          ) : credit.label}
          {' · redimensionada'}
        </Body>
      ) : null}
      <Label>{item.category}</Label>
      <Heading style={{ fontSize: 30 }}>{item.name}</Heading>
      <Body>{item.note}</Body>
      {detail.kind === 'plant' ? (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <IconTile color={colors.creamGreen} size={40}><ChartNoAxesColumnIncreasing size={20} color={colors.leaf} /></IconTile>
            <View style={{ flex: 1 }}>
              <Label>Dificuldade · {detail.item.difficulty}</Label>
              <Body>{detail.item.difficultyNote}</Body>
            </View>
          </View>
          <Heading style={{ fontSize: 22 }}>Cuidados</Heading>
          <Body>Luz: {detail.item.sunlight}</Body>
          <Body>Rega: {detail.item.water}</Body>
          {specialCare ? (
            <Card style={{ backgroundColor: colors.creamGreen, gap: 6 }}>
              <Heading style={{ fontSize: 20 }}>Cuidado especial</Heading>
              <Body>{specialCare}</Body>
            </Card>
          ) : null}
        </>
      ) : detail.kind === 'recipe' ? (
        <>
          <Heading style={{ fontSize: 22 }}>Ingredientes</Heading>
          {detail.item.ingredients.map((ingredient) => <Body key={ingredient}>• {ingredient}</Body>)}
          <Heading style={{ fontSize: 22 }}>Modo de preparo</Heading>
          {detail.item.steps.map((step, index) => <Body key={step}>{index + 1}. {step}</Body>)}
        </>
      ) : detail.item.paragraphs.map((paragraph) => <Body key={paragraph}>{paragraph}</Body>)}
    </>
  );
}
