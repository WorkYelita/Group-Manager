// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  TASK_STATE: 'venus_task_state',
  IMPORTED_CONTENT: 'venus_imported_content',
  NOTIFICATIONS_SETUP: 'venus_notifications_setup',
};

export async function getTaskState() {
  try {
    const val = await AsyncStorage.getItem(KEYS.TASK_STATE);
    return val ? JSON.parse(val) : {};
  } catch { return {}; }
}

export async function setTaskState(state) {
  try {
    await AsyncStorage.setItem(KEYS.TASK_STATE, JSON.stringify(state));
  } catch (e) { console.error('Error saving task state', e); }
}

export async function getImportedContent() {
  try {
    const val = await AsyncStorage.getItem(KEYS.IMPORTED_CONTENT);
    return val ? JSON.parse(val) : [];
  } catch { return []; }
}

export async function saveImportedContent(items) {
  try {
    await AsyncStorage.setItem(KEYS.IMPORTED_CONTENT, JSON.stringify(items));
  } catch (e) { console.error('Error saving imported content', e); }
}

export async function deleteImportedItem(id) {
  const items = await getImportedContent();
  const filtered = items.filter(i => i.id !== id);
  await saveImportedContent(filtered);
  return filtered;
}

export async function isNotificationsSetup() {
  try {
    const val = await AsyncStorage.getItem(KEYS.NOTIFICATIONS_SETUP);
    return val === 'true';
  } catch { return false; }
}

export async function markNotificationsSetup() {
  await AsyncStorage.setItem(KEYS.NOTIFICATIONS_SETUP, 'true');
}
