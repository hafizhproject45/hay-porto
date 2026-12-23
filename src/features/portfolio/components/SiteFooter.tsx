export function SiteFooter({ name }: { name: string }) {
  return (
    <footer className='page-container'>
      <div className='flex flex-wrap items-center justify-between gap-4 border-t border-line py-10 text-body-sm text-muted'>
        <span className='font-display text-lg text-ink'>Hafizh</span>
        <span>&copy; {name}</span>
      </div>
    </footer>
  );
}
