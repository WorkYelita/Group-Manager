// src/utils/notifications.js
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { REMINDERS } from '../data/content';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function requestPermissions() {
  if (!Device.isDevice) {
    console.log('Notifications only work on physical device');
    return false;
  }
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') return false;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('venus-reminders', {
      name: 'Recordatorios Venus',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#c084fc',
      sound: 'default',
    });
  }
  return true;
}

export async function scheduleMonthlyReminders() {
  // Cancel all existing notifications first
  await Notifications.cancelAllScheduledNotificationsAsync();

  const now = new Date();
  const scheduled = [];

  for (const reminder of REMINDERS) {
    // Schedule for next 6 months to cover monthly recurrence
    for (let monthOffset = 0; monthOffset < 6; monthOffset++) {
      const triggerDate = new Date(
        now.getFullYear(),
        now.getMonth() + monthOffset,
        reminder.day,
        reminder.hour,
        reminder.minute,
        0
      );

      // Skip dates in the past
      if (triggerDate <= now) continue;

      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: `🎵 Venus · ${reminder.type}`,
          body: reminder.title,
          data: { reminderId: reminder.id },
          sound: 'default',
          channelId: 'venus-reminders',
          color: reminder.color,
        },
        trigger: {
          date: triggerDate,
        },
      });
      scheduled.push(id);
    }
  }
  return scheduled.length;
}

export async function getScheduledNotifications() {
  return await Notifications.getAllScheduledNotificationsAsync();
}

export async function cancelAllNotifications() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export async function sendTestNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '🎵 Venus · Notificaciones activas',
      body: 'Los recordatorios mensuales están configurados correctamente.',
      sound: 'default',
      channelId: 'venus-reminders',
    },
    trigger: { seconds: 3 },
  });
}
