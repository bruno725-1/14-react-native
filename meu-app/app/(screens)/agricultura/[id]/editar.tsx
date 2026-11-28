import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useAgricultura } from '../../../../contexts/AgriculturaContext';

export default function EditarProdutoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { buscarProduto, atualizarProduto } = useAgricultura();
  const produto = buscarProduto(id);

  const [nome, setNome] = useState(produto?.nome ?? '');
  const [categoria, setCategoria] = useState(produto?.categoria ?? '');
  const [descricao, setDescricao] = useState(produto?.descricao ?? '');
  const [preco, setPreco] = useState(
    produto ? String(produto.preco).replace('.', ',') : ''
  );
  const [unidade, setUnidade] = useState(produto?.unidade ?? '');
  const [quantidade, setQuantidade] = useState(
    produto ? String(produto.quantidade).replace('.', ',') : ''
  );
  const [produtor, setProdutor] = useState(produto?.produtor ?? '');
  const [erro, setErro] = useState('');

  function voltarParaDetalhes() {
    router.replace({
      pathname: '/(screens)/agricultura/[id]',
      params: { id },
    });
  }

  function salvarAlteracoes() {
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
      setErro('Preencha todos os campos antes de salvar.');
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

    atualizarProduto(id, {
      nome: nome.trim(),
      categoria: categoria.trim(),
      descricao: descricao.trim(),
      preco: precoNumerico,
      unidade: unidade.trim(),
      quantidade: quantidadeNumerica,
      produtor: produtor.trim(),
    });

    voltarParaDetalhes();
  }

  if (!produto) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Produto não encontrado</Text>
        <Text style={styles.texto}>
          Não foi possível localizar o produto que você deseja editar.
        </Text>

        <Pressable
          style={styles.botaoCancelar}
          onPress={() => router.replace('/(tabs)/agricultura')}
          accessibilityRole="button"
        >
          <Text style={styles.textoBotaoCancelar}>Voltar</Text>
        </Pressable>
      </View>
    );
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
        <Text style={styles.titulo}>Editar produto</Text>

        <Text style={styles.subtitulo}>
          Altere as informações e salve as modificações.
        </Text>

        <View style={styles.campo}>
          <Text style={styles.label}>Nome do produto</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            accessibilityLabel="Nome do produto"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Categoria</Text>
          <TextInput
            style={styles.input}
            value={categoria}
            onChangeText={setCategoria}
            accessibilityLabel="Categoria do produto"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={descricao}
            onChangeText={setDescricao}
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
            accessibilityLabel="Unidade de venda"
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Quantidade disponível</Text>
          <TextInput
            style={styles.input}
            value={quantidade}
            onChangeText={setQuantidade}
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
          style={styles.botaoSalvar}
          onPress={salvarAlteracoes}
          accessibilityRole="button"
          accessibilityLabel="Salvar alterações"
        >
          <Text style={styles.textoBotao}>Salvar alterações</Text>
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
    marginBottom: 16,
    fontSize: 15,
  },
  botaoSalvar: {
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
  textoBotaoCancelar: {
    color: '#555555',
    fontSize: 16,
    fontWeight: '600',
  },
  texto: {
    fontSize: 16,
    color: '#444444',
    marginTop: 12,
  },
});
