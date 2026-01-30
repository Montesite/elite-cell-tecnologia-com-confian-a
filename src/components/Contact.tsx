import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import bgContact from '@/assets/bg-contact.jpg';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Endereço',
      content: 'Rua José Barone Mercadante, 616',
      sub: 'Centro, Nova Granada/SP - 15440-043',
    },
    {
      icon: Phone,
      title: 'Telefone',
      content: 'Entre em contato',
      sub: 'Fale pelo WhatsApp',
      link: 'https://wa.me/5517999999999',
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'elite.cellng@hotmail.com',
      link: 'mailto:elite.cellng@hotmail.com',
    },
    {
      icon: Clock,
      title: 'Horário',
      content: 'Segunda a Sexta: 8h às 18h',
      sub: 'Sábado: 8h às 12h',
    },
  ];

  return (
    <section 
      id="contato" 
      className="py-20 relative"
      style={{ backgroundImage: `url(${bgContact})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/70" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-semibold text-sm rounded-full mb-4">
            Contato
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Fale conosco
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Estamos prontos para atender você. Venha nos visitar ou entre em contato 
            pelo WhatsApp para tirar suas dúvidas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 bg-card rounded-xl p-5 border border-border"
              >
                <div className="p-3 bg-gradient-primary rounded-lg shrink-0">
                  <info.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">
                    {info.title}
                  </h3>
                  {info.link ? (
                    <a 
                      href={info.link} 
                      target={info.link.startsWith('http') ? '_blank' : undefined}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-primary hover:text-accent transition-colors"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{info.content}</p>
                  )}
                  {info.sub && (
                    <p className="text-sm text-muted-foreground mt-1">{info.sub}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social Media */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="font-heading font-semibold text-foreground mb-4">
                Redes sociais
              </h3>
              <div className="flex gap-4">
                <a 
                  href="https://www.instagram.com/jaime-elitecell" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-secondary rounded-lg hover:bg-primary/10 transition-colors group"
                  aria-label="Instagram da Elite Cell"
                >
                  <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
                <a 
                  href="https://www.facebook.com/EliteCELL" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-secondary rounded-lg hover:bg-primary/10 transition-colors group"
                  aria-label="Facebook da Elite Cell"
                >
                  <Facebook className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              </div>
            </div>

            {/* CTA */}
            <Button 
              asChild
              size="lg"
              className="w-full bg-gradient-accent hover:opacity-90 shadow-accent-glow font-semibold text-lg"
            >
              <a href="https://wa.me/5517999999999" target="_blank" rel="noopener noreferrer">
                <Phone className="w-5 h-5 mr-2" />
                Chamar no WhatsApp
              </a>
            </Button>
          </div>

          {/* Map */}
          <div className="h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden border border-border shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.5!2d-49.3144!3d-20.5364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94bc7e8d4e8f8f8f%3A0x1234567890abcdef!2sR.%20Jos%C3%A9%20Barone%20Mercadante%2C%20616%20-%20Centro%2C%20Nova%20Granada%20-%20SP%2C%2015440-043!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Elite Cell"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
