import { Phone, MapPin, Clock, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

      {/* Animated Glow Elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/20 px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-primary-foreground/80 text-sm font-medium">
                +15 anos de experiência
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4">
              Elite Cell
            </h1>
            
            <h2 className="font-heading text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 mb-6 font-medium">
              Vida digital sem complicações
            </h2>
            
            <p className="text-primary-foreground/70 text-lg md:text-xl mb-4 max-w-xl mx-auto lg:mx-0">
              A tecnologia muda. A confiança permanece.
            </p>

            <p className="text-primary-foreground/60 mb-8 max-w-lg mx-auto lg:mx-0">
              Assistência técnica especializada e acessórios para celulares. 
              Diagnóstico preciso, reparo ágil e atendimento honesto.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button 
                asChild
                size="lg"
                className="bg-gradient-accent hover:opacity-90 shadow-accent-glow font-semibold text-lg px-8"
              >
                <a href="https://wa.me/5517999999999" target="_blank" rel="noopener noreferrer">
                  <Phone className="w-5 h-5 mr-2" />
                  Chamar no WhatsApp
                </a>
              </Button>
              
              <Button 
                asChild
                size="lg"
                variant="outline"
                className="border-white/60 text-white bg-white/10 hover:bg-white/20 hover:border-white font-semibold text-lg backdrop-blur-sm"
              >
                <a href="#sobre">
                  Conheça nossa história
                </a>
              </Button>
            </div>

            {/* Botão Vitrine */}
            <div className="mb-12">
              <Button 
                asChild
                size="lg"
                className="bg-gradient-primary hover:opacity-90 font-semibold text-lg px-8 shadow-lg"
              >
                <Link to="/vitrine">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Ver nossa vitrine
                </Link>
              </Button>
            </div>

            {/* Info Cards */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm">Nova Granada/SP</span>
              </div>
              
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm">Seg-Sex 8h às 18h</span>
              </div>
            </div>
          </div>

          {/* Logo/Visual */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-3xl scale-150" />
              <img 
                src="/logo.png" 
                alt="Elite Cell - Assistência técnica para celulares" 
                className="relative w-64 md:w-80 lg:w-96 h-auto drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
