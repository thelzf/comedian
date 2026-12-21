import React, { useState } from 'react';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { Header, Chips, JokeListItem, Empty } from '../components/ui';
import { getJoke, popularity } from '../data';

const WEEK = 7 * 86400000;

export default function FavoritesScreen({ navigation }) {
  const app = useApp();
  const { colors } = app;
  const [filter, setFilter] = useState('Todas');

  let list = app.favorites.filter((f) => getJoke(f.id));
  if (filter === 'Curtidas') list = [...list].sort((a, b) => popularity(b.id) - popularity(a.id));
  if (filter === 'Recentes') list = list.filter((f) => Date.now() - f.at < WEEK);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Favoritas" onBack={() => navigation.navigate('Categorias')} />
      <Chips options={['Todas', 'Curtidas', 'Recentes']} value={filter} onChange={setFilter} />
      <FlatList
        data={list}
        keyExtractor={(f) => f.id}
        ListEmptyComponent={<Empty emoji="💛" text="Nenhuma favorita ainda. Toque no coração numa piada para guardar aqui." />}
        renderItem={({ item }) => (
          <JokeListItem
            entry={item}
            icon="heart"
            iconColor={colors.pink}
            onIconPress={() => app.toggleFavorite(item.id)}
            onPress={() => navigation.navigate('Joke', { catId: getJoke(item.id).catId, jokeId: item.id })}
          />
        )}
      />
    </SafeAreaView>
  );
}
