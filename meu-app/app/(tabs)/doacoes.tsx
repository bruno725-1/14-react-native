import { useRouter } from 'expo-router';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useDoacoes, type Doacao } from '../../contexts/DoacoesContext';

const formatarValor = (valor: number) => {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

export default function DoacoesScreen() {
  const router = useRouter();
  const { doacoes } = useDoacoes();

  const abrirDetalhes = (doacao: Doacao) => {
    router.push({
      pathname: '/(screens)/doacoes/[id]',
      params: { id: doacao.id },
    });
  };

  const renderizarDoacao = ({ item }: { item: Doacao }) => (
    <Pressable
      style={styles.card}
      onPress={() => abrirDetalhes(item)}
      accessibilityRole="button"
      accessibilityLabel={`Doação ${item.descricao}. Tipo: ${item.tipo}. Doador: ${item.nomeDoador}. Beneficiário: ${item.nomeBeneficiario}. Status: ${item.status}.`}
      accessibilityHint="Abre os detalhes desta doação"
    >
      <View style={styles.cardCabecalho}>
        <Text style={styles.descricao}>{item.descricao}</Text>

        <Text
          style={[
            styles.status,
            item.status === 'Concluída' && styles.statusConcluida,
            item.status === 'Cancelada' && styles.statusCancelada,
          ]}
        >
          {item.status}
        </Text>
      </View>

      <Text style={styles.tipo}>
        Tipo: {item.tipo}
      </Text>

      <Text style={styles.info}>
        Doador: {item.nomeDoador}
      </Text>

      <Text style={styles.info}>
        Beneficiário: {item.nomeBeneficiario}
      </Text>

      <Text style={styles.info}>
        Data: {item.data}
      </Text>

      {item.tipo === 'Financeira' ? (
        <Text style={styles.destaque}>
          Valor: {formatarValor(item.valor)}
        </Text>
      ) : (
        <Text style={styles.destaque}>
          Quantidade: {item.quantidade} {item.unidade}
        </Text>
      )}

      <Text style={styles.verDetalhes}>
        Toque para ver os detalhes
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Doações</Text>

        <Text style={styles.subtitulo}>
          Gerencie as doações financeiras e materiais.
        </Text>
      </View>

      <Pressable
        style={styles.botaoAdicionar}
        onPress={() => router.push('/(screens)/doacoes/novo')}
        accessibilityRole="button"
        accessibilityLabel="Cadastrar nova doação"
      >
        <Ionicons name="add-circle-outline" size={22} color="#FFFFFF" />
        <Text style={styles.textoBotao}>
          Nova doação
        </Text>
      </Pressable>

      {doacoes.length === 0 ? (
        <View style={styles.vazio}>
          <Ionicons
            name="heart-outline"
            size={52}
            color="#777777"
          />

          <Text style={styles.textoVazio}>
            Nenhuma doação cadastrada.
          </Text>

          <Text style={styles.textoVazioSecundario}>
            Utilize o botão Nova doação para começar.
          </Text>
        </View>
      ) : (
        <FlatList
          data={doacoes}
          keyExtractor={(item) => item.id}
          renderItem={renderizarDoacao}
          contentContainerStyle={styles.lista}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
  },

  cabecalho: {
    marginBottom: 20,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222222',
  },

  subtitulo: {
    fontSize: 15,
    color: '#666666',
    marginTop: 5,
  },

  botaoAdicionar: {
    backgroundColor: '#2E7D32',
    padding: 14,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  lista: {
    paddingBottom: 20,
    gap: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    gap: 8,
  },

  cardCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },

  descricao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    flex: 1,
  },

  status: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#8A6100',
    backgroundColor: '#FFF0C2',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },

  statusConcluida: {
    color: '#1B5E20',
    backgroundColor: '#DFF2E1',
  },

  statusCancelada: {
    color: '#B71C1C',
    backgroundColor: '#FDE0E0',
  },

  tipo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  info: {
    fontSize: 14,
    color: '#444444',
  },

  destaque: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 4,
  },

  verDetalhes: {
    fontSize: 13,
    color: '#007AFF',
    marginTop: 5,
  },

  vazio: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  textoVazio: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#444444',
    textAlign: 'center',
  },

  textoVazioSecundario: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
  },
});
