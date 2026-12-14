import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Link, router } from 'expo-router';
import Text from '../components/AppText';

const produtos = [
  { id: 'p1', nome: 'Caderno pontilhado', preco: 29.9 },
  { id: 'p2', nome: 'Caneta esferográfica', preco: 6.5 },
  { id: 'p3', nome: 'Garrafa térmica', preco: 54.9 },
  { id: 'p4', nome: 'Mochila urbana', preco: 129.9 },
  { id: 'p5', nome: 'Estojo organizador', preco: 24.9 },
];

const moeda = (preco: number) => `R$ ${preco.toFixed(2).replace('.', ',')}`;

export default function Produtos() {
  return (
    <View style={styles.container}>
      <Link href="/" asChild>
        <Pressable style={styles.back}><Text style={styles.backText}>←  Início</Text></Pressable>
      </Link>
      <Text style={styles.title}>Produtos</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/produto/confirmar', params: { id: item.id, nome: item.nome, preco: String(item.preco) } })}
            style={({ pressed }) => [styles.product, pressed && styles.pressed]}
          >
            <View style={styles.productIcon}><Text style={styles.iconText}>{['✎', '✒', '◉', '▣', '▤'][index]}</Text></View>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.nome}</Text>
              <Text style={styles.productHint}>Ver detalhes e confirmar</Text>
            </View>
            <View style={styles.priceArea}>
              <Text style={styles.price}>{moeda(item.preco)}</Text>
              <Text style={styles.arrow}>›</Text>
            </View>
          </Pressable>
        )}
      />
      <Text style={styles.footer}>5 ITENS DISPONÍVEIS</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 60, paddingBottom: 24 },
  back: { alignSelf: 'flex-start', paddingVertical: 8, paddingRight: 12, marginBottom: 28 },
  backText: { color: '#2878C8', fontSize: 14, fontWeight: '700' },
  title: { color: '#123B70', fontSize: 38, fontWeight: '800', marginTop: 10, marginBottom: 20 },
  list: { gap: 12, paddingBottom: 16 },
  product: { backgroundColor: '#FFFFFF', borderRadius: 19, padding: 14, flexDirection: 'row', alignItems: 'center', shadowColor: '#183A5A', shadowOpacity: 0.07, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  pressed: { opacity: 0.8 },
  productIcon: { width: 48, height: 48, borderRadius: 15, backgroundColor: '#E5F0FC', alignItems: 'center', justifyContent: 'center' },
  iconText: { color: '#3578B8', fontSize: 23, fontWeight: '700' },
  productInfo: { flex: 1, marginLeft: 13 },
  productName: { color: '#263F5D', fontSize: 14, fontWeight: '700' },
  productHint: { color: '#879BB2', fontSize: 11, marginTop: 5 },
  priceArea: { alignItems: 'flex-end', gap: 5 },
  price: { color: '#2878C8', fontSize: 14, fontWeight: '800' },
  arrow: { color: '#879BB2', fontSize: 20, lineHeight: 20 },
  footer: { marginTop: 'auto', paddingTop: 12, textAlign: 'center', color: '#8A9CB1', letterSpacing: 2, fontSize: 10, fontWeight: '700' },
});
