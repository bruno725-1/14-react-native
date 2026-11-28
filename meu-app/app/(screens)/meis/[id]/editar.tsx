import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  Pressable,
} from 'react-native';
import { useMeis } from '../../../../contexts/MeisContext';

export default function EditarMeiScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { buscarMei, atualizarMei } = useMeis();
  const mei = buscarMei(id);

  const [cnpj, setCnpj] = useState(mei?.cnpj ?? '');
  const [nomeEmpresa, setNomeEmpresa] = useState(mei?.nomeEmpresa ?? '');
  const [nomeResponsavel, setNomeResponsavel] = useState(
    mei?.nomeResponsavel ?? ''
  );
  const [cpf, setCpf] = useState(mei?.cpf ?? '');
  const [atividadePrincipal, setAtividadePrincipal] = useState(
    mei?.atividadePrincipal ?? ''
  );
  const [telefone, setTelefone] = useState(mei?.telefone ?? '');
  const [email, setEmail] = useState(mei?.email ?? '');
  const [endereco, setEndereco] = useState(mei?.endereco ?? '');
  const [erro, setErro] = useState('');

  function voltarParaDetalhes() {
    router.replace({
      pathname: '/(screens)/meis/[id]',
      params: { id },
    });
  }

  function salvarAlteracoes() {
    if (
      !cnpj.trim() ||
      !nomeEmpresa.trim() ||
      !nomeResponsavel.trim() ||
      !atividadePrincipal.trim() ||
      !telefone.trim() ||
      !email.trim() ||
      !endereco.trim()
    ) {
      setErro('Preencha todos os campos obrigatórios.');
      return;
    }

    if (!/^\d{14}$/.test(cnpj.replace(/\D/g, ''))) {
      setErro('Informe um CNPJ válido com 14 dígitos.');
      return;
    }

    if (cpf.trim() && !/^\d{11}$/.test(cpf.replace(/\D/g, ''))) {
      setErro('Informe um CPF válido com 11 dígitos.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErro('Informe um endereço de e-mail válido.');
      return;
    }

    atualizarMei(id, {
      cnpj: cnpj.trim(),
      nomeEmpresa: nomeEmpresa.trim(),
      nomeResponsavel: nomeResponsavel.trim(),
      cpf: cpf.trim(),
      atividadePrincipal: atividadePrincipal.trim(),
      telefone: telefone.trim(),
      email: email.trim(),
      endereco: endereco.trim(),
    });

    voltarParaDetalhes();
  }

  if (!mei) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>MEI não encontrado</Text>
        <Text style={styles.subtitulo}>
          Não foi possível localizar o cadastro que você deseja editar.
        </Text>

        <Pressable
          style={styles.botaoCancelar}
          onPress={() => router.replace('/(tabs)/meis')}
          accessibilityRole="button"
        >
          <Text style={styles.textoBotaoCancelar}>
            Voltar à listagem
          </Text>
        </Pressable>
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.titulo}>Editar MEI</Text>
        <Text style={styles.subtitulo}>
          Atualize os dados do microempreendedor.
        </Text>

        <Text style={styles.rotulo}>CNPJ *</Text>
        <TextInput
          style={styles.input}
          value={cnpj}
          onChangeText={setCnpj}
          placeholder="00.000.000/0000-00"
          keyboardType="numeric"
          accessibilityLabel="CNPJ, obrigatório"
        />

        <Text style={styles.rotulo}>Nome da empresa *</Text>
        <TextInput
          style={styles.input}
          value={nomeEmpresa}
          onChangeText={setNomeEmpresa}
          placeholder="Nome da empresa"
          accessibilityLabel="Nome da empresa, obrigatório"
        />

        <Text style={styles.rotulo}>Nome do responsável *</Text>
        <TextInput
          style={styles.input}
          value={nomeResponsavel}
          onChangeText={setNomeResponsavel}
          placeholder="Nome completo"
          accessibilityLabel="Nome do responsável, obrigatório"
        />

        <Text style={styles.rotulo}>CPF</Text>
        <TextInput
          style={styles.input}
          value={cpf}
          onChangeText={setCpf}
          placeholder="000.000.000-00"
          keyboardType="numeric"
          accessibilityLabel="CPF do responsável, opcional"
        />

        <Text style={styles.rotulo}>Atividade principal *</Text>
        <TextInput
          style={styles.input}
          value={atividadePrincipal}
          onChangeText={setAtividadePrincipal}
          placeholder="Ex.: Comércio de roupas"
          accessibilityLabel="Atividade principal, obrigatório"
        />

        <Text style={styles.rotulo}>Telefone *</Text>
        <TextInput
          style={styles.input}
          value={telefone}
          onChangeText={setTelefone}
          placeholder="(00) 00000-0000"
          keyboardType="phone-pad"
          accessibilityLabel="Telefone, obrigatório"
        />

        <Text style={styles.rotulo}>E-mail *</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="exemplo@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          accessibilityLabel="E-mail, obrigatório"
        />

        <Text style={styles.rotulo}>Endereço *</Text>
        <TextInput
          style={[styles.input, styles.inputMultilinha]}
          value={endereco}
          onChangeText={setEndereco}
          placeholder="Endereço completo"
          multiline
          accessibilityLabel="Endereço, obrigatório"
        />

        {erro ? (
          <Text
            style={styles.erro}
            accessibilityRole="alert"
            accessibilityLiveRegion="assertive"
          >
            {erro}
          </Text>
        ) : null}

        <Pressable
          style={styles.botaoSalvar}
          onPress={salvarAlteracoes}
          accessibilityRole="button"
        >
          <Text style={styles.textoBotaoSalvar}>
            Salvar alterações
          </Text>
        </Pressable>

        <Pressable
          style={styles.botaoCancelar}
          onPress={voltarParaDetalhes}
          accessibilityRole="button"
        >
          <Text style={styles.textoBotaoCancelar}>Cancelar</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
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
  },
  subtitulo: {
    fontSize: 15,
    color: '#666666',
    marginTop: 6,
    marginBottom: 24,
  },
  rotulo: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  inputMultilinha: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  erro: {
    color: '#B00020',
    fontSize: 14,
    marginTop: 16,
  },
  botaoSalvar: {
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  textoBotaoSalvar: {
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
