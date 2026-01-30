import { useEffect } from 'react';
import Header from '@/components/Header';

const Vitrine = () => {
  // Esconder o badge do MonteSite apenas nesta página
  useEffect(() => {
    const badge = document.getElementById('montesite-footer-badge');
    if (badge) {
      badge.style.display = 'none';
    }
    
    // Restaurar quando sair da página
    return () => {
      if (badge) {
        badge.style.display = 'block';
      }
    };
  }, []);

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      {/* Header fixo - 80px (h-20) */}
      <Header />
      
      {/* Iframe ocupando o espaço restante: 100vh - 80px (header) */}
      <main className="flex-1" style={{ height: 'calc(100vh - 80px)' }}>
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
