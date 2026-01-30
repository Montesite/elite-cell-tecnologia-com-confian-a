import Header from '@/components/Header';

const Vitrine = () => {
  return (
    <div className="h-screen overflow-hidden flex flex-col">
      {/* Header fixo - 80px (h-20) */}
      <Header />
      
      {/* Iframe ocupando o espaço restante: 100vh - 80px (header) - 63px (badge) */}
      <main className="flex-1" style={{ height: 'calc(100vh - 80px - 63px)' }}>
        <iframe 
          src="https://elitecell-ng.egestor.com.br/vitrine/" 
          className="w-full h-full border-none"
          title="Vitrine Elite Cell"
          loading="lazy"
        />
      </main>
    </div>
  );
};

export default Vitrine;
