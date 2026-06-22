export default function PageTitle({ title, subtitle }) {
  return (
    <div className="mb-4">
      <h1 className="h3 mb-1">{title}</h1>
      {subtitle ? <p className="text-secondary mb-0">{subtitle}</p> : null}
    </div>
  );
}
