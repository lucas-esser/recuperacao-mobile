import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, router } from 'expo-router';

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
      <Text style={styles.eyebrow}>NOSSA LOJA</Text>
      <Text style={styles.title}>Produtos</Text>
      <Text style={styles.subtitle}>Toque em um produto para continuar.</Text>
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
  backText: { color: '#287A50', fontSize: 14, fontWeight: '700' },
  eyebrow: { color: '#738276', fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  title: { color: '#183A2B', fontSize: 38, fontWeight: '800', marginTop: 10 },
  subtitle: { color: '#758078', fontSize: 15, marginTop: 6, marginBottom: 20 },
  list: { gap: 12, paddingBottom: 16 },
  product: { backgroundColor: '#FFFFFF', borderRadius: 19, padding: 14, flexDirection: 'row', alignItems: 'center', shadowColor: '#183A2B', shadowOpacity: 0.05, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  pressed: { opacity: 0.8 },
  productIcon: { width: 48, height: 48, borderRadius: 15, backgroundColor: '#EAF2E9', alignItems: 'center', justifyContent: 'center' },
  iconText: { color: '#39704C', fontSize: 23, fontWeight: '700' },
  productInfo: { flex: 1, marginLeft: 13 },
  productName: { color: '#263A2D', fontSize: 14, fontWeight: '700' },
  productHint: { color: '#98A199', fontSize: 11, marginTop: 5 },
  priceArea: { alignItems: 'flex-end', gap: 5 },
  price: { color: '#287A50', fontSize: 14, fontWeight: '800' },
  arrow: { color: '#93A197', fontSize: 20, lineHeight: 20 },
  footer: { marginTop: 'auto', paddingTop: 12, textAlign: 'center', color: '#A0AAA2', letterSpacing: 2, fontSize: 10, fontWeight: '700' },
});
