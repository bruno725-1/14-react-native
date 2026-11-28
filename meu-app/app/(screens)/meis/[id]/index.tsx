import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useMeis } from '../../../../contexts/MeisContext';

export default function DetalhesMeiScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { buscarMei } = useMeis();
  const mei = buscarMei(id);

  function abrirEdicao() {
    router.push({
      pathname: '/(screens)/meis/[id]/editar',
      params: { id },
    });
  }

  function abrirExclusao() {
    router.push({
      pathname: '/(screens)/meis/[id]/excluir',
      params: { id },
    });
  }

  if (!mei) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>MEI não encontrado</Text>
        <Text style={styles.descricao}>
          Não foi possível localizar o cadastro solicitado.
        </Text>

        <Pressable
          style={styles.botaoVoltar}
          onPress={() => router.replace('/(tabs)/meis')}
          accessibilityRole="button"
        >
          <Text style={styles.textoBotaoVoltar}>
            Voltar à listagem
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>Detalhes do MEI</Text>

      <View style={styles.card}>
        <Text style={styles.nomeEmpresa}>{mei.nomeEmpresa}</Text>

        <Text style={styles.rotulo}>CNPJ</Text>
        <Text style={styles.valor}>{mei.cnpj}</Text>

        <Text style={styles.rotulo}>Nome do responsável</Text>
        <Text style={styles.valor}>{mei.nomeResponsavel}</Text>

        <Text style={styles.rotulo}>CPF</Text>
        <Text style={styles.valor}>
          {mei.cpf || 'Não informado'}
        </Text>

        <Text style={styles.rotulo}>Atividade principal</Text>
        <Text style={styles.valor}>{mei.atividadePrincipal}</Text>

        <Text style={styles.rotulo}>Telefone</Text>
        <Text style={styles.valor}>{mei.telefone}</Text>

        <Text style={styles.rotulo}>E-mail</Text>
        <Text style={styles.valor}>{mei.email}</Text>

        <Text style={styles.rotulo}>Endereço</Text>
        <Text style={styles.valor}>{mei.endereco}</Text>

        <Text style={styles.rotulo}>Identificador</Text>
        <Text style={styles.valor}>{mei.id}</Text>
      </View>

      <Pressable
        style={styles.botaoEditar}
        onPress={abrirEdicao}
        accessibilityRole="button"
        accessibilityLabel={`Editar cadastro de ${mei.nomeEmpresa}`}
      >
        <Text style={styles.textoBotao}>Editar MEI</Text>
      </Pressable>

      <Pressable
        style={styles.botaoExcluir}
        onPress={abrirExclusao}
        accessibilityRole="button"
        accessibilityLabel={`Excluir cadastro de ${mei.nomeEmpresa}`}
      >
        <Text style={styles.textoBotao}>Excluir MEI</Text>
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    marginBottom: 24,
  },
  nomeEmpresa: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 16,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: '600',
    color: '#777777',
    marginTop: 14,
  },
  valor: {
    fontSize: 16,
    color: '#333333',
    marginTop: 4,
  },
  descricao: {
    fontSize: 15,
    color: '#555555',
    marginTop: 12,
    lineHeight: 22,
  },
  botaoEditar: {
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoExcluir: {
    backgroundColor: '#B00020',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoVoltar: {
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  textoBotaoVoltar: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
