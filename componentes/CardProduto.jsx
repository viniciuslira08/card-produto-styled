import styled from "styled-components";

const Cartao = styled.article`
  width: 100%;
  max-width: 300px;
  padding: 20px;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  background-color: #fff;
`;

const NomeProduto = styled.h2`
  margin: 0 0 12px;
  font-size: 1.25rem;
`;

const PrecoProduto = styled.p`
  margin: 0 0 16px;
  font-size: 1.1rem;
`;

const Botao = styled.button`
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  background-color: ${({ $adicionado }) =>
    $adicionado ? "#198754" : "#6c757d"};
  color: #fff;
  cursor: pointer;
`;

function CardProduto({ nome, preco, adicionado, onAdicionar }) {
  return (
    <Cartao>
      <NomeProduto>{nome}</NomeProduto>
      <PrecoProduto>{preco}</PrecoProduto>
      <Botao $adicionado={adicionado} onClick={onAdicionar}>
        Adicionar ao carrinho
      </Botao>
    </Cartao>
  );
}

export default CardProduto;