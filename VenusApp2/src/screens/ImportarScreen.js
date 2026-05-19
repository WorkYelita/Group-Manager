// src/screens/ImportarScreen.js
import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { getImportedContent, saveImportedContent, deleteImportedItem } from '../utils/storage';
import { useTheme } from '../utils/ThemeContext';

function parseFile(name, content) {
  const lines = content.split('\n');
  const title = lines.find(l => l.startsWith('# '))?.replace('# ', '').trim() || name;
  const date = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  const tasks = [];
  const notes = [];
  for (const line of lines) {
    const t = line.trim();
    if (t.startsWith('- [ ]') || t.startsWith('- [x]')) {
      tasks.push({ id: Math.random().toString(36).slice(2), text: t.replace(/^- \[[ x]\] /, '').trim(), done: t.startsWith('- [x]') });
    } else if (t.startsWith('## ') || t.startsWith('### ')) {
      notes.push({ type: 'heading', text: t.replace(/^#+\s/, '') });
    } else if (t.startsWith('- ') && !t.startsWith('- [')) {
      notes.push({ type: 'bullet', text: t.replace(/^- /, '') });
    } else if (t.length > 0 && !t.startsWith('#')) {
      notes.push({ type: 'text', text: t });
    }
  }
  return { id: Math.random().toString(36).slice(2), title, date, tasks, notes };
}

export default function ImportarScreen() {
  const { theme } = useTheme();
  const [items, setItems] = useState([]);
  const [expanded, setExpanded] = useState(null);

  useFocusEffect(useCallback(() => { getImportedContent().then(setItems); }, []));

  async function pickFile() {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: ['text/plain', 'text/markdown', '*/*'], copyToCacheDirectory: true });
      if (result.canceled) return;
      const asset = result.assets[0];
      if (!asset.name.endsWith('.md') && !asset.name.endsWith('.txt')) {
        Alert.alert('Formato no compatible', 'Solo se admiten archivos .md y .txt');
        return;
      }
      const content = await FileSystem.readAsStringAsync(asset.uri);
      const parsed = parseFile(asset.name, content);
      const next = [parsed, ...items];
      setItems(next);
      await saveImportedContent(next);
      Alert.alert('Importado', `"${parsed.title}" importado con ${parsed.tasks.length} tareas.`);
    } catch {
      Alert.alert('Error', 'No se pudo leer el archivo.');
    }
  }

  async function deleteItem(id) {
    Alert.alert('Eliminar', '¿Eliminar este archivo?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: async () => { const next = await deleteImportedItem(id); setItems(next); } },
    ]);
  }

  async function toggleTask(fileId, taskId) {
    const next = items.map(item => item.id !== fileId ? item : {
      ...item, tasks: item.tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t),
    });
    setItems(next);
    await saveImportedContent(next);
  }

  const s = makeStyles(theme);

  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.container}>
      <Text style={s.pageTitle}>Importar instrucciones</Text>
      <Text style={s.pageSub}>Importa archivos .md o .txt que Claude te genere cada mes con el plan de Instagram.</Text>

      <TouchableOpacity style={[s.importBtn, { backgroundColor: theme.accent }]} onPress={pickFile}>
        <Ionicons name="cloud-upload-outline" size={20} color="#fff" />
        <Text style={s.importBtnText}>Importar archivo .md o .txt</Text>
      </TouchableOpacity>

      {items.length === 0 && (
        <View style={s.emptyBox}>
          <Ionicons name="document-outline" size={40} color={theme.textMuted} />
          <Text style={[s.emptyTitle, { color: theme.textMuted }]}>Sin archivos importados</Text>
          <Text style={[s.emptySub, { color: theme.textMuted }]}>Pide a Claude el plan del mes en .md y súbelo aquí.</Text>
        </View>
      )}

      {items.map(item => (
        <View key={item.id} style={s.fileCard}>
          <TouchableOpacity
            style={s.fileHeader}
            onPress={() => setExpanded(prev => prev === item.id ? null : item.id)}
            activeOpacity={0.8}
          >
            <View style={[s.fileIcon, { backgroundColor: theme.accent + '22' }]}>
              <Ionicons name="document-text-outline" size={18} color={theme.accent} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.fileTitle}>{item.title}</Text>
              <Text style={s.fileMeta}>{item.date} · {item.tasks.length} tareas</Text>
            </View>
            <TouchableOpacity onPress={() => deleteItem(item.id)} style={{ padding: 4 }}>
              <Ionicons name="trash-outline" size={16} color={theme.textMuted} />
            </TouchableOpacity>
            <Ionicons name={expanded === item.id ? 'chevron-up' : 'chevron-down'} size={16} color={theme.textMuted} />
          </TouchableOpacity>

          {expanded === item.id && (
            <View style={[s.fileContent, { borderTopColor: theme.border }]}>
              {item.tasks.length > 0 && (
                <>
                  <Text style={[s.sectionLabel, { color: theme.accent }]}>Tareas</Text>
                  {item.tasks.map(task => (
                    <TouchableOpacity key={task.id} style={s.taskRow} onPress={() => toggleTask(item.id, task.id)} activeOpacity={0.7}>
                      <View style={[s.checkbox, task.done && { backgroundColor: theme.accent, borderColor: theme.accent }]}>
                        {task.done && <Ionicons name="checkmark" size={12} color="#fff" />}
                      </View>
                      <Text style={[s.taskText, { color: theme.textSub }, task.done && s.taskDone]}>{task.text}</Text>
                    </TouchableOpacity>
                  ))}
                </>
              )}
              {item.notes.length > 0 && (
                <>
                  <Text style={[s.sectionLabel, { color: theme.accent, marginTop: 12 }]}>Contenido</Text>
                  {item.notes.slice(0, 15).map((n, i) => (
                    <View key={i} style={{ marginBottom: 4 }}>
                      {n.type === 'heading' && <Text style={[s.noteHeading, { color: theme.text }]}>{n.text}</Text>}
                      {n.type === 'bullet' && <Text style={[s.noteText, { color: theme.textSub }]}>• {n.text}</Text>}
                      {n.type === 'text'   && <Text style={[s.noteText, { color: theme.textSub }]}>{n.text}</Text>}
                    </View>
                  ))}
                </>
              )}
            </View>
          )}
        </View>
      ))}
    </ScrollView>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    scroll: { flex: 1, backgroundColor: theme.bg },
    container: { padding: 16, paddingBottom: 32 },
    pageTitle: { fontSize: 20, fontWeight: '700', color: theme.text, marginBottom: 4 },
    pageSub: { fontSize: 13, color: theme.textMuted, marginBottom: 16, lineHeight: 18 },
    importBtn: { borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 },
    importBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
    emptyBox: { alignItems: 'center', padding: 32 },
    emptyTitle: { fontSize: 15, fontWeight: '600', marginTop: 12 },
    emptySub: { fontSize: 13, textAlign: 'center', marginTop: 6, lineHeight: 18 },
    fileCard: { backgroundColor: theme.bgCard, borderRadius: 14, marginBottom: 12, overflow: 'hidden' },
    fileHeader: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 },
    fileIcon: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    fileTitle: { fontSize: 14, fontWeight: '600', color: theme.text },
    fileMeta: { fontSize: 11, color: theme.textMuted, marginTop: 1 },
    fileContent: { borderTopWidth: 1, padding: 14 },
    sectionLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 0.8, marginBottom: 8 },
    taskRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 10 },
    checkbox: { width: 20, height: 20, borderRadius: 5, borderWidth: 1.5, borderColor: theme.textMuted, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
    taskText: { fontSize: 13, flex: 1, lineHeight: 19 },
    taskDone: { textDecorationLine: 'line-through', color: theme.textMuted },
    noteHeading: { fontSize: 13, fontWeight: '700', marginTop: 4 },
    noteText: { fontSize: 13, lineHeight: 18 },
  });
}
