import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useDoacoes } from '../../../../contexts/DoacoesContext';

export default function DetalhesDoacaoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { buscarDoacao } = useDoacoes();

  const doacao = buscarDoacao(id);

  const formatarValor = (valor: number) => {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  const editar = () => {
    router.push({
      pathname: '/(screens)/doacoes/[id]/editar',
      params: { id },
    });
  };

  const excluir = () => {
    router.push({
      pathname: '/(screens)/doacoes/[id]/excluir',
      params: { id },
    });
  };

  if (!doacao) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Doação não encontrada</Text>

        <Pressable
          style={styles.botao}
          onPress={() => router.replace('/(tabs)/doacoes')}
          accessibilityRole="button"
        >
          <Text style={styles.textoBotao}>
            Voltar para doações
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
    >
      <Text style={styles.titulo}>Detalhes da doação</Text>

      <View style={styles.card}>
        <Text style={styles.descricao}>
          {doacao.descricao}
        </Text>

        <View style={styles.grupo}>
          <Text style={styles.label}>Tipo da doação</Text>
          <Text style={styles.valor}>{doacao.tipo}</Text>
        </View>

        <View style={styles.grupo}>
          <Text style={styles.label}>Doador</Text>
          <Text style={styles.valor}>{doacao.nomeDoador}</Text>
        </View>

        <View style={styles.grupo}>
          <Text style={styles.label}>Beneficiário</Text>
          <Text style={styles.valor}>{doacao.nomeBeneficiario}</Text>
        </View>

        <View style={styles.grupo}>
          <Text style={styles.label}>Data</Text>
          <Text style={styles.valor}>{doacao.data}</Text>
        </View>

        {doacao.tipo === 'Financeira' ? (
          <View style={styles.grupo}>
            <Text style={styles.label}>Valor da doação</Text>
            <Text style={styles.valorDestaque}>
              {formatarValor(doacao.valor)}
            </Text>
          </View>
        ) : (
          <View style={styles.grupo}>
            <Text style={styles.label}>Quantidade</Text>
            <Text style={styles.valorDestaque}>
              {doacao.quantidade} {doacao.unidade}
            </Text>
          </View>
        )}

        <View style={styles.grupo}>
          <Text style={styles.label}>Status</Text>
          <Text style={styles.valor}>{doacao.status}</Text>
        </View>

        {doacao.observacoes ? (
          <View style={styles.grupo}>
            <Text style={styles.label}>Observações</Text>
            <Text style={styles.valor}>
              {doacao.observacoes}
            </Text>
          </View>
        ) : null}

        <View style={styles.grupo}>
          <Text style={styles.label}>Identificador</Text>
          <Text style={styles.identificador}>{doacao.id}</Text>
        </View>
      </View>

      <View style={styles.acoes}>
        <Pressable
          style={[styles.botao, styles.botaoEditar]}
          onPress={editar}
          accessibilityRole="button"
          accessibilityLabel="Editar doação"
        >
          <Text style={styles.textoBotao}>Editar</Text>
        </Pressable>

        <Pressable
          style={[styles.botao, styles.botaoExcluir]}
          onPress={excluir}
          accessibilityRole="button"
          accessibilityLabel="Excluir doação"
        >
          <Text style={styles.textoBotao}>Excluir</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  conteudo: {
    padding: 16,
    paddingBottom: 32,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 18,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    gap: 18,
  },

  descricao: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222222',
  },

  grupo: {
    gap: 5,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666666',
  },

  valor: {
    fontSize: 16,
    color: '#222222',
  },

  valorDestaque: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  identificador: {
    fontSize: 13,
    color: '#777777',
  },

  acoes: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },

  botao: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  botaoEditar: {
    backgroundColor: '#007AFF',
  },

  botaoExcluir: {
    backgroundColor: '#C62828',
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
