import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { getCategory, getJoke, relativeDay } from '../data';

export function Logo({ size = 28 }) {
  const { colors } = useApp();
  return (
    <Text
      style={{
        color: colors.yellow,
        fontSize: size,
        fontWeight: '900',
        fontStyle: 'italic',
        letterSpacing: 1,
        textShadowColor: 'rgba(255,214,10,0.35)',
        textShadowRadius: size / 3,
      }}
    >
      COMEDIAN
    </Text>
  );
}

export function Header({ title, onBack, right }) {
  const { colors } = useApp();
  return (
    <View style={s.header}>
      <View style={s.side}>
        {onBack && (
          <Pressable onPress={onBack} hitSlop={12} accessibilityLabel="Voltar">
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
        )}
      </View>
      <Text style={[s.title, { color: colors.text }]} numberOfLines={1}>{title}</Text>
      <View style={[s.side, { alignItems: 'flex-end' }]}>{right}</View>
    </View>
  );
}

export function Chips({ options, value, onChange }) {
  const { colors } = useApp();
  return (
    <View style={s.chips}>
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable
            key={o}
            onPress={() => onChange(o)}
            style={[s.chip, on && { borderColor: colors.yellow, backgroundColor: 'rgba(255,214,10,0.08)' }]}
          >
            <Text style={{ color: on ? colors.yellow : colors.muted, fontSize: 13, fontWeight: on ? '600' : '400' }}>{o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function JokeListItem({ entry, icon, iconColor, onIconPress, onPress }) {
  const { colors } = useApp();
  const joke = getJoke(entry.id);
  if (!joke) return null;
  const cat = getCategory(joke.catId);
  return (
    <Pressable onPress={onPress} style={[s.item, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={{ flexDirection: 'row' }}>
        <Text style={[s.itemText, { color: colors.text }]} numberOfLines={4}>
          {joke.text.replace(/\n\n/g, '\n')}
        </Text>
        <Pressable onPress={onIconPress} hitSlop={10} style={{ paddingLeft: 10 }}>
          <Ionicons name={icon} size={22} color={iconColor} />
        </Pressable>
      </View>
      <View style={s.itemFoot}>
        <View style={[s.tag, { backgroundColor: cat.color + '22' }]}>
          <Text style={{ color: cat.color, fontSize: 11 }}>{cat.name}</Text>
        </View>
        <Text style={{ color: colors.muted, fontSize: 11 }}>{relativeDay(entry.at)}</Text>
      </View>
    </Pressable>
  );
}

export function Empty({ emoji, text }) {
  const { colors } = useApp();
  return (
    <View style={{ alignItems: 'center', paddingTop: 80, paddingHorizontal: 32 }}>
      <Text style={{ fontSize: 48 }}>{emoji}</Text>
      <Text style={{ color: colors.muted, textAlign: 'center', marginTop: 12, lineHeight: 20 }}>{text}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 56 },
  side: { width: 40 },
  title: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '600' },
  chips: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, marginBottom: 14 },
  chip: { paddingVertical: 7, paddingHorizontal: 22, borderRadius: 10, borderWidth: 1, borderColor: 'transparent' },
  item: { marginHorizontal: 16, marginBottom: 12, padding: 14, borderRadius: 12, borderWidth: 1 },
  itemText: { flex: 1, fontSize: 14, lineHeight: 20 },
  itemFoot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  tag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
});
