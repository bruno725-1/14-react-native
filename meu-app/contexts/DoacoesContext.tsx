import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

export type TipoDoacao = 'Financeira' | 'Material';

export type StatusDoacao =
  | 'Pendente'
  | 'Concluída'
  | 'Cancelada';

export interface Doacao {
  id: string;
  tipo: TipoDoacao;
  descricao: string;
  nomeDoador: string;
  nomeBeneficiario: string;
  data: string;
  valor: number;
  quantidade: number;
  unidade: string;
  status: StatusDoacao;
  observacoes: string;
}

interface DoacoesContextData {
  doacoes: Doacao[];
  adicionarDoacao: (doacao: Omit<Doacao, 'id'>) => void;
  buscarDoacao: (id: string) => Doacao | undefined;
  atualizarDoacao: (
    id: string,
    dados: Omit<Doacao, 'id'>
  ) => void;
  removerDoacao: (id: string) => void;
}

const DoacoesContext = createContext<DoacoesContextData | undefined>(
  undefined
);

interface DoacoesProviderProps {
  children: ReactNode;
}

export function DoacoesProvider({
  children,
}: DoacoesProviderProps) {
  const [doacoes, setDoacoes] = useState<Doacao[]>([]);

  function adicionarDoacao(dados: Omit<Doacao, 'id'>) {
    const novaDoacao: Doacao = {
      id: Date.now().toString(),
      ...dados,
    };

    setDoacoes((listaAtual) => [...listaAtual, novaDoacao]);
  }

  function buscarDoacao(id: string) {
    return doacoes.find((doacao) => doacao.id === id);
  }

  function atualizarDoacao(
    id: string,
    dados: Omit<Doacao, 'id'>
  ) {
    setDoacoes((listaAtual) =>
      listaAtual.map((doacao) =>
        doacao.id === id ? { ...dados, id } : doacao
      )
    );
  }

  function removerDoacao(id: string) {
    setDoacoes((listaAtual) =>
      listaAtual.filter((doacao) => doacao.id !== id)
    );
  }

  return (
    <DoacoesContext.Provider
      value={{
        doacoes,
        adicionarDoacao,
        buscarDoacao,
        atualizarDoacao,
        removerDoacao,
      }}
    >
      {children}
    </DoacoesContext.Provider>
  );
}

export function useDoacoes() {
  const contexto = useContext(DoacoesContext);

  if (!contexto) {
    throw new Error(
      'useDoacoes deve ser utilizado dentro de DoacoesProvider.'
    );
  }

  return contexto;
}
