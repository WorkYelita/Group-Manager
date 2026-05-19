// src/screens/HoyScreen.js
import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Linking, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { REMINDERS, TIPS } from '../data/content';
import { requestPermissions, scheduleMonthlyReminders, sendTestNotification } from '../utils/notifications';
import { isNotificationsSetup, markNotificationsSetup } from '../utils/storage';
import { useTheme } from '../utils/ThemeContext';

export default function HoyScreen() {
  const { theme } = useTheme();
  const [notifGranted, setNotifGranted] = useState(false);
  const today = new Date().getDate();
  const todayReminder = REMINDERS.find(r => r.day === today);
  const nextReminders = REMINDERS.filter(r => r.day > today).slice(0, 3);
  const tip = TIPS[today % TIPS.length];

  useEffect(() => {
    isNotificationsSetup().then(setNotifGranted);
  }, []);

  async function handleSetupNotifications() {
    const granted = await requestPermissions();
    if (!granted) {
      Alert.alert('Permisos necesarios', 'Ve a Ajustes > Aplicaciones > Venus · Mecano > Notificaciones y actívalas.');
      return;
    }
    await scheduleMonthlyReminders();
    setNotifGranted(true);
    await markNotificationsSetup();
    Alert.alert('¡Listo! 🎵', 'Recordatorios programados para los próximos 6 meses.');
  }

  async function handleTestNotification() {
    await sendTestNotification();
    Alert.alert('Prueba enviada', 'Recibirás una notificación en 3 segundos.');
  }

  const s = makeStyles(theme);

  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.container}>

      {/* Today card */}
      {todayReminder ? (
        <View style={[s.todayCard, { borderLeftColor: todayReminder.color }]}>
          <Text style={s.todayLabel}>PUBLICAR HOY</Text>
          <View style={[s.badge, { backgroundColor: todayReminder.color + '22' }]}>
            <Text style={[s.badgeText, { color: todayReminder.color }]}>{todayReminder.type}</Text>
          </View>
          <Text style={s.todayTitle}>{todayReminder.title}</Text>
          <Text style={s.todayTime}>
            <Ionicons name="time-outline" size={13} /> Hora ideal: {String(todayReminder.hour).padStart(2,'0')}:{String(todayReminder.minute).padStart(2,'0')}
          </Text>
        </View>
      ) : (
        <View style={s.todayCardEmpty}>
          <Ionicons name="checkmark-circle-outline" size={28} color={theme.textMuted} />
          <Text style={s.emptyText}>Sin publicación hoy · día {today}</Text>
          {nextReminders[0] && (
            <Text style={s.emptySub}>Próxima: día {nextReminders[0].day} — {nextReminders[0].title}</Text>
          )}
        </View>
      )}

      {/* Notifications */}
      {!notifGranted ? (
        <TouchableOpacity style={s.notifBanner} onPress={handleSetupNotifications}>
          <Ionicons name="notifications-outline" size={20} color="#f59e0b" />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={s.notifTitle}>Activar recordatorios</Text>
            <Text style={s.notifSub}>Toca para recibir notificaciones automáticas</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#f59e0b" />
        </TouchableOpacity>
      ) : (
        <View style={s.notifActive}>
          <Ionicons name="notifications" size={16} color="#10b981" />
          <Text style={s.notifActiveText}>Recordatorios activos</Text>
          <TouchableOpacity onPress={handleTestNotification} style={s.testBtn}>
            <Text style={s.testBtnText}>Probar</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Tip */}
      <View style={s.card}>
        <View style={s.cardHeaderRow}>
          <Ionicons name="bulb-outline" size={15} color="#f59e0b" />
          <Text style={[s.cardTitle, { color: '#f59e0b' }]}>Consejo del día</Text>
        </View>
        <Text style={s.cardText}>{tip}</Text>
      </View>

      {/* Next reminders */}
      {nextReminders.length > 0 && (
        <View style={s.card}>
          <Text style={s.cardTitle}>Próximos recordatorios</Text>
          {nextReminders.map(r => (
            <View key={r.id} style={s.reminderRow}>
              <View style={[s.dayBox, { backgroundColor: theme.bgSecondary }]}>
                <Text style={[s.dayNum, { color: theme.text }]}>{r.day}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={[s.badge, { backgroundColor: r.color + '22', alignSelf: 'flex-start', marginBottom: 2 }]}>
                  <Text style={[s.badgeText, { color: r.color }]}>{r.type}</Text>
                </View>
                <Text style={s.cardText}>{r.title}</Text>
                <Text style={s.reminderTime}>{String(r.hour).padStart(2,'0')}:{String(r.minute).padStart(2,'0')}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Instagram */}
      <TouchableOpacity
        style={[s.igBtn, { backgroundColor: theme.accent }]}
        onPress={() => Linking.openURL('https://www.instagram.com/venustributomecano/')}
      >
        <Ionicons name="logo-instagram" size={18} color="#fff" />
        <Text style={s.igBtnText}>Abrir @venustributomecano</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    scroll: { flex: 1, backgroundColor: theme.bg },
    container: { padding: 16, paddingBottom: 32 },
    todayCard: {
      backgroundColor: theme.bgCard, borderRadius: 14, padding: 16,
      marginBottom: 14, borderLeftWidth: 4,
    },
    todayLabel: { fontSize: 10, fontWeight: '700', color: theme.textMuted, letterSpacing: 1, marginBottom: 8 },
    todayTitle: { fontSize: 16, fontWeight: '600', color: theme.text, marginTop: 6, marginBottom: 6 },
    todayTime: { fontSize: 12, color: theme.textMuted },
    todayCardEmpty: {
      backgroundColor: theme.bgCard, borderRadius: 14, padding: 20,
      marginBottom: 14, alignItems: 'center',
    },
    emptyText: { fontSize: 15, fontWeight: '600', color: theme.textMuted, marginTop: 8 },
    emptySub: { fontSize: 13, color: theme.textMuted, marginTop: 4, textAlign: 'center' },
    badge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
    badgeText: { fontSize: 11, fontWeight: '700' },
    notifBanner: {
      backgroundColor: theme.bgCard, borderRadius: 12, padding: 14,
      flexDirection: 'row', alignItems: 'center', marginBottom: 14,
      borderWidth: 1, borderColor: '#f59e0b44',
    },
    notifTitle: { fontSize: 14, fontWeight: '600', color: theme.text },
    notifSub: { fontSize: 12, color: theme.textMuted, marginTop: 1 },
    notifActive: {
      flexDirection: 'row', alignItems: 'center', backgroundColor: '#10b98122',
      borderRadius: 10, padding: 10, marginBottom: 14,
    },
    notifActiveText: { fontSize: 13, color: '#10b981', marginLeft: 6, flex: 1 },
    testBtn: { backgroundColor: '#10b98133', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 },
    testBtnText: { fontSize: 12, color: '#10b981', fontWeight: '600' },
    card: { backgroundColor: theme.bgCard, borderRadius: 12, padding: 14, marginBottom: 14 },
    cardHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
    cardTitle: { fontSize: 14, fontWeight: '600', color: theme.text, marginBottom: 10 },
    cardText: { fontSize: 13, color: theme.textSub, lineHeight: 19 },
    reminderRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14, gap: 12 },
    dayBox: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
    dayNum: { fontSize: 18, fontWeight: '700' },
    reminderTime: { fontSize: 11, color: theme.textMuted, marginTop: 2 },
    igBtn: { borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
    igBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  });
}
