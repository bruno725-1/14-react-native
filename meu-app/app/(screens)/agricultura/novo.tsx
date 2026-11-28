import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  View,
} from 'react-native';

import { useAgricultura } from '../../../contexts/AgriculturaContext';

export default function NovoProdutoScreen() {
  const router = useRouter();
  const { adicionarProduto } = useAgricultura();

  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descricao, setDescricao] = useState('');
  const [preco, setPreco] = useState('');
  const [unidade, setUnidade] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [produtor, setProdutor] = useState('');
  const [erro, setErro] = useState('');

  function cadastrarProduto() {
    setErro('');

    if (
      !nome.trim() ||
      !categoria.trim() ||
      !descricao.trim() ||
      !preco.trim() ||
      !unidade.trim() ||
      !quantidade.trim() ||
      !produtor.trim()
    ) {
      setErro('Preencha todos os campos antes de cadastrar.');
      return;
    }

    const precoNumerico = Number(preco.replace(',', '.'));
    const quantidadeNumerica = Number(quantidade.replace(',', '.'));

    if (!Number.isFinite(precoNumerico) || precoNumerico <= 0) {
      setErro('Informe um preço válido e maior que zero.');
      return;
    }

    if (
      !Number.isFinite(quantidadeNumerica) ||
      quantidadeNumerica < 0
    ) {
      setErro('Informe uma quantidade válida, igual ou maior que zero.');
      return;
    }

    adicionarProduto({
      nome: nome.trim(),
      categoria: categoria.trim(),
      descricao: descricao.trim(),
      preco: precoNumerico,
      unidade: unidade.trim(),
      quantidade: quantidadeNumerica,
      produtor: produtor.trim(),
    });

    router.replace('/(tabs)/agricultura');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.titulo}>Cadastrar produto</Text>

        <Text style={styles.subtitulo}>
          Preencha as informações do produto agrícola.
        </Text>

        <View style={styles.campo}>
          <Text style={styles.label}>Nome do produto</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Ex.: Tomate"
            accessibilityLabel="Nome do produto"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Categoria</Text>
          <TextInput
            style={styles.input}
            value={categoria}
            onChangeText={setCategoria}
            placeholder="Ex.: Hortaliças"
            accessibilityLabel="Categoria do produto"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={descricao}
            onChangeText={setDescricao}
            placeholder="Descreva o produto"
            multiline
            textAlignVertical="top"
            accessibilityLabel="Descrição do produto"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Preço (R$)</Text>
          <TextInput
            style={styles.input}
            value={preco}
            onChangeText={setPreco}
            placeholder="Ex.: 5,50"
            keyboardType="decimal-pad"
            accessibilityLabel="Preço em reais"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Unidade de venda</Text>
          <TextInput
            style={styles.input}
            value={unidade}
            onChangeText={setUnidade}
            placeholder="Ex.: kg, unidade, dúzia"
            accessibilityLabel="Unidade de venda"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Quantidade disponível</Text>
          <TextInput
            style={styles.input}
            value={quantidade}
            onChangeText={setQuantidade}
            placeholder="Ex.: 30"
            keyboardType="decimal-pad"
            accessibilityLabel="Quantidade disponível"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Nome do produtor</Text>
          <TextInput
            style={styles.input}
            value={produtor}
            onChangeText={setProdutor}
            placeholder="Nome do produtor rural"
            accessibilityLabel="Nome do produtor"
          />
        </View>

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
          style={styles.botaoCadastrar}
          onPress={cadastrarProduto}
          accessibilityRole="button"
          accessibilityLabel="Cadastrar produto"
        >
          <Text style={styles.textoBotao}>Cadastrar produto</Text>
        </Pressable>

        <Pressable
          style={styles.botaoCancelar}
          onPress={() => router.replace('/(tabs)/agricultura')}
          accessibilityRole="button"
          accessibilityLabel="Cancelar cadastro e voltar"
        >
          <Text style={styles.textoCancelar}>Cancelar</Text>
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
    color: '#555555',
    marginTop: 8,
    marginBottom: 24,
  },
  campo: {
    marginBottom: 18,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#AAAAAA',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#222222',
  },
  textarea: {
    minHeight: 100,
  },
  erro: {
    backgroundColor: '#FDECEC',
    color: '#B00020',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 15,
  },
  botaoCadastrar: {
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoCancelar: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  textoCancelar: {
    color: '#555555',
    fontSize: 16,
    fontWeight: '600',
  },
});
