import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { CareReminder, Plant } from './data';

const channelId = 'garden-care';
const identifier = (plantId: string) => `garden-care:${plantId}`;

if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false,
    }),
  });
}

export async function scheduleCareReminder(plant: Plant, reminder: CareReminder) {
  if (Platform.OS === 'web') throw new Error('Ative lembretes no app para Android ou iOS.');
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(channelId, {
      name: 'Cuidados da horta', importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const status = await Notifications.getPermissionsAsync();
  if (!status.granted && !(await Notifications.requestPermissionsAsync()).granted) {
    throw new Error('Permita notificações nos ajustes do aparelho para ativar o lembrete.');
  }
  await Notifications.scheduleNotificationAsync({
    identifier: identifier(plant.id),
    content: { title: `Hora de cuidar: ${plant.name}`, body: reminder.text },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, channelId, hour: reminder.hour, minute: reminder.minute },
  });
}

export async function cancelCareReminder(plantId: string) {
  if (Platform.OS !== 'web') await Notifications.cancelScheduledNotificationAsync(identifier(plantId));
}
