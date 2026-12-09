import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  User,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Percent,
  Clock,
  Heart,
  ShieldCheck,
  MessageCircle,
  Scissors,
  Truck
} from 'lucide-react';
import SEO from '../../components/SEO';
import FAQSchema from '../../components/FAQSchema';

const PacoteBanhoTosaValeAPena: React.FC = () => {
  const faqList = [
    {
      question: "Como funciona o desconto de até 23% no pacote de banho e tosa?",
      answer: "Ao contratar nossos pacotes mensais ou anuais com frequência regular (semanal ou quinzenal), o valor unitário de cada banho cai progressivamente, podendo gerar uma economia de até 23% em comparação aos banhos avulsos, além de garantir prioridade na agenda."
    },
    {
      question: "Qual a frequência ideal de banho dentro do pacote?",
      answer: "Para cães que vivem dentro de casa ou possuem pelagem longa e dupla (como Shih-Tzu, Poodle e Spitz Alemão), o ideal é o banho semanal ou quinzenal. Esse intervalo mantém a pele saudável, evita o acúmulo de nós dolorosos e garante a economia do cronograma."
    },
    {
      question: "O que está incluso em todos os banhos do pacote na Amor & Patas?",
      answer: "Todo banho do pacote já inclui sem custo adicional: banho com cosméticos hipoalergênicos profissionais, corte de unhas, tosa higiênica e limpeza cuidadosa dos ouvidos."
    },
    {
      question: "Posso combinar o pacote de banho e tosa com o Táxi Dog em Uberlândia?",
      answer: "Sim! Você pode incluir o serviço de Táxi Dog climatizado no seu pacote mensal ou anual para que a nossa equipe busque e entregue seu cachorro em casa no Alto Umuarama e bairros vizinhos em Uberlândia, com horário combinado."
    }
  ];

  useEffect(() => {
    const schemaId = 'pacote-banho-tosa-blog-schema';
    let script = document.getElementById(schemaId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const schemaData = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://amorepataspetshop.com.br/blog/pacote-banho-e-tosa-vale-a-pena"
      },
      "headline": "O Nosso Pacote de Banho e Tosa: Vale a Pena para o Seu Cachorro?",
      "description": "Descubra se o pacote de banho e tosa vale a pena para o seu cachorro em Uberlândia. Economize até 23%, evite nós e desembolos e garanta conforto e praticidade no Alto Umuarama.",
      "image": "https://amorepataspetshop.com.br/images/blog/pacote-banho-e-tosa-shih-tzu.jpg",
      "author": {
        "@type": "Organization",
        "name": "Amor & Patas Pet Shop e Estética Animal",
        "url": "https://amorepataspetshop.com.br"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Amor & Patas",
        "logo": {
          "@type": "ImageObject",
          "url": "https://amorepataspetshop.com.br/images/Logo-Amor-e-Patas-Pet-Shop-e-Estetica-Animal-pet-shop-pet-shop-perto-de-mim-banho-e-tosa-Uberlandia_.webp"
        }
      },
      "datePublished": "2026-12-08",
      "dateModified": "2026-12-08"
    };

    script.textContent = JSON.stringify(schemaData);

    return () => {
      const existingScript = document.getElementById(schemaId);
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  const whatsappUrl =
    "https://wa.me/5534997622017?text=Ol%C3%A1%20Amor%20%26%20Patas!%20Vi%20o%20artigo%20sobre%20o%20Pacote%20de%20Banho%20e%20Tosa%20com%20at%C3%A9%2023%25%20de%20desconto%20e%20gostaria%20de%20um%20or%C3%A7amento%20para%20meu%20pet.";

  return (
    <div className="pt-28 bg-gray-50 min-h-screen">
      <SEO
        title="Pacote de Banho e Tosa em Uberlândia: Vale a Pena? Até 23% OFF | Amor & Patas"
        description="Descubra se o pacote de banho e tosa vale a pena para o seu cachorro em Uberlândia. Economize até 23%, evite nós e desembolos e garanta conforto e praticidade no Alto Umuarama."
        canonical="https://amorepataspetshop.com.br/blog/pacote-banho-e-tosa-vale-a-pena"
        ogType="article"
        keywords="pacote banho e tosa uberlandia, plano mensal banho e tosa uberlandia, desconto banho e tosa alto umuarama, cronograma banho e tosa cachorro, assinatura banho pet shop uberlandia"
        ogImage="https://amorepataspetshop.com.br/images/blog/pacote-banho-e-tosa-shih-tzu.jpg"
      />

      <FAQSchema items={faqList} id="faq-schema-pacote-banho-tosa" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Botão Voltar */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary font-bold hover:underline mb-8 transition-all"
        >
          <ArrowLeft size={20} />
          Voltar para o Blog
        </Link>

        <article className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-gray-100">
          {/* Cabeçalho com Foto do Shih-Tzu */}
          <div className="h-96 sm:h-[440px] w-full relative">
            <img
              src="/images/blog/pacote-banho-e-tosa-shih-tzu.jpg"
              alt="Shih-Tzu com pelagem sedosa e lacinhos após atendimento no Pacote de Banho e Tosa Amor & Patas em Uberlândia"
              className="w-full h-full object-cover object-[center_35%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="bg-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                Pacotes & Economia
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight">
                O Nosso Pacote de Banho e Tosa: Vale a Pena para o Seu Cachorro?
              </h1>
            </div>
          </div>

          {/* Meta informações */}
          <div className="flex flex-wrap items-center gap-6 px-8 md:px-12 py-6 border-b border-gray-100 bg-gray-50 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>08 de Dezembro de 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <User size={16} />
              <span>Por Amor & Patas</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles size={16} />
              <span>Estética Animal no Alto Umuarama</span>
            </div>
          </div>

          {/* Conteúdo do Artigo */}
          <div className="px-8 md:px-12 py-10 text-gray-700 leading-relaxed space-y-6">
            <p className="text-xl text-gray-600 font-medium leading-relaxed">
              Quem divide a casa e a rotina com um cãozinho sabe que manter a pelagem limpa, cheirosa e livre de nós vai muito além da estética: é uma questão direta de saúde dermatológica e bem-estar. Em Uberlândia, muitos tutores ficam na dúvida entre pagar banhos avulsos ou contratar um <strong>pacote de banho e tosa</strong>. A resposta curta é: <strong>sim, vale muito a pena</strong> — tanto para o seu bolso quanto para a tranquilidade do seu cachorro.
            </p>

            {/* 4 Pilares em Destaque */}
            <div className="my-8 bg-accent/40 border border-pink-100 rounded-[2.5rem] p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6 text-center">
                Os 4 Benefícios Reais do Pacote Amor & Patas
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
                    <Percent size={24} />
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 mb-2">
                    1. Desconto: podendo chegar a 23%
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Ao fechar o plano mensal ou anual, você reduz significativamente o valor por banho em relação ao atendimento avulso, com descontos que podem chegar a <strong>23%</strong>.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
                  <div className="w-12 h-12 bg-third/10 text-third rounded-2xl flex items-center justify-center mb-4">
                    <ShieldCheck size={24} />
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 mb-2">
                    2. Economia de verdade
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Otimize seu tempo e seu dinheiro: seguindo o cronograma indicado, você evita gastos extras com desembolo intenso, tosas radicais ou recuperação de pelagem danificada.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
                    <Clock size={24} />
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 mb-2">
                    3. Praticidade e menos estresse
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Seu cãozinho fica acostumado com todos os processos do banho e tosa, criando vínculo com o groomer, sem estresse e com atendimentos pontuais nos horários previstos.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-pink-50">
                  <div className="w-12 h-12 bg-third/10 text-third rounded-2xl flex items-center justify-center mb-4">
                    <Heart size={24} />
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 mb-2">
                    4. Conforto sob medida
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Pacote montado de acordo com a rotina diária do seu pet, atendendo às necessidades específicas de horário, higiene, saúde da pele e bem-estar.
                  </p>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-extrabold text-gray-900 pt-4 border-b border-gray-100 pb-2">
              Por que o intervalo avulso sai mais caro no médio prazo?
            </h2>
            <p>
              Quando o tutor deixa para agendar o <Link to="/servico-banho-tosa" className="text-primary font-bold hover:underline">banho e tosa em Uberlândia</Link> apenas quando o cachorro já está sujo ou com pelos embolados, o processo fica mais demorado e desconfortável para o animal. Em raças de pelos longos ou duplos — como <Link to="/banho-e-tosa-shih-tzu-uberlandia" className="text-primary font-bold hover:underline">Shih-Tzu</Link>, <Link to="/banho-e-tosa-spitz-alemao-uberlandia" className="text-primary font-bold hover:underline">Spitz Alemão</Link> e <Link to="/banho-e-tosa-poodle-uberlandia" className="text-primary font-bold hover:underline">Poodle</Link> — os nós se formam perto da pele em poucos dias sem escovação e hidratação adequadas.
            </p>
            <p>
              Com o pacote contínuo alinhado ao nosso <Link to="/cronograma-pelagem-tosa" className="text-primary font-bold hover:underline">cronograma de pelagem e tosa</Link>, a fibra capilar permanece nutrida e selada. O resultado? Zero taxa extra de desembolo, nada de precisar passar a máquina zero por emergência e uma pelagem sempre solta, brilhante e macia.
            </p>

            <h2 className="text-2xl font-extrabold text-gray-900 pt-4 border-b border-gray-100 pb-2">
              O que já vem incluso em todo banho do pacote?
            </h2>
            <p>
              Na Amor & Patas, no bairro Alto Umuarama, transparência vem em primeiro lugar. Todos os banhos do seu pacote mensal ou anual já contam com os cuidados essenciais sem cobranças surpresa:
            </p>
            <ul className="space-y-3 list-none pl-0">
              {[
                "Banho completo com linhas profissionais hipoalergênicas e pH balanceado para cães;",
                "Corte técnico das unhas para conforto das articulações e das patinhas;",
                "Tosa higiênica para manter áreas íntimas, barriga e coxins sempre limpos;",
                "Limpeza cuidadosa dos ouvidos para ajudar na prevenção de otites e mau odor;",
                "Secagem humanizada e finalização com muito carinho — e petisco após o banho!"
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <CheckCircle2 className="text-primary shrink-0 mt-1" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="text-2xl font-extrabold text-gray-900 pt-4 border-b border-gray-100 pb-2">
              Rotina corrida? Combine seu pacote com o Táxi Dog
            </h2>
            <p>
              Se o trânsito ou os horários de trabalho dificultam trazer seu companheiro até a Av. Floriano Peixoto, nosso serviço de <Link to="/servico-taxi-dog" className="text-primary font-bold hover:underline">Táxi Dog em Uberlândia</Link> pode ser integrado à sua rotina de banhos. Buscamos e levamos seu pet com veículo climatizado no Alto Umuarama, Aclimação, Marta Helena, Nossa Senhora das Graças e região. Confira também todas as informações do nosso <Link to="/pet-shop-uberlandia" className="text-primary font-bold hover:underline">pet shop em Uberlândia</Link>.
            </p>

            {/* Seção de FAQ */}
            <div className="pt-6">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6 border-b border-gray-100 pb-2">
                Dúvidas Frequentes sobre o Pacote de Banho e Tosa
              </h2>
              <div className="space-y-4">
                {faqList.map((faq, idx) => (
                  <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{faq.question}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Links para Páginas de Raças */}
            <div className="bg-accent/30 rounded-3xl p-6 sm:p-8 border border-pink-100 mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Scissors className="text-primary" size={20} />
                Conheça nossos atendimentos especializados por raça:
              </h3>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/banho-e-tosa-shih-tzu-uberlandia"
                  className="bg-white text-gray-800 hover:text-primary font-bold text-sm px-4 py-2.5 rounded-xl border border-pink-100 shadow-sm transition-colors"
                >
                  Shih-Tzu em Uberlândia →
                </Link>
                <Link
                  to="/banho-e-tosa-spitz-alemao-uberlandia"
                  className="bg-white text-gray-800 hover:text-primary font-bold text-sm px-4 py-2.5 rounded-xl border border-pink-100 shadow-sm transition-colors"
                >
                  Spitz Alemão em Uberlândia →
                </Link>
                <Link
                  to="/banho-e-tosa-poodle-uberlandia"
                  className="bg-white text-gray-800 hover:text-primary font-bold text-sm px-4 py-2.5 rounded-xl border border-pink-100 shadow-sm transition-colors"
                >
                  Poodle em Uberlândia →
                </Link>
              </div>
            </div>

            {/* CTA Final */}
            <div className="bg-gray-900 rounded-[2.5rem] p-8 sm:p-10 text-center text-white mt-12">
              <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck size={30} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Quer garantir até 23% de desconto no pacote do seu cachorro?
              </h3>
              <p className="text-gray-400 mb-8 max-w-xl mx-auto text-sm leading-relaxed">
                Fale com nossa equipe no WhatsApp, informe a raça e o porte do seu pet e monte agora o pacote ideal de banho e tosa no Alto Umuarama com horário reservado.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all inline-flex items-center gap-2 shadow-xl shadow-primary/25"
              >
                <MessageCircle size={22} />
                Solicitar Orçamento do Pacote
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default PacoteBanhoTosaValeAPena;
