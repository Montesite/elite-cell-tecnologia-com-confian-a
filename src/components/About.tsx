import { Target, Eye, Heart, Wrench, Zap, FileText, Shield, Users, Leaf, Award } from 'lucide-react';
import aboutImage from '@/assets/about-image.jpg';
import bgAbout from '@/assets/bg-about.jpg';

const About = () => {
  const values = [
    { icon: Wrench, title: 'Conhecimento que simplifica', desc: 'Entendemos, explicamos fácil e resolvemos sem complicar.' },
    { icon: Zap, title: 'Agilidade com responsabilidade', desc: 'Resolvemos rápido, sem pular etapas e sem comprometer a qualidade.' },
    { icon: FileText, title: 'Transparência total', desc: 'Falamos a verdade, mesmo quando não gera venda.' },
    { icon: Shield, title: 'Solução duradoura', desc: 'Não fazemos gambiarra nem solução temporária sem o cliente saber.' },
    { icon: Heart, title: 'Atendimento humano', desc: 'Aqui o cliente é tratado com respeito, atenção e clareza.' },
    { icon: Users, title: 'Respeito acima da venda', desc: 'Só vendemos quando faz sentido. Se não fizer, explicamos.' },
    { icon: Leaf, title: 'Evoluir sem perder a essência', desc: 'A tecnologia muda, nossos princípios não.' },
    { icon: Award, title: 'Experiência que resolve', desc: '15 anos consertando, testando e entregando funcionando.' },
  ];

  return (
    <section 
      id="sobre" 
      className="py-20 relative"
      style={{ backgroundImage: `url(${bgAbout})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/70" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-secondary text-primary font-semibold text-sm rounded-full mb-4">
            Sobre nós
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Quem é a Elite Cell
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Mais de 15 anos de experiência transformando problemas em soluções, 
            com conhecimento, honestidade e respeito.
          </p>
        </div>

        {/* Mission, Vision + Image */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Left Column - Mission & Vision */}
          <div className="space-y-8">
            {/* Mission */}
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-primary rounded-xl">
                  <Target className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground">Missão</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Resolver o problema do cliente com conhecimento, agilidade e honestidade, 
                explicando de forma simples o que é possível fazer e entregando apenas 
                soluções que realmente valem a pena.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-accent rounded-xl">
                  <Eye className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground">Visão</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Continuar sendo a loja que as pessoas procuram quando querem alguém 
                que entende, resolve rápido e fala a verdade, acompanhando a evolução 
                da tecnologia e mantendo essa confiança geração após geração.
              </p>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img 
              src={aboutImage} 
              alt="Técnico especializado realizando reparo em smartphone com ferramentas de precisão" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white font-heading font-semibold text-lg">
                Mais de 15 anos de experiência em assistência técnica
              </p>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mb-16">
          <h3 className="font-heading text-2xl font-bold text-foreground text-center mb-8">
            Nossos valores
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-secondary/50 rounded-xl p-6 hover:bg-secondary transition-colors group"
              >
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-heading font-semibold text-foreground mb-2">
                  {value.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* History */}
        <div className="bg-gradient-hero rounded-3xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-6">
              Nossa história
            </h3>
            <div className="space-y-4 text-primary-foreground/80 text-left md:text-center">
              <p>
                Nossa empresa nasceu em meados de 2010, quando trouxemos para esta cidade 
                a experiência que já tínhamos trabalhando com celulares em outra região. 
                O objetivo era claro: empreender, se manter no mercado e transformar esse 
                trabalho em mais do que uma profissão — um compromisso com cada cliente.
              </p>
              <p>
                Desde o início, escolhemos fazer diferente: entender o problema, explicar 
                de forma simples, resolver rápido e falar a verdade. Ao longo de mais de 
                15 anos, evoluímos junto com a tecnologia, acompanhando cada mudança, 
                cada modelo e cada novo desafio.
              </p>
              <p>
                Crescemos com o boca a boca, com a confiança das pessoas e com o serviço 
                bem feito. A tecnologia muda, mas o nosso jeito de atender continua o mesmo: 
                conhecimento, honestidade e respeito por quem confia em nós.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
