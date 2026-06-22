import { useEffect, useMemo, useState } from 'react';
import PageTitle from '../../../shared/components/PageTitle';
import { getProducts } from '../services/productService';
import { useCart } from '../../sprint03-pedido/context/CartContext';

export default function MenuPage() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    let mounted = true;
    getProducts().then((data) => {
      if (mounted) {
        setItems(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredItems = useMemo(
    () => items.filter((item) => item.nome.toLowerCase().includes(query.toLowerCase())),
    [items, query]
  );

  return (
    <div>
      <PageTitle
        title="Cardápio"
        subtitle="Sprint 2: lista de produtos e integração com serviço"
      />

      <div className="surface p-3 p-md-4 mb-4">
        <div className="row g-3 align-items-end">
          <div className="col-12 col-md-6">
            <label className="form-label">Buscar pizza</label>
            <input
              className="form-control"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Digite o nome do sabor"
            />
          </div>
          <div className="col-12 col-md-6 text-md-end">
            <span className="text-secondary small">
              {loading ? 'Carregando produtos...' : `${filteredItems.length} produtos encontrados`}
            </span>
          </div>
        </div>
      </div>

      <div className="row g-3">
        {filteredItems.map((item) => (
          <div className="col-12 col-md-6 col-xl-4" key={item.id}>
            <div className="surface p-3 h-100 d-flex flex-column">
              <div className="fw-semibold">{item.nome}</div>
              <div className="text-secondary small mb-3">{item.descricao}</div>
              <div className="mt-auto d-flex justify-content-between align-items-center">
                <span className="fw-semibold">R$ {Number(item.preco).toFixed(2)}</span>
                <button className="btn btn-sm brand-btn text-white" onClick={() => addItem(item)}>
                  Adicionar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
