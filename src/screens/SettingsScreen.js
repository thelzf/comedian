import React from 'react';
import { View, Text, Pressable, Switch, ScrollView, StyleSheet, Alert, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Header } from '../components/ui';
import { getCategories, getCategory } from '../data';

const PER_TIME = [1, 3, 5];
const TIMES = ['08:00', '09:00', '12:00', '18:00', '21:00'];
const cycle = (list, v) => list[(list.indexOf(v) + 1) % list.length];

export default function SettingsScreen({ navigation }) {
  const app = useApp();
  const { colors, settings, setSetting } = app;

  const styles = ['todas', ...getCategories(settings).filter((c) => !c.mix && !c.trending).map((c) => c.id)];
  const styleLabel = settings.favoriteStyle === 'todas' ? 'Todas' : getCategory(settings.favoriteStyle)?.name ?? 'Todas';

  const Row = ({ label, value, onPress, toggle, last }) => (
    <Pressable
      onPress={toggle !== undefined ? () => toggle.onChange(!toggle.value) : onPress}
      style={[s.row, !last && { borderBottomWidth: 1, borderBottomColor: colors.border }]}
    >
      <Text style={{ color: colors.text, fontSize: 14, flex: 1 }}>{label}</Text>
      {toggle !== undefined ? (
        <Switch
          value={toggle.value}
          onValueChange={toggle.onChange}
          trackColor={{ false: colors.border, true: colors.yellow }}
          thumbColor="#FFFFFF"
          ios_backgroundColor={colors.border}
        />
      ) : (
        <>
          {value != null && <Text style={{ color: colors.muted, fontSize: 13, marginRight: 6 }}>{value}</Text>}
          {onPress && <Ionicons name="chevron-forward" size={16} color={colors.muted} />}
        </>
      )}
    </Pressable>
  );

  const Group = ({ title, children }) => (
    <>
      <Text style={[s.group, { color: colors.text }]}>{title}</Text>
      <View style={[s.box, { backgroundColor: colors.card, borderColor: colors.border }]}>{children}</View>
    </>
  );

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.bg }}>
      <Header title="Configurações" onBack={() => navigation.navigate('Categorias')} />
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <Group title="Preferências">
          <Row label="Estilo de humor favorito" value={styleLabel} onPress={() => setSetting('favoriteStyle', cycle(styles, settings.favoriteStyle))} />
          <Row
            label="Quantidade por vez"
            value={`${settings.perTime} piada${settings.perTime > 1 ? 's' : ''}`}
            onPress={() => setSetting('perTime', cycle(PER_TIME, settings.perTime))}
          />
          <Row label="Modo noturno" toggle={{ value: settings.nightMode, onChange: (v) => setSetting('nightMode', v) }} />
          <Row label="Linguagem imprópria" last toggle={{ value: settings.improperLanguage, onChange: (v) => setSetting('improperLanguage', v) }} />
        </Group>

        <Group title="Notificações">
          <Row label="Piada do dia" toggle={{ value: settings.dailyJoke, onChange: (v) => setSetting('dailyJoke', v) }} />
          <Row label="Horário" last value={settings.dailyTime} onPress={() => setSetting('dailyTime', cycle(TIMES, settings.dailyTime))} />
        </Group>

        <Group title="Sobre">
          <Row label="Avaliar o app" onPress={() => Alert.alert('Obrigado!', 'Em breve na loja de apps. 😄')} />
          <Row label="Compartilhar" onPress={() => Share.share({ message: 'Conheça o COMEDIAN — rir é o melhor remédio! 😂' }).catch(() => {})} />
          <Row label="Fale conosco" onPress={() => Alert.alert('Fale conosco', 'Envie suas piadas e sugestões pelo app em breve.')} />
          <Row label="Termos de uso" onPress={() => Alert.alert('Termos de uso', 'Conteúdo para entretenimento. Categorias adultas ficam desativadas por padrão.')} />
          <Row label="Versão" value="1.0.0" last />
        </Group>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  group: { fontSize: 15, fontWeight: '700', marginLeft: 16, marginTop: 18, marginBottom: 8 },
  box: { marginHorizontal: 16, borderRadius: 12, borderWidth: 1, paddingHorizontal: 14 },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 46 },
});
