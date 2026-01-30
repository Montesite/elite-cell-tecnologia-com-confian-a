import { Wrench, Search, Settings, MessageSquare, Shield, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import servicesImage from '@/assets/services-image.jpg';
import bgServices from '@/assets/bg-services.jpg';

const Services = () => {
  const services = [
    {
      icon: Search,
      title: 'Diagnóstico preciso',
      desc: 'Identificamos o problema real do seu aparelho antes de qualquer reparo, sem surpresas.',
    },
    {
      icon: Wrench,
      title: 'Conserto especializado',
      desc: 'Reparo de tela, bateria, conectores, software e muito mais com peças de qualidade.',
    },
    {
      icon: Settings,
      title: 'Manutenção preventiva',
      desc: 'Limpeza, troca de pasta térmica e cuidados para prolongar a vida útil do aparelho.',
    },
    {
      icon: MessageSquare,
      title: 'Orientação técnica',
      desc: 'Explicamos de forma simples o que aconteceu e quais são as melhores opções.',
    },
    {
      icon: Shield,
      title: 'Garantia no serviço',
      desc: 'Todos os reparos com garantia. Se não resolver, a gente assume.',
    },
    {
      icon: Clock,
      title: 'Agilidade',
      desc: 'Priorizamos resolver rápido, mas sem comprometer a qualidade do serviço.',
    },
  ];

  return (
    <section 
      id="servicos" 
      className="py-20 relative"
      style={{ backgroundImage: `url(${bgServices})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/75" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header with Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Text */}
          <div className="text-center lg:text-left">
            <span className="inline-block px-4 py-1 bg-accent/10 text-accent font-semibold text-sm rounded-full mb-4">
              Nossos serviços
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Assistência técnica completa
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Do diagnóstico ao reparo, oferecemos um serviço completo com transparência 
              e respeito pelo seu tempo e dinheiro.
            </p>
          </div>

          {/* Right - Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img 
              src={servicesImage} 
              alt="Técnica realizando diagnóstico de smartphone em central de serviços moderna" 
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-accent/20 to-primary/20" />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div 
              key={index}
              className="relative bg-card rounded-2xl p-8 border border-border hover:border-accent/50 transition-all group overflow-hidden"
            >
              {/* Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="p-3 bg-accent/10 rounded-xl w-fit mb-4 group-hover:bg-accent/20 transition-colors">
                <service.icon className="w-6 h-6 text-accent" />
              </div>
              
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-hero rounded-3xl p-8 md:p-12 text-center">
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Precisa de ajuda com seu celular?
          </h3>
          <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
            Traga seu aparelho para um diagnóstico sem compromisso. 
            Explicamos o problema e você decide.
          </p>
          <Button 
            asChild
            size="lg"
            className="bg-gradient-accent hover:opacity-90 shadow-accent-glow font-semibold text-lg px-8"
          >
            <a href="https://wa.me/5517999999999" target="_blank" rel="noopener noreferrer">
              Agendar atendimento
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
