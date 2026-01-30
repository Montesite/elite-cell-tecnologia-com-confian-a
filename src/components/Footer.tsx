import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-hero text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo & About */}
          <div className="lg:col-span-2">
            <img 
              src="/logo.png" 
              alt="Elite Cell" 
              className="h-16 w-auto mb-4"
            />
            <p className="text-primary-foreground/70 mb-4 max-w-md">
              Vida digital sem complicações. Há mais de 15 anos oferecendo 
              assistência técnica especializada e acessórios para celulares 
              com conhecimento, honestidade e respeito.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/jaime-elitecell" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/EliteCELL" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-primary-foreground/70 hover:text-primary transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-primary-foreground/70 hover:text-primary transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#produtos" className="text-primary-foreground/70 hover:text-primary transition-colors">
                  Produtos
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-primary-foreground/70 hover:text-primary transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#contato" className="text-primary-foreground/70 hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
                <span className="text-primary-foreground/70 text-sm">
                  Rua José Barone Mercadante, 616<br />
                  Centro, Nova Granada/SP
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <a 
                  href="https://wa.me/5517999999999" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 text-sm hover:text-primary transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a 
                  href="mailto:elite.cellng@hotmail.com" 
                  className="text-primary-foreground/70 text-sm hover:text-primary transition-colors"
                >
                  elite.cellng@hotmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>
              © {currentYear} Elite Cell. Todos os direitos reservados.
            </p>
            <p>
              CNPJ: 21.044.952/0001-87
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
