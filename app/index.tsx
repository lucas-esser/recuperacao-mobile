import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

const frutas = [
  { id: '1', nome: 'Maçã' },
  { id: '2', nome: 'Banana' },
  { id: '3', nome: 'Laranja' },
  { id: '4', nome: 'Morango' },
  { id: '5', nome: 'Uva' },
];

export default function Inicio() {
  const [mensagemVisivel, setMensagemVisivel] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>ATIVIDADE • REACT NATIVE</Text>
      <Text style={styles.title}>Olá! 👋</Text>
      <Text style={styles.subtitle}>Pratique interação, listas e navegação.</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Uma mensagem para você</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setMensagemVisivel((visivel) => !visivel)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>{mensagemVisivel ? 'Ocultar mensagem' : 'Mostrar mensagem'}</Text>
        </Pressable>
        {mensagemVisivel && <Text style={styles.message}>Bem-vindo ao aplicativo!</Text>}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Frutas</Text>
        <FlatList
          data={frutas}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item, index }) => (
            <View style={styles.listRow}>
              <Text style={styles.index}>{String(index + 1).padStart(2, '0')}</Text>
              <Text style={styles.rowText}>{item.nome}</Text>
              <Text style={styles.fruitIcon}>●</Text>
            </View>
          )}
        />
      </View>

      <Link href="/produtos" asChild>
        <Pressable style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
          <Text style={styles.secondaryButtonText}>Explorar produtos <Text>→</Text></Text>
        </Pressable>
      </Link>
      <Text style={styles.footer}>FEITO COM EXPO</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 64, paddingBottom: 28 },
  eyebrow: { color: '#738276', fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  title: { color: '#183A2B', fontSize: 38, fontWeight: '800', marginTop: 10 },
  subtitle: { color: '#758078', fontSize: 15, marginTop: 6, marginBottom: 24 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 22, padding: 20, marginBottom: 16, shadowColor: '#183A2B', shadowOpacity: 0.06, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 2 },
  sectionTitle: { color: '#183A2B', fontSize: 17, fontWeight: '700', marginBottom: 14 },
  button: { backgroundColor: '#287A50', borderRadius: 13, alignItems: 'center', paddingVertical: 14 },
  pressed: { opacity: 0.82 },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  message: { color: '#287A50', fontWeight: '700', textAlign: 'center', marginTop: 14, fontSize: 15 },
  listRow: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#EEF1ED', paddingVertical: 12 },
  index: { width: 36, color: '#95A198', fontSize: 12, fontWeight: '700' },
  rowText: { flex: 1, color: '#314238', fontSize: 15, fontWeight: '600' },
  fruitIcon: { color: '#7CAF69', fontSize: 14 },
  secondaryButton: { backgroundColor: '#E7F0E7', borderRadius: 15, alignItems: 'center', paddingVertical: 16, marginTop: 2 },
  secondaryButtonText: { color: '#24583C', fontWeight: '700', fontSize: 15 },
  footer: { marginTop: 'auto', paddingTop: 20, textAlign: 'center', color: '#A0AAA2', letterSpacing: 2, fontSize: 10, fontWeight: '700' },
});
