import { useState } from "react";
import CardProduto from "./componentes/CardProduto";

export default function App() {
  const [adicionado, setAdicionado] = useState(false);

  return (
    <main>
      <h1>Catálogo de produtos</h1>

      <CardProduto
        nome="Produto de exemplo"
        preco="R$ 49,90"
        adicionado={adicionado}
        onAdicionar={() => setAdicionado(true)}
      />
    </main>
  );
}