import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Share, ScrollView, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Header } from '../components/ui';
import { buildSession, getCategory, getJoke, SESSION_SIZE } from '../data';
import { onColor } from '../theme';

export default function JokeScreen({ navigation, route }) {
  const app = useApp();
  const { colors, settings } = app;
  const { catId, jokeId } = route.params;
  const cat = getCategory(catId);
  const accent = cat.color === '#A3A3A3' ? colors.yellow : cat.color;

  const makeSession = () => {
    const list = buildSession(catId, settings);
    if (jokeId) {
      const j = getJoke(jokeId);
      return [j, ...list.filter((x) => x.id !== jokeId)].slice(0, SESSION_SIZE);
    }
    return list;
  };
  const [session, setSession] = useState(makeSession);
  const [index, setIndex] = useState(0);
  const fade = useRef(new Animated.Value(1)).current;

  const per = settings.perTime;
  const visible = session.slice(index, index + per);
  const total = session.length;
  const shown = Math.min(index + per, total);

  useEffect(() => {
    visible.forEach((j) => app.addHistory(j.id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, session]);

  const animate = (fn) => {
    Animated.timing(fade, { toValue: 0, duration: 120, useNativeDriver: true }).start(() => {
      fn();
      Animated.timing(fade, { toValue: 1, duration: 180, useNativeDriver: true }).start();
    });
  };

  const next = () => {
    visible.forEach((j) => app.markRead(j.id));
    animate(() => {
      if (index + per >= total) {
        setSession(buildSession(catId, settings));
        setIndex(0);
      } else setIndex(index + per);
    });
  };

  const reshuffle = () => animate(() => { setSession(buildSession(catId, settings)); setIndex(0); });

  const current = visible[0];
  const fav = current && app.isFavorite(current.id);
  const share = () =>
    Share.share({ message: `${visible.map((j) => j.text).join('\n\n———\n\n')}\n\n😂 via COMEDIAN` }).catch(() => {});

  if (!current) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
        <Header title={cat.name} onBack={() => navigation.goBack()} />
        <Text style={{ color: colors.muted, textAlign: 'center', marginTop: 60 }}>Nenhuma piada disponível.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header
        title={cat.name}
        onBack={() => navigation.goBack()}
        right={
          <Pressable onPress={reshuffle} hitSlop={10} accessibilityLabel="Embaralhar">
            <Ionicons name="shuffle" size={26} color={accent} />
          </Pressable>
        }
      />

      <Animated.View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border, opacity: fade }]}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          <Text style={[s.quote, { color: accent }]}>“</Text>
          {visible.map((j, i) => (
            <View key={j.id + i}>
              {i > 0 && <View style={[s.sep, { backgroundColor: colors.border }]} />}
              <Text style={[s.joke, { color: colors.text, fontSize: per > 1 ? 18 : 21 }]}>{j.text}</Text>
            </View>
          ))}
          <View style={{ flex: 1, minHeight: 24 }} />
          <Text style={s.emoji}>{cat.mix || cat.trending ? getCategory(current.catId).emoji : cat.emoji}</Text>
        </ScrollView>
      </Animated.View>

      <View style={s.actions}>
        <Pressable onPress={share} style={[s.round, { borderColor: colors.border }]} accessibilityLabel="Compartilhar">
          <Ionicons name="share-social-outline" size={22} color={colors.text} />
        </Pressable>
        <Pressable onPress={() => app.toggleFavorite(current.id)} style={[s.round, { borderColor: fav ? accent : colors.border }]} accessibilityLabel="Favoritar">
          <Ionicons name={fav ? 'heart' : 'heart-outline'} size={22} color={fav ? accent : colors.text} />
        </Pressable>
        <Pressable onPress={next} style={[s.next, { backgroundColor: accent }]}>
          <Text style={[s.nextText, { color: onColor(accent) }]}>PRÓXIMA PIADA</Text>
          <Ionicons name="chevron-forward" size={18} color={onColor(accent)} />
        </Pressable>
      </View>

      <Text style={[s.count, { color: colors.muted }]}>{shown} / {total}</Text>
      <View style={[s.track, { backgroundColor: colors.border }]}>
        <View style={[s.fill, { backgroundColor: accent, width: `${(shown / total) * 100}%` }]} />
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  card: { flex: 1, marginHorizontal: 16, marginTop: 8, borderRadius: 14, borderWidth: 1, padding: 20 },
  quote: { fontSize: 64, fontWeight: '900', lineHeight: 64, marginBottom: 8 },
  joke: { lineHeight: 30 },
  sep: { height: 1, marginVertical: 18 },
  emoji: { fontSize: 48, textAlign: 'center', marginBottom: 8 },
  actions: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 18 },
  round: { width: 50, height: 50, borderRadius: 25, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  next: { flex: 1, height: 50, borderRadius: 25, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  nextText: { fontWeight: '800', fontSize: 15, marginRight: 6, letterSpacing: 0.4 },
  count: { textAlign: 'right', marginRight: 20, marginTop: 18, fontSize: 14 },
  track: { height: 5, borderRadius: 3, marginHorizontal: 16, marginTop: 8, marginBottom: 20, overflow: 'hidden' },
  fill: { height: 5, borderRadius: 3 },
});
