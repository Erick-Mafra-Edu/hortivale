import { useState } from 'react';
import { TextInput } from 'react-native';
import { ActionButton, Body, Heading } from '../components';
import type { PlantTrail } from '../data';
import type { GardenEntry } from '../garden';
import { useTheme } from '../ThemeContext';

type Props = {
  entry?: GardenEntry;
  trail?: PlantTrail;
  busy: boolean;
  error: string | null;
  onSave: (entry: GardenEntry) => void;
  onRemove: () => void;
  onTrail: () => void;
  onReminder: () => void;
};

export function PlantGardenActions({ entry, trail, busy, error, onSave, onRemove, onTrail, onReminder }: Props) {
  const { colors } = useTheme();
  const [notes, setNotes] = useState(entry?.notes ?? '');
  const completed = entry?.completed ?? 0;
  return (
    <>
      <Heading style={{ fontSize: 22 }}>Minha horta</Heading>
      {entry ? <Body>{entry.status === 'growing' ? 'Em cultivo' : 'Quero cultivar'}</Body> : null}
      {error ? <Body>{error}</Body> : null}
      {busy ? <Body>Atualizando sua horta…</Body> : (
        <>
          {entry?.status !== 'planned' ? (
            <ActionButton label="Quero cultivar" secondary onPress={() => onSave({ ...entry, completed, status: 'planned', reminderEnabled: false })} />
          ) : null}
          {entry?.status !== 'growing' ? (
            <ActionButton label="Já cultivo esta planta" onPress={() => onSave({ ...entry, completed, status: 'growing' })} />
          ) : null}
          {trail ? <ActionButton label="Ver trilha de cultivo" secondary onPress={onTrail} /> : null}
          {entry ? (
            <>
              <TextInput multiline accessibilityLabel="Anotações da planta" placeholder="Anote o local do vaso, data de plantio ou outras observações"
                placeholderTextColor={colors.muted} value={notes} onChangeText={setNotes} maxLength={500}
                style={{ color: colors.text, backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, borderRadius: 14, padding: 12, minHeight: 70 }} />
              {notes !== (entry.notes ?? '') ? (
                <ActionButton label="Salvar anotações" secondary onPress={() => onSave({ ...entry, notes })} />
              ) : null}
              {entry.status === 'growing' && trail ? (
                <>
                  <Body>Lembrete diário às {`${String(trail.reminder.hour).padStart(2, '0')}:${String(trail.reminder.minute).padStart(2, '0')}`}</Body>
                  <ActionButton label={entry.reminderEnabled ? 'Desativar lembrete' : 'Ativar lembrete'} secondary onPress={onReminder} />
                </>
              ) : null}
              <ActionButton label="Remover da minha horta" secondary onPress={onRemove} />
            </>
          ) : null}
        </>
      )}
    </>
  );
}
