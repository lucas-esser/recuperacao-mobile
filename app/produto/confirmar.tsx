import { Link, router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ConfirmarProduto() {
  const { id, nome, preco } = useLocalSearchParams<{ id: string; nome: string; preco: string }>();
  const precoNumero = Number(preco);
  const precoFormatado = Number.isFinite(precoNumero) ? `R$ ${precoNumero.toFixed(2).replace('.', ',')}` : 'Preço indisponível';

  return (
    <View style={styles.container}>
      <Link href="/produtos" asChild>
        <Pressable style={styles.back}><Text style={styles.backText}>←  Produtos</Text></Pressable>
      </Link>
      <View style={styles.content}>
        <View style={styles.check}><Text style={styles.checkText}>✓</Text></View>
        <Text style={styles.eyebrow}>QUASE LÁ</Text>
        <Text style={styles.title}>Confirmar produto</Text>
        <Text style={styles.subtitle}>Confira os detalhes antes de continuar.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>PRODUTO</Text>
          <Text style={styles.name}>{nome || 'Produto'}</Text>
          <View style={styles.divider} />
          <View style={styles.details}>
            <Text style={styles.label}>PREÇO</Text>
            <Text style={styles.price}>{precoFormatado}</Text>
          </View>
          <Text style={styles.id}>Código: {id || '—'}</Text>
        </View>

        <Pressable onPress={() => router.replace('/produtos')} style={({ pressed }) => [styles.confirm, pressed && styles.pressed]}>
          <Text style={styles.confirmText}>Confirmar</Text>
        </Pressable>
        <Pressable onPress={() => router.replace('/produtos')} style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 60, paddingBottom: 24 },
  back: { alignSelf: 'flex-start', paddingVertical: 8, paddingRight: 12 },
  backText: { color: '#287A50', fontSize: 14, fontWeight: '700' },
  content: { flex: 1, justifyContent: 'center' },
  check: { width: 54, height: 54, borderRadius: 18, backgroundColor: '#E5F1E5', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  checkText: { color: '#287A50', fontSize: 26, fontWeight: '800' },
  eyebrow: { color: '#738276', fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  title: { color: '#183A2B', fontSize: 30, fontWeight: '800', marginTop: 10 },
  subtitle: { color: '#758078', fontSize: 14, lineHeight: 21, marginTop: 6, marginBottom: 25 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 22, padding: 22, marginBottom: 20, shadowColor: '#183A2B', shadowOpacity: 0.06, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 2 },
  label: { color: '#91A096', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  name: { color: '#263A2D', fontSize: 19, fontWeight: '700', marginTop: 8 },
  divider: { height: 1, backgroundColor: '#EEF1ED', marginVertical: 18 },
  details: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  price: { color: '#287A50', fontSize: 18, fontWeight: '800' },
  id: { color: '#A1AAA3', fontSize: 11, marginTop: 16 },
  confirm: { backgroundColor: '#287A50', borderRadius: 14, alignItems: 'center', paddingVertical: 16 },
  confirmText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  cancel: { borderRadius: 14, alignItems: 'center', paddingVertical: 15, marginTop: 8 },
  cancelText: { color: '#758078', fontWeight: '700', fontSize: 14 },
  pressed: { opacity: 0.8 },
});
