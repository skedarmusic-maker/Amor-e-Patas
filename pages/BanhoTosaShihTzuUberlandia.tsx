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

const BanhoTosaShihTzuUberlandia: React.FC = () => {
  const faqList = [
    {
      question: "Qual a diferença entre Tosa Bebê e Tosa na Tesoura para Shih-Tzu?",
      answer: "A Tosa Bebê deixa a pelagem do Shih-Tzu mais curta, uniforme e prática para o dia a dia, mantendo o rostinho arredondado e charmoso. Já a tosa na tesoura preserva mais o comprimento e o caimento sedoso do pelo longo, com acabamento artesanal."
    },
    {
      question: "Como vocês lidam com nós atrás das orelhas e na barriga do Shih-Tzu?",
      answer: "Utilizamos fluidos desembaraçantes profissionais e técnica de desembolo humanizado, sem puxões ou dor. Quando o Shih-Tzu mantém a frequência semanal ou quinzenal no pacote de banhos, os nós praticamente deixam de se formar."
    },
    {
      question: "Vocês fazem cuidados para lágrima ácida e região dos olhos?",
      answer: "Sim! Durante o banho realizamos higienização delicada da face e bigode com produtos específicos suaves para a área dos olhos, além de tosa higiênica segura nos cantinhos dos olhos para evitar que os pelos irritem a córnea."
    },
    {
      question: "Vale a pena fechar Pacote Mensal de banho e tosa para Shih-Tzu?",
      answer: "Muito! O Shih-Tzu é uma das raças que mais se beneficiam do pacote contínuo: além de descontos de até 23%, você evita custos extras com desembolo ou ter que passar a máquina zero por emergência, mantendo a pelagem sempre hidratada."
    }
  ];

  const whatsappUrl =
    "https://wa.me/5534997622017?text=Ol%C3%A1%20Amor%20%26%20Patas!%20Gostaria%20de%20agendar%20um%20Banho%20e%20Tosa%20para%20meu%20Shih-Tzu.";

  return (
    <div className="pt-24 bg-white min-h-screen">
      <SEO
        title="Banho e Tosa para Shih-Tzu em Uberlândia | Tosa Bebê e Hidratação | Amor & Patas"
        description="Cuidado especializado em banho e tosa para Shih-Tzu em Uberlândia. Tosa Bebê, tosa na tesoura, desembolo sem dor, hidratação e pacotes com até 23% OFF no Alto Umuarama."
        canonical="https://amorepataspetshop.com.br/banho-e-tosa-shih-tzu-uberlandia"
        keywords="banho e tosa shih tzu uberlandia, tosa bebe shih tzu uberlandia, desembolo shih tzu alto umuarama, hidratacao pelo longo shih tzu, pacote banho shih tzu uberlandia"
        ogImage="https://amorepataspetshop.com.br/images/Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet shop-pet shop perto de mim-banho-e-tosa-Uberlandia_Counter_13.webp"
      />

      <ServiceSchema
        serviceName="Banho e Tosa Especializado em Shih-Tzu em Uberlândia"
        description="Banho hidratante, desembolo humanizado, higienização facial, penteados e Tosa Bebê ou na tesoura para Shih-Tzu no Alto Umuarama, Uberlândia."
        url="https://amorepataspetshop.com.br/banho-e-tosa-shih-tzu-uberlandia"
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
        serviceType="Banho e Tosa Bebê para Shih-Tzu"
      />

      <FAQSchema items={faqList} id="faq-schema-shih-tzu" />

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
                <span className="text-primary font-bold">Shih-Tzu</span>
              </nav>
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <Award size={14} />
                Pelagem Sedosa, Livre de Nós e Tosa Bebê
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Banho e Tosa para <span className="text-primary">Shih-Tzu</span> em Uberlândia
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                O <strong>Shih-Tzu</strong> tem uma das pelagens mais encantadoras — e que mais exigem cuidado contínuo para não embolar. Na <strong>Amor & Patas</strong>, no Alto Umuarama, unimos <strong>Tosa Bebê</strong> na tesoura ou adaptador, higienização cuidadosa da área dos olhos e bigode, hidratação profunda e penteados delicados com total carinho.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-pink-100 flex items-center gap-2 hover:bg-primary/90 transition-all transform hover:-translate-y-1"
                >
                  <MessageCircle size={24} />
                  Agendar para meu Shih-Tzu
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
                src="/images/Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet shop-pet shop perto de mim-banho-e-tosa-Uberlandia_Counter_13.webp"
                alt="Shih-Tzu com Tosa Bebê e lacinho rosa atendido na Amor & Patas em Uberlândia"
                className="rounded-[3rem] shadow-2xl border-8 border-white w-[90%] h-[420px] object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de Destaque Pacote */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-[3rem] p-8 md:p-14 text-white">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="bg-primary text-white text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                  Economia & Pelagem Sem Nós
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold">
                  Pacote Mensal de Banho e Tosa: Até 23% de Desconto para seu Shih-Tzu
                </h2>
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                  Seguindo o cronograma semanal ou quinzenal no pacote, você evita gastos extras com desembolo ou tosas radicais, mantém seu Shih-Tzu acostumado ao atendimento sem estresse e garante conforto contínuo no horário combinado.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  to="/blog/pacote-banho-e-tosa-vale-a-pena"
                  className="w-full text-center bg-primary text-white py-4 px-8 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/30"
                >
                  Ver Vantagens do Pacote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Cards de Cuidados Específicos */}
      <section className="py-20 bg-gray-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-primary font-bold text-sm uppercase tracking-wider">Estética para Pelos Longos</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">
              Cuidados Sob Medida para o Bem-Estar do Seu Shih-Tzu
            </h2>
            <p className="text-gray-600 text-lg">
              Do rostinho limpo e cheiroso até as patinhas macias e bem aparadas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div>
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Scissors size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Tosa Bebê & Tesoura</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Acabamento delicado no rosto redondo, aparo seguro ao redor dos olhos para melhor visão e comprimento ideal para facilitar os cuidados em casa.
                </p>
              </div>
              <Link to="/servico-banho-tosa" className="text-primary font-bold text-sm inline-flex items-center gap-1 hover:underline">
                Conhecer Banho e Tosa →
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
              <div>
                <div className="w-14 h-14 bg-third/10 text-third rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Hidratação & Desembolo</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Fluidos desembaraçantes e máscaras reconstrutoras que devolvem o brilho ao pelo liso, evitando nós atrás das orelhas, peito e axilas.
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
                <h3 className="text-xl font-bold text-gray-900 mb-3">Rosto Limpo e Penteados</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Higienização cuidadosa de bigode e região ocular (auxílio no controle da lágrima ácida), além de lacinhos, gravatinhas ou topknot confortáveis.
                </p>
              </div>
              <Link to="/servico-taxi-dog" className="text-primary font-bold text-sm inline-flex items-center gap-1 hover:underline">
                Solicitar com Táxi Dog →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais + Galeria Antes e Depois */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Antes, Depois e Penteados Reais</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                Transformação Completa Sem Dor e Sem Pressa
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Sabemos que muitos Shih-Tzus chegam com nós acumulados ou receio do secador. Aqui na Amor & Patas, no Alto Umuarama, trabalhamos com manejo paciente e respeitoso, além de <Link to="/servico-taxi-dog" className="text-primary font-bold hover:underline">Táxi Dog em Uberlândia</Link> para buscar e entregar seu companheiro no conforto da sua casa.
              </p>
              <div className="space-y-4 pt-2">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Cosmética Hipoalergênica para Pele Sensível</h4>
                    <p className="text-gray-500 text-sm">Shampoos e condicionadores de pH fisiológico que evitam coceiras e irritações.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Tosa Higiênica, Corte de Unhas e Ouvidos Inclusos</h4>
                    <p className="text-gray-500 text-sm">Pacote básico completo em todos os atendimentos, sem surpresas.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Tradição em Penteados e Lacinhos Seguros</h4>
                    <p className="text-gray-500 text-sm">Elásticos de silicone que não quebram os fios nem machucam a cabecinha.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <img
                src="/images/Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet shop-pet shop perto de mim-banho-e-tosa-Uberlandia_Counter_12.webp"
                alt="Shih-Tzu finalizado com penteado e laço vermelho na Amor & Patas"
                className="rounded-3xl h-64 w-full object-cover object-[center_20%] shadow-lg"
              />
              <img
                src="/images/2/Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet shop-pet shop perto de mim-banho-e-tosa-Uberlandia_Counter_19.webp"
                alt="Shih-Tzu antes do banho e tosa para desembolo e higienização"
                className="rounded-3xl h-64 w-full object-cover object-[center_20%] shadow-lg"
              />
              <img
                src="/images/2/Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet shop-pet shop perto de mim-banho-e-tosa-Uberlandia_Counter_20.webp"
                alt="Shih-Tzu depois do banho e Tosa Bebê na Amor & Patas Uberlândia"
                className="rounded-3xl h-64 w-full object-cover object-[center_20%] shadow-lg"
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
              Dúvidas Frequentes sobre Banho e Tosa em Shih-Tzu
            </h2>
            <p className="text-gray-600">Tudo o que você precisa saber para manter a pelagem do seu Shih-Tzu sempre saudável.</p>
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
                Explore também outras raças e guias do nosso blog
              </h3>
              <p className="text-gray-600 text-sm">
                Veja como atendemos outras raças e entenda os benefícios dos nossos pacotes.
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
                to="/banho-e-tosa-poodle-uberlandia"
                className="bg-white text-gray-800 hover:text-primary font-bold text-sm px-4 py-3 rounded-xl border border-pink-100 shadow-sm inline-flex items-center gap-1.5"
              >
                Poodle <ArrowRight size={15} />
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
            Deixe seu Shih-Tzu Ainda Mais Lindo e Cheiroso!
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Agende um horário avulso ou garanta até 23% de desconto no pacote mensal com a equipe da Amor & Patas em Uberlândia.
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

export default BanhoTosaShihTzuUberlandia;
