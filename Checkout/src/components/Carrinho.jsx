import styles from "./Carrinho.module.css"

function Carrinho({ itens }) {
  // Calcular o total usando reduce()
  const total = itens.reduce((acumulador, item) => {
    return acumulador + (item.preco * item.quantidade);
  }, 0);

  return (
    <div className={styles.containerCarrinho}>
      <h2>Carrinho de Compras</h2>

      <div className={styles.listaProdutos}>
        
        {itens.map((item) => {
          const subtotal= item.preco * item.quantidade;

          return(    
            <div key={item.id} className={styles.cardItem}>
            <img src={item.imagem} className={styles.fotoProduto} />

            <div className={styles.infoProduto}>
              <h3>{item.nome}</h3>
              <p>Quantidade: {item.quantidade}</p>
            </div>

            <div className={styles.precoBox}>
              <p> R$ {subtotal.toFixed(2)}</p>
            </div>
          </div>
          );
      })}
      </div>
      <div className={styles.linhaDivisoria}></div>

      <div className={styles.totalBox}>
        <span>TOTAL:</span>
        <span className={styles.valorDestaque }>R$ {total.toFixed(2)}</span>
      </div>

      <button className={styles.botaoFinalizar}>Finalizar compra</button>
    </div>
  );
}




export default Carrinho;


