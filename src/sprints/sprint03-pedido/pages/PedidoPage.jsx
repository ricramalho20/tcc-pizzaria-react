import PageTitle from '../../../shared/components/PageTitle';
import { useCart } from '../context/CartContext';

export default function PedidoPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCart();
  const total = items.reduce((sum, item) => sum + item.preco * item.quantity, 0);

  return (
    <div>
      <PageTitle
        title="Pedido"
        subtitle="Sprint 3: quantidade, total e resumo do carrinho"
      />

      <div className="surface p-3 p-md-4">
        {items.length === 0 ? (
          <p className="text-secondary mb-0">Nenhum item adicionado ainda.</p>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Produto</th>
                    <th style={{ width: 140 }}>Qtd.</th>
                    <th>Preço</th>
                    <th>Total</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="fw-semibold">{item.nome}</div>
                        <div className="text-secondary small">{item.descricao}</div>
                      </td>
                      <td>
                        <input
                          className="form-control"
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                        />
                      </td>
                      <td>R$ {item.preco.toFixed(2)}</td>
                      <td>R$ {(item.preco * item.quantity).toFixed(2)}</td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-outline-danger" onClick={() => removeItem(item.id)}>
                          Remover
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center mt-4">
              <div className="fw-semibold">Total do pedido: R$ {total.toFixed(2)}</div>
              <button className="btn btn-outline-secondary" onClick={clearCart}>
                Limpar pedido
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
