import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

export interface ProdutoAgricola {
  id: string;
  nome: string;
  categoria: string;
  descricao: string;
  preco: number;
  unidade: string;
  quantidade: number;
  produtor: string;
}

interface AgriculturaContextData {
  produtos: ProdutoAgricola[];
  adicionarProduto: (produto: Omit<ProdutoAgricola, 'id'>) => void;
  buscarProduto: (id: string) => ProdutoAgricola | undefined;
  atualizarProduto: (id: string, dados: Omit<ProdutoAgricola, 'id'>) => void;
  removerProduto: (id: string) => void;
}

const AgriculturaContext = createContext<AgriculturaContextData | undefined>(
  undefined
);

interface AgriculturaProviderProps {
  children: ReactNode;
}

export function AgriculturaProvider({
  children,
}: AgriculturaProviderProps) {
  const [produtos, setProdutos] = useState<ProdutoAgricola[]>([]);

  function adicionarProduto(dados: Omit<ProdutoAgricola, 'id'>) {
    const novoProduto: ProdutoAgricola = {
      id: Date.now().toString(),
      ...dados,
    };

    setProdutos((listaAtual) => [...listaAtual, novoProduto]);
  }

  function buscarProduto(id: string) {
    return produtos.find((produto) => produto.id === id);
  }

  function atualizarProduto(
    id: string,
    dados: Omit<ProdutoAgricola, 'id'>
  ) {
    setProdutos((listaAtual) =>
      listaAtual.map((produto) =>
        produto.id === id ? { ...dados, id } : produto
      )
    );
  }

  function removerProduto(id: string) {
    setProdutos((listaAtual) =>
      listaAtual.filter((produto) => produto.id !== id)
    );
  }

  return (
    <AgriculturaContext.Provider
      value={{
        produtos,
        adicionarProduto,
        buscarProduto,
        atualizarProduto,
        removerProduto,
      }}
    >
      {children}
    </AgriculturaContext.Provider>
  );
}

export function useAgricultura() {
  const contexto = useContext(AgriculturaContext);

  if (!contexto) {
    throw new Error(
      'useAgricultura deve ser utilizado dentro de AgriculturaProvider.'
    );
  }

  return contexto;
}
