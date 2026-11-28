import { useRouter } from 'expo-router';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAgricultura } from '../../contexts/AgriculturaContext';
import type { ProdutoAgricola } from '../../contexts/AgriculturaContext';

export default function AgriculturaScreen() {
  const router = useRouter();
  const { produtos } = useAgricultura();

  function abrirDetalhes(produto: ProdutoAgricola) {
    router.push({
      pathname: '/(screens)/agricultura/[id]',
      params: { id: produto.id },
    });
  }

  function abrirCadastro() {
    router.push('/(screens)/agricultura/novo');
  }

  function formatarPreco(preco: number) {
    return preco.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  }

  function renderizarProduto({ item }: { item: ProdutoAgricola }) {
    return (
      <Pressable
        style={styles.card}
        onPress={() => abrirDetalhes(item)}
        accessibilityRole="button"
        accessibilityLabel={`${item.nome}. Categoria: ${item.categoria}. Preço: ${formatarPreco(item.preco)} por ${item.unidade}. Quantidade disponível: ${item.quantidade}. Produtor: ${item.produtor}.`}
        accessibilityHint="Abre os detalhes deste produto"
      >
        <View style={styles.cardCabecalho}>
          <Text style={styles.nomeProduto}>{item.nome}</Text>
          <Ionicons name="chevron-forward" size={22} color="#555" />
        </View>

        <Text style={styles.categoria}>{item.categoria}</Text>

        <Text style={styles.preco}>
          {formatarPreco(item.preco)} / {item.unidade}
        </Text>

        <Text style={styles.informacao}>
          Quantidade disponível: {item.quantidade}
        </Text>

        <Text style={styles.informacao}>
          Produtor: {item.produtor}
        </Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <View>
          <Text style={styles.titulo}>Agricultura familiar</Text>
          <Text style={styles.subtitulo}>
            {produtos.length} produto(s) cadastrado(s)
          </Text>
        </View>

        <Pressable
          style={styles.botaoAdicionar}
          onPress={abrirCadastro}
          accessibilityRole="button"
          accessibilityLabel="Cadastrar novo produto"
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
          <Text style={styles.textoBotao}>Novo produto</Text>
        </Pressable>
      </View>

      <FlatList
        data={produtos}
        renderItem={renderizarProduto}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Ionicons
              name="leaf-outline"
              size={48}
              color="#777777"
            />
            <Text style={styles.textoVazio}>
              Nenhum produto cadastrado.
            </Text>
            <Text style={styles.subtextoVazio}>
              Utilize o botão Novo produto para começar.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  cabecalho: {
    padding: 20,
    gap: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  subtitulo: {
    fontSize: 15,
    color: '#555555',
    marginTop: 4,
  },
  botaoAdicionar: {
    backgroundColor: '#2E7D32',
    padding: 14,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  lista: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  cardCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nomeProduto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    flex: 1,
  },
  categoria: {
    color: '#555555',
    marginTop: 6,
    fontSize: 14,
  },
  preco: {
    color: '#2E7D32',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 12,
  },
  informacao: {
    color: '#444444',
    fontSize: 14,
    marginTop: 6,
  },
  vazio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  textoVazio: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 12,
    textAlign: 'center',
  },
  subtextoVazio: {
    fontSize: 14,
    color: '#666666',
    marginTop: 8,
    textAlign: 'center',
  },
});
