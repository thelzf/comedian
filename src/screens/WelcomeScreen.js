import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { Logo } from '../components/ui';

export default function WelcomeScreen({ navigation }) {
  const { colors } = useApp();
  const go = () => navigation.replace('Main');

  return (
    <SafeAreaView style={[s.root, { backgroundColor: colors.bg }]}>
      <View style={s.top}>
        <Text style={{ fontSize: 40 }}>😂</Text>
        <Logo size={48} />
        <Text style={[s.tagline, { color: colors.text }]}>RIR É O MELHOR REMÉDIO</Text>
      </View>

      <View style={s.hero}>
        <Text style={s.bigEmoji}>😆</Text>
        <View style={[s.bubble, { borderColor: colors.purple, backgroundColor: colors.bg }]}>
          <Text style={[s.bubbleText, { color: colors.text }]}>HA{'\n'}HA!</Text>
        </View>
      </View>

      <View style={s.actions}>
        <Pressable onPress={go} style={[s.btn, { backgroundColor: colors.yellow }]}>
          <Text style={[s.btnText, { color: '#111' }]}>COMEÇAR A RIR</Text>
        </Pressable>
        <Pressable onPress={go} style={[s.btn, { borderWidth: 1, borderColor: colors.text }]}>
          <Text style={[s.btnText, { color: colors.text }]}>ENTRAR</Text>
        </Pressable>

        <View style={s.divider}>
          <View style={[s.line, { backgroundColor: colors.border }]} />
          <Text style={{ color: colors.muted, fontSize: 12, marginHorizontal: 10 }}>ou continue com</Text>
          <View style={[s.line, { backgroundColor: colors.border }]} />
        </View>

        <View style={s.social}>
          <Pressable onPress={go} style={[s.socialBtn, { borderColor: colors.border, backgroundColor: colors.card }]} accessibilityLabel="Google">
            <Text style={{ fontSize: 26, fontWeight: '800', color: '#4285F4' }}>G</Text>
          </Pressable>
          <Pressable onPress={go} style={[s.socialBtn, { borderColor: colors.border, backgroundColor: colors.card }]} accessibilityLabel="Apple">
            <Ionicons name="logo-apple" size={28} color={colors.text} />
          </Pressable>
          <Pressable onPress={go} style={[s.socialBtn, { borderColor: colors.border, backgroundColor: colors.card }]} accessibilityLabel="E-mail">
            <Ionicons name="mail" size={26} color={colors.text} />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: 24 },
  top: { alignItems: 'center', marginTop: 32 },
  tagline: { letterSpacing: 3, fontSize: 13, fontWeight: '600', marginTop: 8 },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  bigEmoji: { fontSize: 150 },
  bubble: { position: 'absolute', top: '18%', right: '8%', width: 76, height: 76, borderRadius: 38, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  bubbleText: { fontWeight: '900', fontSize: 18, textAlign: 'center', lineHeight: 20 },
  actions: { paddingBottom: 24 },
  btn: { height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  btnText: { fontWeight: '700', fontSize: 15, letterSpacing: 0.5 },
  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: 14 },
  line: { flex: 1, height: 1 },
  social: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 8 },
  socialBtn: { width: 64, height: 56, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
