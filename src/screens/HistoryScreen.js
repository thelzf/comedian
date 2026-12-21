import React, { useState } from 'react';
import { FlatList, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Header, Chips, JokeListItem, Empty } from '../components/ui';
import { getJoke, relativeDay } from '../data';

export default function HistoryScreen({ navigation }) {
  const app = useApp();
  const { colors } = app;
  const [filter, setFilter] = useState('Todas');

  let list = app.history.filter((h) => getJoke(h.id));
  if (filter === 'Lidas') list = list.filter((h) => h.read);
  if (filter === 'Recentes') list = list.filter((h) => relativeDay(h.at) === 'Hoje');

  const clear = () =>
    Alert.alert('Limpar histórico', 'Apagar todas as piadas do histórico?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Apagar', style: 'destructive', onPress: app.clearHistory },
    ]);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header
        title="Histórico"
        onBack={() => navigation.navigate('Categorias')}
        right={
          app.history.length > 0 && (
            <Pressable onPress={clear} hitSlop={10} accessibilityLabel="Limpar histórico">
              <Ionicons name="trash-outline" size={22} color={colors.muted} />
            </Pressable>
          )
        }
      />
      <Chips options={['Todas', 'Lidas', 'Recentes']} value={filter} onChange={setFilter} />
      <FlatList
        data={list}
        keyExtractor={(h) => h.id}
        ListEmptyComponent={<Empty emoji="🕘" text="As piadas que você ler aparecem aqui." />}
        renderItem={({ item }) => (
          <JokeListItem
            entry={item}
            icon="time-outline"
            iconColor={colors.muted}
            onPress={() => navigation.navigate('Joke', { catId: getJoke(item.id).catId, jokeId: item.id })}
          />
        )}
      />
    </SafeAreaView>
  );
}
