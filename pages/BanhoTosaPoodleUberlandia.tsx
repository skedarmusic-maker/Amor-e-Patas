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
  Percent
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import ServiceSchema from '../components/ServiceSchema';
import FAQSchema from '../components/FAQSchema';

const BanhoTosaPoodleUberlandia: React.FC = () => {
  const faqList = [
    {
      question: "Quais tamanhos e estilos de tosa vocês fazem para Poodle?",
      answer: "Atendemos Poodle Toy, Micro Toy, Anão/Mini e Médio. Realizamos Tosa Bebê, estilo Teddy Bear (ursinho arredondado), Tosa Higiênica e tosas clássicas padrão da raça na tesoura, conforme a preferência do tutor."
    },
    {
      question: "Por que a escovação durante a secagem é tão importante para o Poodle?",
      answer: "O pelo cacheado do Poodle embola facilmente e cria nós apertados quando seca naturalmente. Nossa técnica de secagem escovada (fluff dry) alinha e abre cada cacho, garantindo toque aveludado e permitindo um acabamento uniforme na tesoura."
    },
    {
      question: "O banho inclui limpeza de orelhas para Poodles?",
      answer: "Sim! Por terem orelhas caídas e pelos no canal auditivo, os Poodles precisam de atenção especial para prevenir otites. A limpeza de ouvidos e o corte de unhas já vêm inclusos em todo banho sem custo extra."
    },
    {
      question: "Com que frequência o Poodle deve ir ao banho e tosa?",
      answer: "Recomendamos banhos semanais ou quinzenais (com pacotes mensais de até 23% de desconto) para manter os cachos hidratados e sem nós, e retoque de tosa a cada 30 a 45 dias."
    }
  ];

  const whatsappUrl =
    "https://wa.me/5534997622017?text=Ol%C3%A1%20Amor%20%26%20Patas!%20Gostaria%20de%20agendar%20um%20Banho%20e%20Tosa%20para%20meu%20Poodle.";

  return (
    <div className="pt-24 bg-white min-h-screen">
      <SEO
        title="Banho e Tosa para Poodle em Uberlândia | Tosa Bebê e Tesoura | Amor & Patas"
        description="Especialistas em banho e tosa para Poodle (Toy, Mini e Médio) em Uberlândia. Secagem escovada, tosa na tesoura, cuidado com orelhas e pacotes com até 23% OFF no Alto Umuarama."
        canonical="https://amorepataspetshop.com.br/banho-e-tosa-poodle-uberlandia"
        keywords="banho e tosa poodle uberlandia, tosa poodle toy uberlandia, tosa teddy bear poodle, tosa tesoura poodle alto umuarama, pet shop especialista poodle uberlandia"
        ogImage="https://amorepataspetshop.com.br/images/hero-poodle-banho-e-tosa-uberlandia.webp"
      />

      <ServiceSchema
        serviceName="Banho e Tosa Especializado em Poodle em Uberlândia"
        description="Banho hidratante com secagem escovada, tosa na tesoura (Teddy Bear, Tosa Bebê ou Padrão da Raça) e higienização auricular para Poodle em Uberlândia."
        url="https://amorepataspetshop.com.br/banho-e-tosa-poodle-uberlandia"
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
        serviceType="Banho e Tosa para Poodle"
      />

      <FAQSchema items={faqList} id="faq-schema-poodle" />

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
                <span className="text-primary font-bold">Poodle</span>
              </nav>
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <Award size={14} />
                Poodle Toy, Micro Toy, Mini e Médio
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Banho e Tosa para <span className="text-primary">Poodle</span> em Uberlândia
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                A pelagem crespa e volumosa do <strong>Poodle</strong> exige técnica refinada de escovação e modelagem para ficar macia como algodão. Na <strong>Amor & Patas</strong>, no Alto Umuarama, realizamos secagem escovada (<em>fluff dry</em>), <strong>Tosa Bebê e Teddy Bear na tesoura</strong>, além de atenção especial aos ouvidos e patinhas higiênicas.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-pink-100 flex items-center gap-2 hover:bg-primary/90 transition-all transform hover:-translate-y-1"
                >
                  <MessageCircle size={24} />
                  Agendar para meu Poodle
                </a>
                <Link
                  to="/blog/pacote-banho-e-tosa-vale-a-pena"
                  className="bg-white border-2 border-primary/20 text-primary px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary/5 transition-all flex items-center gap-2"
                >
                  <Percent size={22} />
                  Pacote até 23% OFF
                </Link>
              </div>
            </div>

            {/* Foto Hero */}
            <div className="relative flex justify-center w-full">
              <img
                src="/images/hero-poodle-banho-e-tosa-uberlandia.webp"
                alt="Poodle Toy marrom após banho e tosa na tesoura na Amor & Patas em Uberlândia"
                className="rounded-[3rem] shadow-2xl border-8 border-white w-[90%] h-[420px] object-cover object-[center_35%]"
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
                <span className="bg-primary text-white text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                  Acabamento Aveludado na Tesoura
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold">
                  Volume Uniforme, Cachos Sem Nós e Cuidado Auricular
                </h2>
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                  Como o Poodle quase não troca de pelos, os fios mortos ficam retidos nos cachos. Com hidratação regular e secagem escovada profissional, o pelo ganha textura fofinha e permite cortes simétricos sem marcas de máquina.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-primary text-white py-4 px-8 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/30"
                >
                  Solicitar Orçamento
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
            <span className="text-primary font-bold text-sm uppercase tracking-wider">Protocolo Poodle</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
              Cuidados Essenciais para Poodle Toy, Mini e Médio
            </h2>
            <p className="text-gray-600 text-lg">
              Estética apurada aliada à prevenção de nós e proteção das orelhas caídas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div>
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Scissors size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Teddy Bear, Bebê ou Padrão</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Escultura na tesoura com foco em simetria de focinho, orelhas e patinhas em pompom ou estilo moderno arredondado.
                </p>
              </div>
              <Link to="/servico-banho-tosa" className="text-primary font-bold text-sm inline-flex items-center gap-1 hover:underline">
                Conhecer Tipos de Tosa →
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div>
                <div className="w-14 h-14 bg-third/10 text-third rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Secagem Escovada (Fluff Dry)</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Escovação simultânea à secagem com produtos hidratantes para alinhar os cachos, dar volume natural e evitar o embaraço precoce.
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
                <h3 className="text-xl font-bold text-gray-900 mb-3">Limpeza de Ouvidos & Higiene</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Atenção redobrada ao canal auricular para ajudar a prevenir otites comuns na raça, além de corte de unhas e tosa higiênica inclusos.
                </p>
              </div>
              <Link to="/servico-limpeza-orelhas" className="text-primary font-bold text-sm inline-flex items-center gap-1 hover:underline">
                Sobre Limpeza de Orelhas →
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
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Poodles Atendidos na Amor & Patas</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                Beleza, Conforto e Rotina Planejada em Uberlândia
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Seja um Poodle Toy delicado ou um Poodle Médio brincalhão, nossa equipe garante manejo tranquilo na Av. Floriano Peixoto, 5237 (Mall Alto Umuarama). Também oferecemos pacotes com até 23% de desconto e busca segura com <Link to="/servico-taxi-dog" className="text-primary font-bold hover:underline">Táxi Dog</Link>.
              </p>
              <div className="space-y-4 pt-2">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Tosa Higiênica das Patinhas e Região Íntima</h4>
                    <p className="text-gray-500 text-sm">Mais higiene ao voltar dos passeios e melhor aderência no piso.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Pacotes Semanais ou Quinzenais com até 23% OFF</h4>
                    <p className="text-gray-500 text-sm">Evite nós apertados e mantenha o cãozinho acostumado com o groomer.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Produtos Hipoalergênicos para Pelos Brancos e Escuros</h4>
                    <p className="text-gray-500 text-sm">Branqueadores suaves sem corantes agressivos e realce de brilho.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <img
                src="/images/Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet shop-pet shop perto-de-mim-banho-e-tosa-Uberlandia_Counter_4.webp"
                alt="Poodle branco após banho e tosa com bandana e lacinho na Amor & Patas"
                className="rounded-3xl h-72 w-full object-cover object-[center_20%] shadow-lg"
              />
              <img
                src="/images/2/Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet shop-pet shop perto de mim-banho-e-tosa-Uberlandia_Counter_21.webp"
                alt="Paulo Cesar groomer com Poodle tosado na tesoura em Uberlândia"
                className="rounded-3xl h-72 w-full object-cover object-[center_20%] shadow-lg"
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
              Dúvidas Frequentes sobre Banho e Tosa em Poodle
            </h2>
            <p className="text-gray-600">Saiba como preservamos os cachos, a pele e os ouvidos do seu Poodle.</p>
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
                Conheça outras especialidades por raça e nosso blog
              </h3>
              <p className="text-gray-600 text-sm">
                Veja todas as opções de atendimento especializado e economize com nossos pacotes.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/banho-e-tosa-spitz-alemao-uberlandia"
                className="bg-white text-gray-800 hover:text-primary font-bold text-sm px-4 py-3 rounded-xl border border-pink-100 shadow-sm inline-flex items-center gap-1.5"
              >
                Spitz Alemão <ArrowRight size={15} />
              </Link>
              <Link
                to="/banho-e-tosa-shih-tzu-uberlandia"
                className="bg-white text-gray-800 hover:text-primary font-bold text-sm px-4 py-3 rounded-xl border border-pink-100 shadow-sm inline-flex items-center gap-1.5"
              >
                Shih-Tzu <ArrowRight size={15} />
              </Link>
              <Link
                to="/blog/pacote-banho-e-tosa-vale-a-pena"
                className="bg-primary text-white font-bold text-sm px-4 py-3 rounded-xl shadow-sm inline-flex items-center gap-1.5 hover:bg-primary/90"
              >
                <BookOpen size={15} /> Blog: Pacote 23% OFF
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
            Agende Agora o Banho e Tosa do Seu Poodle!
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Garanta horário com nosso especialista no Alto Umuarama e conheça os descontos exclusivos dos nossos pacotes mensais.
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

export default BanhoTosaPoodleUberlandia;
