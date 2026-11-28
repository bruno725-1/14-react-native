import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  useDoacoes,
  type TipoDoacao,
  type StatusDoacao,
} from '../../../../contexts/DoacoesContext';

export default function EditarDoacaoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { buscarDoacao, atualizarDoacao } = useDoacoes();

  const doacao = buscarDoacao(id);

  const [tipo, setTipo] = useState<TipoDoacao>(
    doacao?.tipo ?? 'Financeira'
  );
  const [descricao, setDescricao] = useState(
    doacao?.descricao ?? ''
  );
  const [nomeDoador, setNomeDoador] = useState(
    doacao?.nomeDoador ?? ''
  );
  const [nomeBeneficiario, setNomeBeneficiario] = useState(
    doacao?.nomeBeneficiario ?? ''
  );
  const [data, setData] = useState(doacao?.data ?? '');
  const [valor, setValor] = useState(
    doacao?.valor ? String(doacao.valor).replace('.', ',') : ''
  );
  const [quantidade, setQuantidade] = useState(
    doacao?.quantidade ? String(doacao.quantidade).replace('.', ',') : ''
  );
  const [unidade, setUnidade] = useState(
    doacao?.unidade ?? ''
  );
  const [status, setStatus] = useState<StatusDoacao>(
    doacao?.status ?? 'Pendente'
  );
  const [observacoes, setObservacoes] = useState(
    doacao?.observacoes ?? ''
  );

  const [erro, setErro] = useState('');

  const voltarParaDetalhes = () => {
    router.replace({
      pathname: '/(screens)/doacoes/[id]',
      params: { id },
    });
  };

  const selecionarTipo = (novoTipo: TipoDoacao) => {
    setTipo(novoTipo);
    setErro('');
  };

  const salvar = () => {
    if (
      !descricao.trim() ||
      !nomeDoador.trim() ||
      !nomeBeneficiario.trim() ||
      !data.trim()
    ) {
      setErro('Preencha todos os campos obrigatórios.');
      return;
    }

    const dataValida = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(data);

    if (!dataValida) {
      setErro('Informe a data no formato DD/MM/AAAA.');
      return;
    }

    const dia = Number(dataValida[1]);
    const mes = Number(dataValida[2]);
    const ano = Number(dataValida[3]);

    const dataVerificada = new Date(ano, mes - 1, dia);

    if (
      dataVerificada.getFullYear() !== ano ||
      dataVerificada.getMonth() !== mes - 1 ||
      dataVerificada.getDate() !== dia
    ) {
      setErro('Informe uma data válida.');
      return;
    }

    let valorNumerico = 0;
    let quantidadeNumerica = 0;
    let unidadeFinal = '';

    if (tipo === 'Financeira') {
      valorNumerico = Number(
        valor.replace(/\./g, '').replace(',', '.')
      );

      if (
        !valor.trim() ||
        !Number.isFinite(valorNumerico) ||
        valorNumerico <= 0
      ) {
        setErro('Informe um valor financeiro maior que zero.');
        return;
      }
    } else {
      quantidadeNumerica = Number(
        quantidade.replace(',', '.')
      );

      if (
        !quantidade.trim() ||
        !Number.isFinite(quantidadeNumerica) ||
        quantidadeNumerica <= 0
      ) {
        setErro('Informe uma quantidade maior que zero.');
        return;
      }

      if (!unidade.trim()) {
        setErro('Informe a unidade da doação material.');
        return;
      }

      unidadeFinal = unidade.trim();
    }

    atualizarDoacao(id, {
      tipo,
      descricao: descricao.trim(),
      nomeDoador: nomeDoador.trim(),
      nomeBeneficiario: nomeBeneficiario.trim(),
      data,
      valor: valorNumerico,
      quantidade: quantidadeNumerica,
      unidade: unidadeFinal,
      status,
      observacoes: observacoes.trim(),
    });

    voltarParaDetalhes();
  };

  const campo = (
    rotulo: string,
    valorCampo: string,
    alterarValor: (texto: string) => void,
    placeholder: string,
    opcoes: {
      teclado?: 'default' | 'numeric' | 'decimal-pad';
      obrigatorio?: boolean;
      multiline?: boolean;
    } = {}
  ) => (
    <View style={styles.grupo}>
      <Text style={styles.label} accessible={false}>
        {rotulo}
        {opcoes.obrigatorio ? ' (obrigatório)' : ''}
      </Text>

      <TextInput
        style={[
          styles.input,
          opcoes.multiline && styles.inputMultiline,
        ]}
        value={valorCampo}
        onChangeText={alterarValor}
        placeholder={placeholder}
        keyboardType={opcoes.teclado ?? 'default'}
        multiline={opcoes.multiline}
        accessibilityLabel={`${rotulo}${opcoes.obrigatorio ? ', obrigatório' : ''}`}
        accessibilityHint={
          opcoes.obrigatorio
            ? 'Campo obrigatório'
            : 'Campo opcional'
        }
      />
    </View>
  );

  const opcao = <T extends string>(
    rotulo: string,
    valorOpcao: T,
    selecionado: T,
    selecionar: (valor: T) => void
  ) => {
    const estaSelecionada = selecionado === valorOpcao;

    return (
      <Pressable
        key={valorOpcao}
        style={[
          styles.opcao,
          estaSelecionada && styles.opcaoSelecionada,
        ]}
        onPress={() => selecionar(valorOpcao)}
        accessibilityRole="radio"
        accessibilityState={{ checked: estaSelecionada }}
        accessibilityLabel={rotulo}
      >
        <Text accessible={false} style={styles.indicador}>
          {estaSelecionada ? '◉' : '○'}
        </Text>

        <Text
          style={[
            styles.textoOpcao,
            estaSelecionada && styles.textoOpcaoSelecionada,
          ]}
        >
          {rotulo}
        </Text>
      </Pressable>
    );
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
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titulo}>Editar doação</Text>

      <Text style={styles.subtitulo}>
        Altere os dados da doação cadastrada.
      </Text>

      <View
        style={styles.grupo}
        accessibilityRole="radiogroup"
        accessibilityLabel="Tipo da doação"
      >
        <Text style={styles.label} accessible={false}>
          Tipo da doação (obrigatório)
        </Text>

        <View style={styles.opcoes}>
          {opcao('Financeira', 'Financeira', tipo, selecionarTipo)}
          {opcao('Material', 'Material', tipo, selecionarTipo)}
        </View>
      </View>

      {campo(
        'Descrição',
        descricao,
        setDescricao,
        'Descrição da doação',
        { obrigatorio: true }
      )}

      {campo(
        'Nome do doador',
        nomeDoador,
        setNomeDoador,
        'Nome de quem está doando',
        { obrigatorio: true }
      )}

      {campo(
        'Nome do beneficiário',
        nomeBeneficiario,
        setNomeBeneficiario,
        'Nome de quem receberá',
        { obrigatorio: true }
      )}

      {campo(
        'Data',
        data,
        setData,
        'DD/MM/AAAA',
        { obrigatorio: true }
      )}

      {tipo === 'Financeira' ? (
        campo(
          'Valor (R$)',
          valor,
          setValor,
          'Ex.: 150,00',
          {
            teclado: 'decimal-pad',
            obrigatorio: true,
          }
        )
      ) : (
        <>
          {campo(
            'Quantidade',
            quantidade,
            setQuantidade,
            'Ex.: 20',
            {
              teclado: 'decimal-pad',
              obrigatorio: true,
            }
          )}

          {campo(
            'Unidade',
            unidade,
            setUnidade,
            'Ex.: kg, unidades, litros',
            { obrigatorio: true }
          )}
        </>
      )}

      <View
        style={styles.grupo}
        accessibilityRole="radiogroup"
        accessibilityLabel="Status da doação"
      >
        <Text style={styles.label} accessible={false}>
          Status da doação
        </Text>

        <View style={styles.opcoes}>
          {opcao('Pendente', 'Pendente', status, setStatus)}
          {opcao('Concluída', 'Concluída', status, setStatus)}
          {opcao('Cancelada', 'Cancelada', status, setStatus)}
        </View>
      </View>

      {campo(
        'Observações',
        observacoes,
        setObservacoes,
        'Informações adicionais (opcional)',
        { multiline: true }
      )}

      {erro ? (
        <Text
          style={styles.erro}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          {erro}
        </Text>
      ) : null}

      <View style={styles.acoes}>
        <Pressable
          style={[styles.botao, styles.botaoCancelar]}
          onPress={voltarParaDetalhes}
          accessibilityRole="button"
          accessibilityLabel="Cancelar alterações"
        >
          <Text style={styles.textoBotao}>
            Cancelar
          </Text>
        </Pressable>

        <Pressable
          style={[styles.botao, styles.botaoSalvar]}
          onPress={salvar}
          accessibilityRole="button"
          accessibilityLabel="Salvar alterações"
        >
          <Text style={styles.textoBotao}>
            Salvar alterações
          </Text>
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
  },

  subtitulo: {
    fontSize: 15,
    color: '#666666',
    marginTop: 5,
    marginBottom: 24,
  },

  grupo: {
    marginBottom: 18,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#222222',
    minHeight: 48,
  },

  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },

  opcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  opcao: {
    borderWidth: 1,
    borderColor: '#AAAAAA',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  indicador: {
    fontSize: 20,
    color: '#2E7D32',
  },

  opcaoSelecionada: {
    backgroundColor: '#E0F2E1',
    borderColor: '#2E7D32',
    borderWidth: 2,
  },

  textoOpcao: {
    color: '#444444',
    fontSize: 14,
  },

  textoOpcaoSelecionada: {
    color: '#1B5E20',
    fontWeight: 'bold',
  },

  erro: {
    color: '#B71C1C',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 16,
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

  botaoSalvar: {
    backgroundColor: '#2E7D32',
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
