import React from 'react';
import {
  ShieldCheck,
  Heart,
  MessageCircle,
  Sparkles,
  Scissors,
  Truck,
  Award,
  BookOpen,
  ArrowRight,
  AlertTriangle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import ServiceSchema from '../components/ServiceSchema';
import FAQSchema from '../components/FAQSchema';

const BanhoTosaSpitzAlemaoUberlandia: React.FC = () => {
  const faqList = [
    {
      question: "Por que nunca tosar o Spitz Alemão na máquina em Uberlândia?",
      answer: "O Spitz Alemão (Lulu da Pomerânia) possui pelagem dupla com subpelo denso que funciona como isolante térmico. Passar a máquina rente ao corpo agride os folículos e pode causar Alopecia Pós-Tosa (o pelo para de crescer e deixa falhas permanentes). Por isso, realizamos exclusivamente tosa na tesoura."
    },
    {
      question: "Qual o estilo de tosa na tesoura vocês fazem para Spitz Alemão?",
      answer: "Fazemos desde a tosa padrão da raça (nivelamento elegante preservando o volume natural) até a tosa comercial arredondada e estilo ursinho, sempre esculpida manualmente na tesoura pelo groomer Paulo Cesar com mais de 10 anos de experiência."
    },
    {
      question: "Como funciona a cardagem e secagem do subpelo?",
      answer: "Durante o banho, utilizamos cosmética profissional para pelagem dupla, realizamos remoção segura do subpelo morto (cardagem) para reduzir pelos soltos em casa e fazemos secagem minuciosa com soprador para não deixar nenhuma umidade próxima à pele."
    },
    {
      question: "O Pacote Mensal vale a pena para Spitz Alemão?",
      answer: "Sim! Manter o Spitz em pacote semanal ou quinzenal garante economia de até 23%, evita a formação de nós no subpelo e mantém o cãozinho habituado ao atendimento sem estresse, com possibilidade de incluir o Táxi Dog climatizado."
    }
  ];

  const whatsappUrl =
    "https://wa.me/5534997622017?text=Ol%C3%A1%20Amor%20%26%20Patas!%20Gostaria%20de%20agendar%20um%20Banho%20e%20Tosa%20na%20Tesoura%20para%20meu%20Spitz%20Alem%C3%A3o.";

  return (
    <div className="pt-24 bg-white min-h-screen">
      <SEO
        title="Banho e Tosa para Spitz Alemão em Uberlândia | Tosa na Tesoura | Amor & Patas"
        description="Especialistas em banho e tosa para Spitz Alemão (Lulu da Pomerânia) em Uberlândia. Tosa 100% na tesoura com Paulo Cesar Groomer, proteção do subpelo e Táxi Dog no Alto Umuarama."
        canonical="https://amorepataspetshop.com.br/banho-e-tosa-spitz-alemao-uberlandia"
        keywords="banho e tosa spitz alemao uberlandia, tosa na tesoura spitz alemao uberlandia, lulu da pomerania pet shop uberlandia, tosa ursinho spitz uberlandia, groomer especialista spitz alemao alto umuarama"
        ogImage="https://amorepataspetshop.com.br/images/2/Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet shop-pet shop perto de mim-banho-e-tosa-Uberlandia_Counter_29.webp"
      />

      <ServiceSchema
        serviceName="Banho e Tosa Especializado em Spitz Alemão em Uberlândia"
        description="Banho terapêutico, cardagem de subpelo e tosa 100% artesanal na tesoura para Spitz Alemão (Lulu da Pomerânia) no Alto Umuarama, Uberlândia."
        url="https://amorepataspetshop.com.br/banho-e-tosa-spitz-alemao-uberlandia"
        provider={{
          name: "Amor & Patas Pet Shop e Estética Animal",
          url: "https://amorepataspetshop.com.br",
          telephone: "+5534997622017",
          address: {
            streetAddress: "Av. Floriano Peixoto, 5237 - Loja 14",
            addressLocality: "Uberlândia",
            addressRegion: "MG",
            postalCode: "38405-373"
          }
        }}
        areaServed="Uberlândia, MG"
        serviceType="Tosa na Tesoura para Spitz Alemão"
      />

      <FAQSchema items={faqList} id="faq-schema-spitz-alemao" />

      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-accent/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <nav className="flex flex-wrap mb-6 text-sm font-medium text-gray-500">
                <Link to="/" className="hover:text-primary">Início</Link>
                <span className="mx-2">/</span>
                <Link to="/servicos" className="hover:text-primary">Serviços</Link>
                <span className="mx-2">/</span>
                <span className="text-primary font-bold">Spitz Alemão</span>
              </nav>
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <Award size={14} />
                Especialidade Paulo Cesar Groomer (+10 anos)
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Banho e Tosa para <span className="text-primary">Spitz Alemão</span> em Uberlândia
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                O seu <strong>Spitz Alemão (Lulu da Pomerânia)</strong> merece um especialista que respeita a fisiologia da pelagem dupla. Na <strong>Amor & Patas</strong>, no Alto Umuarama, realizamos <strong>tosa 100% na tesoura</strong>, cardagem segura de subpelo e hidratação profunda para evitar alopecia pós-tosa e manter o visual volumoso e impecável.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-pink-100 flex items-center gap-2 hover:bg-primary/90 transition-all transform hover:-translate-y-1"
                >
                  <MessageCircle size={24} />
                  Agendar para meu Spitz
                </a>
                <Link
                  to="/blog/tosa-spitz-alemao-tesoura-subpelo"
                  className="bg-white border-2 border-primary/20 text-primary px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary/5 transition-all flex items-center gap-2"
                >
                  <BookOpen size={22} />
                  Ler Guia da Raça
                </Link>
              </div>
            </div>

            {/* Foto Hero */}
            <div className="relative flex justify-center w-full">
              <img
                src="/images/2/Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet shop-pet shop perto de mim-banho-e-tosa-Uberlandia_Counter_29.webp"
                alt="Groomer Paulo Cesar especialista em Spitz Alemão com Lulu da Pomerânia tosado na tesoura em Uberlândia"
                className="rounded-[3rem] shadow-2xl border-8 border-white w-[90%] h-[420px] object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de Destaque Técnica */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-[3rem] p-8 md:p-14 text-white">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-1.5 bg-red-500/20 text-red-300 border border-red-400/30 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                  <AlertTriangle size={14} />
                  Proteção Contra Alopecia Pós-Tosa
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold">
                  Zero Máquina no Corpo: Tosa Exclusiva na Tesoura
                </h2>
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                  No clima quente de Uberlândia, o subpelo funciona como ar-condicionado natural do Spitz Alemão. Nunca raspamos o pelo na máquina: esculpimos cada camada manualmente com tesouras profissionais para preservar o crescimento saudável e o caimento de "ursinho".
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-primary text-white py-4 px-8 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/30"
                >
                  Consultar Horários
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Cards de Cuidados Específicos */}
      <section className="py-20 bg-gray-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-primary font-bold text-sm uppercase tracking-wider">Protocolo Spitz Alemão</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
              O Que Faz Nosso Atendimento Ser Referência para Lulu da Pomerânia
            </h2>
            <p className="text-gray-600 text-lg">
              Técnicas específicas para pelagem dupla que unem beleza duradoura e conforto térmico.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div>
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Scissors size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Tosa na Tesoura (Trimming)</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Acabamento artesanal com tesouras curvas e tubarão para manter o contorno arredondado padrão da raça sem agredir a raiz dos folículos.
                </p>
              </div>
              <Link to="/blog/tosa-spitz-alemao-tesoura-subpelo" className="text-primary font-bold text-sm inline-flex items-center gap-1 hover:underline">
                Entender a Tosa na Tesoura →
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div>
                <div className="w-14 h-14 bg-third/10 text-third rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Cardagem e Cronograma</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Remoção técnica do subpelo morto e hidratação para a pele respirar, evitando nós atrás das orelhas e reduzindo pelos pela casa.
                </p>
              </div>
              <Link to="/cronograma-pelagem-tosa" className="text-primary font-bold text-sm inline-flex items-center gap-1 hover:underline">
                Ver Cronograma de Pelagem →
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div>
                <div className="w-14 h-14 bg-pink-100 text-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Secagem 100% Sem Umidade</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Secagem cuidadosa camada por camada com soprador na temperatura correta, garantindo raiz seca e prevenindo fungos ou dermatites.
                </p>
              </div>
              <Link to="/blog/pacote-banho-e-tosa-vale-a-pena" className="text-primary font-bold text-sm inline-flex items-center gap-1 hover:underline">
                Pacotes com até 23% OFF →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais + Galeria de Fotos Reais */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Resultados Reais em Uberlândia</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                Pelagem Volumosa, Macia e Protegida o Ano Todo
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Cada Spitz Alemão tem uma textura de subpelo e densidade própria. Por isso, personalizamos a cosmética e o tempo de atendimento na Av. Floriano Peixoto, 5237 (Mall Alto Umuarama), com possibilidade de busca e entrega via <Link to="/servico-taxi-dog" className="text-primary font-bold hover:underline">Táxi Dog climatizado</Link>.
              </p>
              <div className="space-y-4 pt-2">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Corte de Unha, Tosa Higiênica e Limpeza de Ouvido Inclusos</h4>
                    <p className="text-gray-500 text-sm">Cuidados completos sem taxas extras em todo atendimento.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Manejo Humanizado e Sem Estresse</h4>
                    <p className="text-gray-500 text-sm">Atendimento com hora marcada para cãezinhos sensíveis ou tímidos.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Pacotes Mensais e Anuais (Até 23% OFF)</h4>
                    <p className="text-gray-500 text-sm">Ideal para manter o subpelo sempre solto e livre de embaraços.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <img
                src="/images/blog/spitz_alemao_tosa_tesoura_1.jpeg"
                alt="Spitz Alemão com tosa na tesoura em Uberlândia"
                className="rounded-3xl h-64 w-full object-cover object-[center_25%] shadow-lg"
              />
              <img
                src="/images/blog/spitz_alemao_tosa_tesoura_2.jpeg"
                alt="Lulu da Pomerânia pós banho e tosa na tesoura na Amor & Patas"
                className="rounded-3xl h-64 w-full object-cover object-[center_25%] shadow-lg"
              />
              <img
                src="/images/blog/spitz_alemao_tosa_tesoura_3.jpeg"
                alt="Resultado de tosa artesanal na tesoura em Spitz Alemão"
                className="rounded-3xl h-64 w-full object-cover object-[center_25%] shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
              Dúvidas Frequentes sobre Banho e Tosa em Spitz Alemão
            </h2>
            <p className="text-gray-600">Tudo o que o tutor de Lulu da Pomerânia precisa saber antes de agendar.</p>
          </div>
          <div className="space-y-4">
            {faqList.map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-linking Raças & Blog */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent/40 rounded-[2.5rem] p-8 md:p-10 border border-pink-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
                Tem outras raças em casa ou quer ler mais dicas?
              </h3>
              <p className="text-gray-600 text-sm">
                Veja nossas páginas exclusivas por raça e conteúdos completos no blog da Amor & Patas.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/banho-e-tosa-shih-tzu-uberlandia"
                className="bg-white text-gray-800 hover:text-primary font-bold text-sm px-4 py-3 rounded-xl border border-pink-100 shadow-sm inline-flex items-center gap-1.5"
              >
                Shih-Tzu <ArrowRight size={15} />
              </Link>
              <Link
                to="/banho-e-tosa-poodle-uberlandia"
                className="bg-white text-gray-800 hover:text-primary font-bold text-sm px-4 py-3 rounded-xl border border-pink-100 shadow-sm inline-flex items-center gap-1.5"
              >
                Poodle <ArrowRight size={15} />
              </Link>
              <Link
                to="/blog/tosa-spitz-alemao-tesoura-subpelo"
                className="bg-white text-gray-800 hover:text-primary font-bold text-sm px-4 py-3 rounded-xl border border-pink-100 shadow-sm inline-flex items-center gap-1.5"
              >
                Blog: Tosa na Tesoura <ArrowRight size={15} />
              </Link>
              <Link
                to="/blog/pacote-banho-e-tosa-vale-a-pena"
                className="bg-primary text-white font-bold text-sm px-4 py-3 rounded-xl shadow-sm inline-flex items-center gap-1.5 hover:bg-primary/90"
              >
                Pacote 23% OFF <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gray-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart size={32} fill="currentColor" />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
            Agende a Tosa na Tesoura do seu Spitz Alemão!
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Atendimento exclusivo no Alto Umuarama com horário reservado e opção de Táxi Dog em toda a região de Uberlândia.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl hover:bg-primary/90 transition-all inline-flex items-center gap-3"
            >
              <MessageCircle size={26} />
              Agendar pelo WhatsApp
            </a>
            <Link
              to="/servico-taxi-dog"
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-5 rounded-2xl font-bold text-lg transition-all inline-flex items-center gap-2 border border-white/15"
            >
              <Truck size={22} />
              Conhecer Táxi Dog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BanhoTosaSpitzAlemaoUberlandia;
