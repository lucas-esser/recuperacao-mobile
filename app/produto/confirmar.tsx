import { Link, router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import Text from '../../components/AppText';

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
        <Text style={styles.title}>Confirmar produto</Text>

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
  backText: { color: '#2878C8', fontSize: 14, fontWeight: '700' },
  content: { flex: 1, justifyContent: 'center' },
  check: { width: 54, height: 54, borderRadius: 18, backgroundColor: '#E3EFFB', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  checkText: { color: '#2878C8', fontSize: 26, fontWeight: '800' },
  title: { color: '#123B70', fontSize: 30, fontWeight: '800', marginTop: 10, marginBottom: 25 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 22, padding: 22, marginBottom: 20, shadowColor: '#183A5A', shadowOpacity: 0.07, shadowRadius: 16, shadowOffset: { width: 0, height: 6 }, elevation: 2 },
  label: { color: '#8297B0', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  name: { color: '#263F5D', fontSize: 19, fontWeight: '700', marginTop: 8 },
  divider: { height: 1, backgroundColor: '#E5EDF7', marginVertical: 18 },
  details: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  price: { color: '#2878C8', fontSize: 18, fontWeight: '800' },
  id: { color: '#879BB2', fontSize: 11, marginTop: 16 },
  confirm: { backgroundColor: '#2878C8', borderRadius: 14, alignItems: 'center', paddingVertical: 16 },
  confirmText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  cancel: { borderRadius: 14, alignItems: 'center', paddingVertical: 15, marginTop: 8 },
  cancelText: { color: '#7188A3', fontWeight: '700', fontSize: 14 },
  pressed: { opacity: 0.8 },
});
