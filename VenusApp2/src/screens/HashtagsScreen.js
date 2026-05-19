// src/screens/HashtagsScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { HASHTAGS } from '../data/content';
import { useTheme } from '../utils/ThemeContext';

const GROUPS = [
  { key: 'alto',  label: 'Alto alcance',          color: '#ec4899', recommended: '3–5' },
  { key: 'nicho', label: 'Nicho — más efectivos',  color: '#3b82f6', recommended: '5–8' },
  { key: 'local', label: 'Sevilla / Andalucía',    color: '#10b981', recommended: '2–3' },
];

export default function HashtagsScreen() {
  const { theme } = useTheme();
  const [selected, setSelected] = useState(new Set());
  const [copied, setCopied] = useState(false);

  const toggle = (h) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(h) ? next.delete(h) : next.add(h);
      return next;
    });
  };

  const isOverLimit = selected.size > 20;

  const copyToClipboard = async () => {
    if (selected.size === 0) {
      Alert.alert('Selecciona hashtags', 'Toca los hashtags que quieras incluir primero.');
      return;
    }
    await Clipboard.setStringAsync([...selected].join(' '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const s = makeStyles(theme);

  return (
    <View style={s.wrapper}>
      <ScrollView style={s.scroll} contentContainerStyle={s.container}>
        <Text style={s.pageTitle}>Hashtags</Text>
        <View style={s.infoCard}>
          <Ionicons name="information-circle-outline" size={16} color="#f59e0b" />
          <Text style={s.infoText}>
            Ponlos en el <Text style={{ fontWeight: '700', color: '#f59e0b' }}>primer comentario</Text>, no en el pie de foto. Selecciona entre 10 y 16.
          </Text>
        </View>

        {GROUPS.map(g => (
          <View key={g.key} style={s.group}>
            <View style={s.groupHeader}>
              <View style={[s.dot, { backgroundColor: g.color }]} />
              <Text style={[s.groupLabel, { color: theme.text }]}>{g.label}</Text>
              <Text style={s.groupRec}>{g.recommended} recomendados</Text>
            </View>
            <View style={s.pills}>
              {HASHTAGS[g.key].map(h => (
                <TouchableOpacity
                  key={h}
                  style={[s.pill, selected.has(h) && { backgroundColor: g.color, borderColor: g.color }]}
                  onPress={() => toggle(h)}
                  activeOpacity={0.7}
                >
                  <Text style={[s.pillText, selected.has(h) && { color: '#fff', fontWeight: '600' }]}>{h}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
        <View style={{ height: 90 }} />
      </ScrollView>

      <View style={[s.bottomBar, { backgroundColor: theme.tabBar, borderTopColor: theme.border }]}>
        <View style={s.counterBox}>
          <Text style={[s.counterNum, { color: isOverLimit ? '#ef4444' : theme.text }]}>{selected.size}</Text>
          <Text style={[s.counterLabel, { color: theme.textMuted }]}>/ 20</Text>
        </View>
        <TouchableOpacity style={[s.clearBtn, { borderColor: theme.border }]} onPress={() => setSelected(new Set())}>
          <Text style={[s.clearText, { color: theme.textMuted }]}>Limpiar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[s.copyBtn, { backgroundColor: copied ? '#10b981' : theme.accent }]}
          onPress={copyToClipboard}
        >
          <Ionicons name={copied ? 'checkmark' : 'copy-outline'} size={16} color="#fff" />
          <Text style={s.copyText}>{copied ? 'Copiado' : 'Copiar'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    wrapper: { flex: 1, backgroundColor: theme.bg },
    scroll: { flex: 1 },
    container: { padding: 16 },
    pageTitle: { fontSize: 20, fontWeight: '700', color: theme.text, marginBottom: 12 },
    infoCard: {
      flexDirection: 'row', alignItems: 'flex-start', gap: 8,
      backgroundColor: theme.bgCard, borderRadius: 10, padding: 12, marginBottom: 16,
    },
    infoText: { fontSize: 13, color: theme.textSub, flex: 1, lineHeight: 18 },
    group: { marginBottom: 20 },
    groupHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 6 },
    dot: { width: 8, height: 8, borderRadius: 4 },
    groupLabel: { fontSize: 13, fontWeight: '600', flex: 1 },
    groupRec: { fontSize: 11, color: theme.textMuted },
    pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    pill: {
      borderRadius: 100, borderWidth: 1, borderColor: theme.border,
      paddingHorizontal: 12, paddingVertical: 6, backgroundColor: theme.bgCard,
    },
    pillText: { fontSize: 13, color: theme.textSub },
    bottomBar: {
      flexDirection: 'row', alignItems: 'center', gap: 8,
      borderTopWidth: 1, padding: 12, paddingBottom: 24,
    },
    counterBox: { flexDirection: 'row', alignItems: 'baseline', gap: 2, marginRight: 4 },
    counterNum: { fontSize: 20, fontWeight: '700' },
    counterLabel: { fontSize: 12 },
    clearBtn: { flex: 1, borderRadius: 10, borderWidth: 1, padding: 10, alignItems: 'center' },
    clearText: { fontSize: 13, fontWeight: '600' },
    copyBtn: { flex: 2, borderRadius: 10, padding: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
    copyText: { fontSize: 14, color: '#fff', fontWeight: '700' },
  });
}
