import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useDoacoes } from '../../../../contexts/DoacoesContext';

export default function ExcluirDoacaoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { buscarDoacao, removerDoacao } = useDoacoes();

  const doacao = buscarDoacao(id);

  const voltarParaDetalhes = () => {
    router.replace({
      pathname: '/(screens)/doacoes/[id]',
      params: { id },
    });
  };

  const excluir = () => {
    removerDoacao(id);
    router.replace('/(tabs)/doacoes');
  };

  if (!doacao) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>
          Doação não encontrada
        </Text>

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
    <View style={styles.container}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>
          Excluir doação
        </Text>

        <Text style={styles.aviso}>
          Tem certeza de que deseja excluir esta doação?
        </Text>

        <View style={styles.card}>
          <Text style={styles.descricao}>
            {doacao.descricao}
          </Text>

          <View style={styles.grupo}>
            <Text style={styles.label}>Tipo</Text>
            <Text style={styles.valor}>{doacao.tipo}</Text>
          </View>

          <View style={styles.grupo}>
            <Text style={styles.label}>Doador</Text>
            <Text style={styles.valor}>
              {doacao.nomeDoador}
            </Text>
          </View>

          <View style={styles.grupo}>
            <Text style={styles.label}>Beneficiário</Text>
            <Text style={styles.valor}>
              {doacao.nomeBeneficiario}
            </Text>
          </View>

          {doacao.tipo === 'Financeira' ? (
            <View style={styles.grupo}>
              <Text style={styles.label}>Valor</Text>
              <Text style={styles.valor}>
                {doacao.valor.toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}
              </Text>
            </View>
          ) : (
            <View style={styles.grupo}>
              <Text style={styles.label}>Quantidade</Text>
              <Text style={styles.valor}>
                {doacao.quantidade} {doacao.unidade}
              </Text>
            </View>
          )}

          <View style={styles.grupo}>
            <Text style={styles.label}>Status</Text>
            <Text style={styles.valor}>
              {doacao.status}
            </Text>
          </View>
        </View>

        <Text style={styles.alerta}>
          Atenção: esta operação não poderá ser desfeita.
        </Text>

        <View style={styles.acoes}>
          <Pressable
            style={[styles.botao, styles.botaoCancelar]}
            onPress={voltarParaDetalhes}
            accessibilityRole="button"
            accessibilityLabel="Cancelar exclusão"
          >
            <Text style={styles.textoBotao}>
              Cancelar
            </Text>
          </Pressable>

          <Pressable
            style={[styles.botao, styles.botaoExcluir]}
            onPress={excluir}
            accessibilityRole="button"
            accessibilityLabel="Confirmar exclusão da doação"
          >
            <Text style={styles.textoBotao}>
              Excluir doação
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
  },

  conteudo: {
    flex: 1,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 16,
  },

  aviso: {
    fontSize: 16,
    color: '#444444',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 18,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    gap: 16,
  },

  descricao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222222',
  },

  grupo: {
    gap: 4,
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

  alerta: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#B71C1C',
    marginTop: 20,
    marginBottom: 20,
  },

  acoes: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },

  botao: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  botaoCancelar: {
    backgroundColor: '#777777',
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
