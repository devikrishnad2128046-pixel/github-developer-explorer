export default function PageHeader({
  eyebrow,
  title,
  description,
  action,
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-500">
          {eyebrow}
        </p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="muted mt-2 text-sm">{description}</p>
      </div>

      {action}
    </div>
  );
}