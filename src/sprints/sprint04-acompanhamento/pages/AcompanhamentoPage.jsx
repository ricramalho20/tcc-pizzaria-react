import PageTitle from '../../../shared/components/PageTitle';

const steps = [
  { id: 1, label: 'Pedido recebido', done: true },
  { id: 2, label: 'Em preparo', done: true },
  { id: 3, label: 'Saiu para entrega', done: false },
  { id: 4, label: 'Entregue', done: false }
];

export default function AcompanhamentoPage() {
  return (
    <div>
      <PageTitle
        title="Acompanhamento"
        subtitle="Sprint 4: consulta básica do status do pedido"
      />

      <div className="surface p-3 p-md-4">
        <p className="text-secondary">
          Esta tela representa a consulta básica do pedido no TCC. Depois, ela pode receber dados reais da API.
        </p>
        <ul className="list-group">
          {steps.map((step) => (
            <li className="list-group-item d-flex justify-content-between align-items-center" key={step.id}>
              <span>{step.label}</span>
              <span className={`badge ${step.done ? 'bg-success' : 'bg-secondary'}`}>
                {step.done ? 'Concluído' : 'Pendente'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
