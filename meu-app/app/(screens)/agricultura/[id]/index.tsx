import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useAgricultura } from '../../../../contexts/AgriculturaContext';

export default function DetalhesProdutoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { buscarProduto } = useAgricultura();
  const produto = buscarProduto(id);

  function formatarPreco(preco: number) {
    return preco.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  }

  function abrirEdicao() {
    router.push({
      pathname: '/(screens)/agricultura/[id]/editar',
      params: { id },
    });
  }

  function abrirExclusao() {
    router.push({
      pathname: '/(screens)/agricultura/[id]/excluir',
      params: { id },
    });
  }

  if (!produto) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Produto não encontrado</Text>
        <Text style={styles.descricao}>
          Não foi possível localizar o produto solicitado.
        </Text>

        <Pressable
          style={styles.botaoVoltar}
          onPress={() => router.replace('/(tabs)/agricultura')}
          accessibilityRole="button"
        >
          <Text style={styles.textoBotao}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
    >
      <Text style={styles.titulo}>{produto.nome}</Text>

      <Text style={styles.categoria}>{produto.categoria}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Descrição</Text>
        <Text style={styles.valor}>{produto.descricao}</Text>

        <View style={styles.divisor} />

        <Text style={styles.label}>Preço</Text>
        <Text style={styles.preco}>
          {formatarPreco(produto.preco)} / {produto.unidade}
        </Text>

        <View style={styles.divisor} />

        <Text style={styles.label}>Quantidade disponível</Text>
        <Text style={styles.valor}>
          {produto.quantidade} {produto.unidade}
        </Text>

        <View style={styles.divisor} />

        <Text style={styles.label}>Produtor</Text>
        <Text style={styles.valor}>{produto.produtor}</Text>

        <View style={styles.divisor} />

        <Text style={styles.label}>Identificador</Text>
        <Text style={styles.valor}>{produto.id}</Text>
      </View>

      <Pressable
        style={styles.botaoEditar}
        onPress={abrirEdicao}
        accessibilityRole="button"
        accessibilityLabel={`Editar ${produto.nome}`}
      >
        <Text style={styles.textoBotao}>Editar produto</Text>
      </Pressable>

      <Pressable
        style={styles.botaoExcluir}
        onPress={abrirExclusao}
        accessibilityRole="button"
        accessibilityLabel={`Excluir ${produto.nome}`}
      >
        <Text style={styles.textoBotao}>Excluir produto</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  conteudo: {
    padding: 20,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222222',
  },
  categoria: {
    fontSize: 16,
    color: '#555555',
    marginTop: 6,
    marginBottom: 20,
  },
  descricao: {
    fontSize: 16,
    color: '#444444',
    marginTop: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555555',
    marginBottom: 6,
  },
  valor: {
    fontSize: 17,
    color: '#222222',
  },
  preco: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  divisor: {
    height: 1,
    backgroundColor: '#DDDDDD',
    marginVertical: 16,
  },
  botaoEditar: {
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  botaoExcluir: {
    backgroundColor: '#B00020',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoVoltar: {
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
