// src/screens/IdeasScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { IDEAS } from '../data/content';
import { useTheme } from '../utils/ThemeContext';

export default function IdeasScreen() {
  const { theme } = useTheme();
  const [expanded, setExpanded] = useState(null);
  const s = makeStyles(theme);

  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.container}>
      <Text style={s.pageTitle}>Ideas de contenido</Text>
      <Text style={s.pageSub}>Toca cada idea para ver los consejos</Text>

      {IDEAS.map(idea => (
        <TouchableOpacity
          key={idea.id}
          style={s.card}
          onPress={() => setExpanded(prev => prev === idea.id ? null : idea.id)}
          activeOpacity={0.8}
        >
          <View style={s.cardHeader}>
            <View style={[s.badge, { backgroundColor: idea.typeColor + '22' }]}>
              <Text style={[s.badgeText, { color: idea.typeColor }]}>{idea.type}</Text>
            </View>
            <Ionicons name={expanded === idea.id ? 'chevron-up' : 'chevron-down'} size={16} color={theme.textMuted} />
          </View>
          <Text style={s.ideaTitle}>{idea.title}</Text>
          <Text style={s.ideaDesc}>{idea.desc}</Text>

          {expanded === idea.id && (
            <View style={[s.tipsBox, { borderTopColor: theme.border }]}>
              <Text style={[s.tipsLabel, { color: theme.accent }]}>Consejos</Text>
              {idea.tips.map((t, i) => (
                <View key={i} style={s.tipRow}>
                  <Ionicons name="checkmark-circle" size={14} color={theme.accent} style={{ marginTop: 2 }} />
                  <Text style={s.tipText}>{t}</Text>
                </View>
              ))}
            </View>
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

function makeStyles(theme) {
  return StyleSheet.create({
    scroll: { flex: 1, backgroundColor: theme.bg },
    container: { padding: 16, paddingBottom: 32 },
    pageTitle: { fontSize: 20, fontWeight: '700', color: theme.text, marginBottom: 4 },
    pageSub: { fontSize: 13, color: theme.textMuted, marginBottom: 16 },
    card: { backgroundColor: theme.bgCard, borderRadius: 14, padding: 14, marginBottom: 12 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    badge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
    badgeText: { fontSize: 11, fontWeight: '700' },
    ideaTitle: { fontSize: 15, fontWeight: '600', color: theme.text, marginBottom: 6 },
    ideaDesc: { fontSize: 13, color: theme.textSub, lineHeight: 19 },
    tipsBox: { marginTop: 12, borderTopWidth: 1, paddingTop: 12 },
    tipsLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.8, marginBottom: 8 },
    tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 6 },
    tipText: { fontSize: 13, color: theme.textSub, flex: 1, lineHeight: 18 },
  });
}
