import { useState, useEffect } from 'react';
import { Menu, X, Phone, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const isVitrinePage = location.pathname === '/vitrine';
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [{
    href: '#inicio',
    label: 'Início'
  }, {
    href: '#sobre',
    label: 'Sobre'
  }, {
    href: '#produtos',
    label: 'Produtos'
  }, {
    href: '#servicos',
    label: 'Serviços'
  }, {
    href: '#contato',
    label: 'Contato'
  }];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (isVitrinePage) {
      // Se está na página vitrine, navegar para home com âncora
      return;
    }
    e.preventDefault();
    scrollToSection(href);
  };
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - headerHeight,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#inicio" onClick={e => {
          e.preventDefault();
          scrollToSection('#inicio');
        }} className="flex items-center gap-2">
            <img src="/logo.png" alt="Elite Cell - Logo" className="h-20 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              isVitrinePage ? (
                <Link 
                  key={link.href} 
                  to={`/${link.href}`}
                  className={`font-medium transition-colors hover:text-primary ${isScrolled ? 'text-foreground' : 'text-foreground'}`}
                >
                  {link.label}
                </Link>
              ) : (
                <a 
                  key={link.href} 
                  href={link.href} 
                  onClick={e => handleNavClick(e, link.href)}
                  className={`font-medium transition-colors hover:text-primary ${isScrolled ? 'text-foreground' : 'text-foreground'}`}
                >
                  {link.label}
                </a>
              )
            ))}
            
            {/* Botão Vitrine */}
            <Link 
              to="/vitrine"
              className={`font-semibold transition-colors hover:text-accent flex items-center gap-2 ${isScrolled ? 'text-primary' : 'text-primary'}`}
            >
              <ShoppingBag className="w-4 h-4" />
              Vitrine
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button asChild className="bg-gradient-accent hover:opacity-90 shadow-accent-glow font-semibold">
              <a href="https://wa.me/5517999999999" target="_blank" rel="noopener noreferrer">
                <Phone className="w-4 h-4 mr-2" />
                Fale conosco
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && <nav className="md:hidden py-4 bg-background/95 backdrop-blur-md rounded-lg mt-2 shadow-lg">
            <div className="flex flex-col gap-2">
              {navLinks.map(link => (
                isVitrinePage ? (
                  <Link 
                    key={link.href} 
                    to={`/${link.href}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-4 py-3 text-foreground font-medium hover:bg-secondary hover:text-primary transition-colors rounded-md"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a 
                    key={link.href} 
                    href={link.href} 
                    onClick={e => handleNavClick(e, link.href)}
                    className="px-4 py-3 text-foreground font-medium hover:bg-secondary hover:text-primary transition-colors rounded-md"
                  >
                    {link.label}
                  </a>
                )
              ))}
              
              {/* Botão Vitrine Mobile */}
              <Link 
                to="/vitrine"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 text-primary font-semibold hover:bg-secondary transition-colors rounded-md flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Vitrine
              </Link>
              
              <div className="px-4 pt-2">
                <Button asChild className="w-full bg-gradient-accent hover:opacity-90 font-semibold">
                  <a href="https://wa.me/5517999999999" target="_blank" rel="noopener noreferrer">
                    <Phone className="w-4 h-4 mr-2" />
                    Fale conosco
                  </a>
                </Button>
              </div>
            </div>
          </nav>}
      </div>
    </header>;
};
export default Header;