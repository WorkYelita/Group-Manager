// src/screens/TareasScreen.js
import React, { useState, useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { TASKS } from '../data/content';
import { getTaskState, setTaskState } from '../utils/storage';
import { useTheme } from '../utils/ThemeContext';

const GROUPS = [
  { key: 'urgente', label: 'Urgente — esta semana', color: '#f59e0b', icon: 'flame-outline' },
  { key: 'mes',     label: 'Primer mes',             color: '#3b82f6', icon: 'calendar-outline' },
  { key: 'rutina',  label: 'Rutina mensual',          color: '#10b981', icon: 'refresh-outline' },
];

export default function TareasScreen() {
  const { theme } = useTheme();
  const [taskState, setTaskStateLocal] = useState({});
  const [showArchived, setShowArchived] = useState(false);

  useFocusEffect(
    useCallback(() => { loadState(); }, [])
  );

  async function loadState() {
    const s = await getTaskState();
    setTaskStateLocal(s);
  }

  async function toggle(key) {
    const next = { ...taskState, [key]: !taskState[key] };
    setTaskStateLocal(next);
    await setTaskState(next);
  }

  async function resetGroup(groupKey) {
    Alert.alert('Reiniciar grupo', '¿Marcar todas las tareas como pendientes?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Reiniciar', style: 'destructive',
        onPress: async () => {
          const next = { ...taskState };
          TASKS[groupKey].forEach(t => { next[t.id] = false; });
          setTaskStateLocal(next);
          await setTaskState(next);
        }
      },
    ]);
  }

  // A group is "completed" when all its tasks are done
  const isGroupCompleted = (groupKey) =>
    TASKS[groupKey].every(t => !!taskState[t.id]);

  const activeGroups   = GROUPS.filter(g => !isGroupCompleted(g.key));
  const archivedGroups = GROUPS.filter(g => isGroupCompleted(g.key));

  const totalDone = Object.values(taskState).filter(Boolean).length;
  const totalAll  = Object.values(TASKS).flat().length;

  const s = makeStyles(theme);

  function renderGroup(g, archived = false) {
    const tasks = TASKS[g.key];
    const groupDone = tasks.filter(t => taskState[t.id]).length;

    return (
      <View key={g.key} style={s.group}>
        <View style={s.groupHeader}>
          <Ionicons name={archived ? 'checkmark-circle' : g.icon} size={15} color={archived ? '#10b981' : g.color} />
          <Text style={[s.groupLabel, { color: archived ? '#10b981' : g.color }]}>{g.label}</Text>
          <Text style={s.groupCount}>{groupDone}/{tasks.length}</Text>
          {!archived && (
            <TouchableOpacity onPress={() => resetGroup(g.key)} style={s.resetBtn}>
              <Ionicons name="refresh" size={13} color={theme.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <View style={s.taskList}>
          {tasks.map(task => {
            const done = !!taskState[task.id];
            return (
              <TouchableOpacity
                key={task.id}
                style={s.taskRow}
                onPress={() => !archived && toggle(task.id)}
                activeOpacity={archived ? 1 : 0.7}
              >
                <View style={[s.checkbox, done && { backgroundColor: theme.accent, borderColor: theme.accent }]}>
                  {done && <Ionicons name="checkmark" size={12} color="#fff" />}
                </View>
                <Text style={[s.taskText, done && s.taskDone]}>{task.text}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.container}>
      <Text style={s.pageTitle}>Tareas</Text>

      {/* Progress bar */}
      <View style={s.progressCard}>
        <View style={s.progressHeader}>
          <Text style={s.progressLabel}>Progreso total</Text>
          <Text style={[s.progressFrac, { color: theme.accent }]}>{totalDone}/{totalAll}</Text>
        </View>
        <View style={s.progressBar}>
          <View style={[s.progressFill, { width: `${Math.round((totalDone / totalAll) * 100)}%`, backgroundColor: theme.accent }]} />
        </View>
      </View>

      {/* Active groups */}
      {activeGroups.map(g => renderGroup(g, false))}

      {activeGroups.length === 0 && (
        <View style={s.allDoneBox}>
          <Ionicons name="trophy-outline" size={36} color={theme.accent} />
          <Text style={[s.allDoneText, { color: theme.text }]}>¡Todo completado!</Text>
          <Text style={[s.allDoneSub, { color: theme.textMuted }]}>Todos los grupos están archivados.</Text>
        </View>
      )}

      {/* Archived section */}
      {archivedGroups.length > 0 && (
        <>
          <TouchableOpacity
            style={[s.archiveToggle, { backgroundColor: theme.bgCard, borderColor: theme.border }]}
            onPress={() => setShowArchived(v => !v)}
          >
            <Ionicons name="archive-outline" size={15} color="#10b981" />
            <Text style={s.archiveToggleText}>
              Completados y archivados ({archivedGroups.length})
            </Text>
            <Ionicons
              name={showArchived ? 'chevron-up' : 'chevron-down'}
              size={15} color={theme.textMuted}
            />
          </TouchableOpacity>

          {showArchived && archivedGroups.map(g => renderGroup(g, true))}
        </>
      )}
    </ScrollView>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    scroll: { flex: 1, backgroundColor: theme.bg },
    container: { padding: 16, paddingBottom: 32 },
    pageTitle: { fontSize: 20, fontWeight: '700', color: theme.text, marginBottom: 12 },
    progressCard: { backgroundColor: theme.bgCard, borderRadius: 12, padding: 14, marginBottom: 16 },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    progressLabel: { fontSize: 13, color: theme.textMuted },
    progressFrac: { fontSize: 13, fontWeight: '700' },
    progressBar: { height: 6, backgroundColor: theme.bgSecondary, borderRadius: 3, overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: 3 },
    group: { marginBottom: 20 },
    groupHeader: {
      flexDirection: 'row', alignItems: 'center', gap: 6,
      marginBottom: 10, paddingBottom: 8,
      borderBottomWidth: 1, borderBottomColor: theme.border,
    },
    groupLabel: { fontSize: 13, fontWeight: '700', flex: 1 },
    groupCount: { fontSize: 12, color: theme.textMuted },
    resetBtn: { padding: 2 },
    taskList: { backgroundColor: theme.bgCard, borderRadius: 12, overflow: 'hidden' },
    taskRow: {
      flexDirection: 'row', alignItems: 'flex-start', padding: 12,
      borderBottomWidth: 1, borderBottomColor: theme.border, gap: 10,
    },
    checkbox: {
      width: 20, height: 20, borderRadius: 5, borderWidth: 1.5,
      borderColor: theme.textMuted, alignItems: 'center', justifyContent: 'center', marginTop: 1,
    },
    taskText: { fontSize: 14, color: theme.textSub, flex: 1, lineHeight: 20 },
    taskDone: { textDecorationLine: 'line-through', color: theme.textMuted },
    allDoneBox: { alignItems: 'center', paddingVertical: 32 },
    allDoneText: { fontSize: 17, fontWeight: '700', marginTop: 10 },
    allDoneSub: { fontSize: 13, marginTop: 4 },
    archiveToggle: {
      flexDirection: 'row', alignItems: 'center', gap: 8,
      borderRadius: 10, borderWidth: 1, padding: 12, marginBottom: 14,
    },
    archiveToggleText: { fontSize: 13, fontWeight: '600', color: '#10b981', flex: 1 },
  });
}
