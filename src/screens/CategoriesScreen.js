import React, { useState } from 'react';
import { View, Text, Pressable, FlatList, TextInput, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Logo } from '../components/ui';
import { getCategories, countFor } from '../data';

export default function CategoriesScreen({ navigation }) {
  const app = useApp();
  const { colors, settings } = app;
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState('');

  const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const fav = settings.favoriteStyle;
  const cats = getCategories(settings)
    .filter((c) => !q || norm(c.name + ' ' + c.desc).includes(norm(q)))
    .sort((a, b) => (b.id === fav) - (a.id === fav)); // estilo favorito no topo

  const open = (cat) => {
    if (cat.warning && !app.seenWarning) {
      Alert.alert('Aviso de conteúdo', 'Esta categoria tem humor pesado. Deseja continuar?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Continuar', onPress: () => { app.setSeenWarning(); navigation.navigate('Joke', { catId: cat.id }); } },
      ]);
      return;
    }
    navigation.navigate('Joke', { catId: cat.id });
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={s.header}>
        <Pressable onPress={() => navigation.navigate('Perfil')} hitSlop={10} accessibilityLabel="Menu">
          <Ionicons name="menu" size={26} color={colors.text} />
        </Pressable>
        {searching ? (
          <TextInput
            autoFocus
            value={q}
            onChangeText={setQ}
            placeholder="Buscar categoria…"
            placeholderTextColor={colors.muted}
            style={[s.search, { color: colors.text, borderColor: colors.border, backgroundColor: colors.card }]}
          />
        ) : (
          <Logo size={26} />
        )}
        <Pressable onPress={() => { setSearching(!searching); setQ(''); }} hitSlop={10} accessibilityLabel="Buscar">
          <Ionicons name={searching ? 'close' : 'search'} size={24} color={colors.text} />
        </Pressable>
      </View>

      <Text style={[s.section, { color: colors.text }]}>CATEGORIAS</Text>

      <FlatList
        data={cats}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => open(item)}
            style={({ pressed }) => [s.row, { backgroundColor: pressed ? colors.cardAlt : colors.card, borderColor: colors.border }]}
          >
            <View style={[s.icon, { backgroundColor: item.color + '22' }]}>
              <Text style={{ fontSize: 22 }}>{item.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[s.name, { color: colors.text }]}>{item.name}</Text>
              <Text style={[s.desc, { color: colors.muted }]} numberOfLines={1}>{item.desc}</Text>
            </View>
            <Text style={{ color: colors.muted, fontSize: 12, marginRight: 4 }}>{countFor(item.id, settings)}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, height: 56 },
  search: { flex: 1, marginHorizontal: 12, height: 38, borderRadius: 10, borderWidth: 1, paddingHorizontal: 12, fontSize: 16 },
  section: { fontSize: 13, fontWeight: '700', marginLeft: 16, marginBottom: 10, marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 10 },
  icon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  name: { fontSize: 15, fontWeight: '600' },
  desc: { fontSize: 12, marginTop: 2 },
});
