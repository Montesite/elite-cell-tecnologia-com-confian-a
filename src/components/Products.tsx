import { Smartphone, Shield, Headphones, Battery, Cable, Speaker, Keyboard, Lightbulb, Coffee, Tablet, Camera, Plug } from 'lucide-react';
import productsImage from '@/assets/products-image.jpg';
import bgProducts from '@/assets/bg-products.jpg';

const Products = () => {
  const products = [
    { icon: Smartphone, name: 'Capas de celular', desc: 'Proteção com estilo para seu aparelho' },
    { icon: Shield, name: 'Películas', desc: 'Proteção de tela e câmera' },
    { icon: Headphones, name: 'Fones de ouvido', desc: 'Com fio, Bluetooth e para PC' },
    { icon: Speaker, name: 'Caixas de som', desc: 'Som de qualidade para seu dia a dia' },
    { icon: Battery, name: 'Baterias', desc: 'Baterias originais e compatíveis' },
    { icon: Plug, name: 'Carregadores e fontes', desc: 'Para todos os modelos' },
    { icon: Cable, name: 'Cabos USB e HDMI', desc: 'Conexões de qualidade' },
    { icon: Keyboard, name: 'Teclados', desc: 'Com e sem fio para PC' },
    { icon: Tablet, name: 'Capas de tablet', desc: 'Proteção para seu tablet' },
    { icon: Coffee, name: 'Copos e garrafas térmicas', desc: 'Mantenha sua bebida na temperatura ideal' },
    { icon: Lightbulb, name: 'Lanternas', desc: 'Iluminação portátil' },
    { icon: Camera, name: 'Películas de câmera', desc: 'Proteção extra para suas lentes' },
  ];

  return (
    <section 
      id="produtos" 
      className="py-20 relative"
      style={{ backgroundImage: `url(${bgProducts})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/70" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header with Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left - Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img 
              src={productsImage} 
              alt="Variedade de acessórios para celular como capas, cabos, fones e carregadores" 
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />
          </div>

          {/* Right - Text */}
          <div className="text-center lg:text-left">
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary font-semibold text-sm rounded-full mb-4">
              Nossos produtos
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Acessórios e muito mais
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              Tudo que você precisa para seu celular e muito mais, com a orientação 
              de quem entende do assunto.
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-lg hover:border-primary/30 transition-all group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-4 bg-gradient-primary rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                <product.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {product.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Não encontrou o que procura? Entre em contato!
          </p>
          <a 
            href="https://wa.me/5517999999999" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors"
          >
            Fale conosco pelo WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
