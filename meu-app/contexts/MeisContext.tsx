import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

export interface Mei {
  id: string;
  cnpj: string;
  nomeEmpresa: string;
  nomeResponsavel: string;
  cpf: string;
  atividadePrincipal: string;
  telefone: string;
  email: string;
  endereco: string;
}

interface MeisContextData {
  meis: Mei[];
  adicionarMei: (mei: Omit<Mei, 'id'>) => void;
  buscarMei: (id: string) => Mei | undefined;
  atualizarMei: (id: string, dados: Omit<Mei, 'id'>) => void;
  removerMei: (id: string) => void;
}

const MeisContext = createContext<MeisContextData | undefined>(
  undefined
);

interface MeisProviderProps {
  children: ReactNode;
}

export function MeisProvider({ children }: MeisProviderProps) {
  const [meis, setMeis] = useState<Mei[]>([]);

  function adicionarMei(dados: Omit<Mei, 'id'>) {
    const novoMei: Mei = {
      id: Date.now().toString(),
      ...dados,
    };

    setMeis((listaAtual) => [...listaAtual, novoMei]);
  }

  function buscarMei(id: string) {
    return meis.find((mei) => mei.id === id);
  }

  function atualizarMei(
    id: string,
    dados: Omit<Mei, 'id'>
  ) {
    setMeis((listaAtual) =>
      listaAtual.map((mei) =>
        mei.id === id ? { ...dados, id } : mei
      )
    );
  }

  function removerMei(id: string) {
    setMeis((listaAtual) =>
      listaAtual.filter((mei) => mei.id !== id)
    );
  }

  return (
    <MeisContext.Provider
      value={{
        meis,
        adicionarMei,
        buscarMei,
        atualizarMei,
        removerMei,
      }}
    >
      {children}
    </MeisContext.Provider>
  );
}

export function useMeis() {
  const contexto = useContext(MeisContext);

  if (!contexto) {
    throw new Error(
      'useMeis deve ser utilizado dentro de MeisProvider.'
    );
  }

  return contexto;
}
