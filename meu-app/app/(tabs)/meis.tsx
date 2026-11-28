import { useRouter } from 'expo-router';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useMeis, Mei } from '../../contexts/MeisContext';

export default function MeisScreen() {
  const router = useRouter();
  const { meis } = useMeis();

  function abrirDetalhes(mei: Mei) {
    router.push({
      pathname: '/(screens)/meis/[id]',
      params: { id: mei.id },
    });
  }

  function abrirCadastro() {
    router.push('/(screens)/meis/novo');
  }

  function renderizarMei({ item }: { item: Mei }) {
    return (
      <Pressable
        style={styles.card}
        onPress={() => abrirDetalhes(item)}
        accessibilityRole="button"
        accessibilityLabel={`${item.nomeEmpresa}, CNPJ ${item.cnpj}, responsável ${item.nomeResponsavel}`}
        accessibilityHint="Abre os detalhes do MEI"
      >
        <Text style={styles.nomeEmpresa}>
          {item.nomeEmpresa}
        </Text>

        <Text style={styles.informacao}>
          CNPJ: {item.cnpj}
        </Text>

        <Text style={styles.informacao}>
          Responsável: {item.nomeResponsavel}
        </Text>

        <Text style={styles.informacao}>
          Atividade: {item.atividadePrincipal}
        </Text>
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>Microempreendedores individuais</Text>
        <Text style={styles.subtitulo}>
          Gerencie os MEIs cadastrados
        </Text>
      </View>

      <FlatList
        data={meis}
        keyExtractor={(item) => item.id}
        renderItem={renderizarMei}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhum MEI cadastrado. Utilize o botão Novo MEI para começar.
          </Text>
        }
      />

      <Pressable
        style={styles.botaoAdicionar}
        onPress={abrirCadastro}
        accessibilityRole="button"
        accessibilityLabel="Cadastrar novo MEI"
      >
        <Ionicons name="add" size={22} color="#FFFFFF" />
        <Text style={styles.textoBotao}>Novo MEI</Text>
      </Pressable>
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  subtitulo: {
    fontSize: 15,
    color: '#666666',
    marginTop: 6,
  },
  lista: {
    flexGrow: 1,
    paddingBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    marginBottom: 12,
  },
  nomeEmpresa: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 10,
  },
  informacao: {
    fontSize: 15,
    color: '#555555',
    marginTop: 5,
  },
  vazio: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginTop: 40,
    lineHeight: 24,
  },
  botaoAdicionar: {
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
