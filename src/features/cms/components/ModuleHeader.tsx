export function ModuleHeader({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className='flex flex-wrap items-end justify-between gap-6'>
      <div>
        <h1 className='type-h1 text-ink'>{title}</h1>
        {lead ? (
          <p className='mt-3 max-w-[60ch] text-body-lg text-muted'>{lead}</p>
        ) : null}
      </div>
      {children}
    </header>
  );
}
