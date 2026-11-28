import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useAgricultura } from '../../../../contexts/AgriculturaContext';

export default function ExcluirProdutoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { buscarProduto, removerProduto } = useAgricultura();
  const produto = buscarProduto(id);

  function confirmarExclusao() {
    removerProduto(id);
    router.replace('/(tabs)/agricultura');
  }

  function cancelarExclusao() {
    router.replace({
      pathname: '/(screens)/agricultura/[id]',
      params: { id },
    });
  }

  if (!produto) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Produto não encontrado</Text>

        <Text style={styles.descricao}>
          Não foi possível localizar o produto que você deseja excluir.
        </Text>

        <Pressable
          style={styles.botaoCancelar}
          onPress={() => router.replace('/(tabs)/agricultura')}
          accessibilityRole="button"
        >
          <Text style={styles.textoBotaoCancelar}>Voltar à listagem</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Excluir produto</Text>

        <Text style={styles.aviso}>
          Tem certeza de que deseja excluir este produto?
        </Text>

        <Text style={styles.nomeProduto}>{produto.nome}</Text>

        <Text style={styles.categoria}>
          Categoria: {produto.categoria}
        </Text>

        <Text style={styles.produtor}>
          Produtor: {produto.produtor}
        </Text>

        <Text style={styles.descricao}>
          Esta operação removerá permanentemente o produto da listagem.
          Essa ação não poderá ser desfeita.
        </Text>
      </View>

      <Pressable
        style={styles.botaoExcluir}
        onPress={confirmarExclusao}
        accessibilityRole="button"
        accessibilityLabel={`Confirmar exclusão de ${produto.nome}`}
      >
        <Text style={styles.textoBotao}>
          Confirmar exclusão
        </Text>
      </Pressable>

      <Pressable
        style={styles.botaoCancelar}
        onPress={cancelarExclusao}
        accessibilityRole="button"
        accessibilityLabel="Cancelar exclusão e voltar aos detalhes"
      >
        <Text style={styles.textoBotaoCancelar}>
          Cancelar
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    marginBottom: 24,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  aviso: {
    fontSize: 17,
    color: '#333333',
    marginTop: 20,
    marginBottom: 16,
  },
  nomeProduto: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#B00020',
  },
  categoria: {
    fontSize: 15,
    color: '#555555',
    marginTop: 8,
  },
  produtor: {
    fontSize: 15,
    color: '#555555',
    marginTop: 8,
  },
  descricao: {
    fontSize: 15,
    color: '#555555',
    marginTop: 16,
    lineHeight: 22,
  },
  botaoExcluir: {
    backgroundColor: '#B00020',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoCancelar: {
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  textoBotaoCancelar: {
    color: '#555555',
    fontSize: 16,
    fontWeight: '600',
  },
});
