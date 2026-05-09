export const metadata = {
  title: "Política de Privacidade — Cartwave",
  description:
    "Saiba como a Cartwave coleta, utiliza e protege seus dados pessoais em conformidade com a LGPD.",
};

const dataCategories = [
  {
    title: "Dados coletados em nosso site",
    description:
      "Nome completo, e-mail, documento de identidade, CPF, data de nascimento, telefone, WhatsApp e endereço.",
  },
  {
    title: "Interações via WhatsApp",
    description:
      "Número de telefone, nome, imagens enviadas e conteúdo das mensagens.",
  },
  {
    title: "Dados de empresas",
    description:
      "CNPJ, razão social, endereço, telefone, e-mail, domínio, produtos, custos operacionais, margem de lucro, dados de colaboradores.",
  },
  {
    title: "Navegação",
    description:
      "Cookies, endereço IP, páginas acessadas, data e hora de acesso, dispositivo utilizado.",
  },
  {
    title: "Via API ou formulários",
    description:
      "Custos de marketing, plataformas e aplicativos utilizados, ROI, contas, campanhas, anúncios e métricas, pedidos, clientes, dados fiscais, fretes e serviços de logística.",
  },
  {
    title: "De parceiros",
    description:
      "Correspondência de identificadores, dados de possíveis fraudes, dados de geolocalização.",
  },
  {
    title: "De mídias sociais e eventos",
    description:
      "Dados públicos ou fornecidos em inscrições de eventos e perfis online.",
  },
  {
    title: "Fontes públicas",
    description: "Receita Federal, Juntas Comerciais e outros órgãos.",
  },
];

const usagePurposes = [
  "Prestação e aprimoramento dos serviços da CARTWAVE;",
  "Comunicação sobre produtos, serviços, promoções e novidades;",
  "Registro e suporte de sistemas;",
  "Parcerias comerciais e anúncios personalizados;",
  "Envio de mensagens publicitárias (com consentimento prévio);",
  "Cumprimento de obrigações legais;",
  "Defesa da CARTWAVE em processos administrativos ou judiciais.",
];

export default function PrivacidadePage() {
  return (
    <div className="container mx-auto px-6 pb-12 pt-28">
      <article className="space-y-10">

        <header className="space-y-3">
          <h1 className="text-3xl font-bold md:text-4xl">
            Política de Privacidade
          </h1>
          <p className="max-w-3xl text-muted-foreground">
            Sua privacidade é prioridade na Cartwave. Saiba como coletamos, utilizamos e
            protegemos seus dados pessoais em conformidade com a LGPD.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Controladora dos Dados</h2>
          <p className="text-muted-foreground">
            A CARTWAVE INSTITUIÇÃO DE PAGAMENTO LTDA, inscrita no CNPJ sob o nº 33.207.641/0001-70,
            com sede em Goiânia-GO, é a controladora dos dados pessoais tratados conforme esta
            Política de Privacidade.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">1. O que faz a CARTWAVE?</h2>
          <p className="text-muted-foreground">
            A Cartwave é uma instituição de pagamento que oferece soluções tecnológicas para
            empresas, incluindo API de Pix, emissão de boletos, split de pagamentos, checkout
            customizável e programa de indicações. Atuamos como intermediários financeiros,
            processando transações e fornecendo infraestrutura de pagamento para nossos clientes
            e parceiros.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">2. Como funciona o tratamento de dados</h2>
          <p className="text-muted-foreground">
            Tratamos seus dados pessoais com base em fundamentos legais previstos na Lei Geral de
            Proteção de Dados (LGPD — Lei nº 13.709/2018), incluindo consentimento, execução de
            contrato, cumprimento de obrigação legal, legítimo interesse e proteção do crédito.
            Todo tratamento é realizado com finalidade determinada, adequada e necessária.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">3. Quais dados pessoais coletamos</h2>
          {dataCategories.map((cat) => (
            <div key={cat.title} className="space-y-2">
              <h3 className="font-medium">{cat.title}</h3>
              <p className="text-muted-foreground">{cat.description}</p>
            </div>
          ))}
          <p className="text-muted-foreground">
            Também podemos utilizar dados anonimizados para relatórios de inteligência de mercado
            e melhoria contínua dos nossos serviços.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">4. Para que utilizamos os dados pessoais</h2>
          <ul className="list-disc space-y-1 pl-6 text-muted-foreground">
            {usagePurposes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">5. Com quem compartilhamos os dados</h2>
          <p className="text-muted-foreground">
            Podemos compartilhar seus dados com parceiros tecnológicos, prestadores de serviços,
            instituições financeiras e órgãos reguladores, sempre que necessário para a prestação
            dos nossos serviços ou cumprimento de obrigações legais. Não vendemos dados pessoais
            a terceiros.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">6. Como protegemos os dados pessoais</h2>
          <p className="text-muted-foreground">
            Adotamos medidas técnicas e administrativas de segurança para proteger seus dados
            contra acesso não autorizado, destruição, perda ou alteração, incluindo criptografia,
            controle de acesso, monitoramento de sistemas e treinamento de equipe.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">8. Direitos relacionados aos dados pessoais</h2>
          <p className="text-muted-foreground">
            Nos termos da LGPD, você possui os seguintes direitos: confirmação e acesso aos dados
            tratados, correção de dados incompletos ou desatualizados, anonimização, bloqueio ou
            eliminação de dados desnecessários, portabilidade, informação sobre compartilhamento,
            revogação do consentimento e oposição ao tratamento. Para exercer esses direitos,
            entre em contato conosco pelos canais disponíveis.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Política de Consentimento</h2>
          <p className="text-muted-foreground">
            Ao utilizar nossos serviços, você consente com o tratamento dos seus dados pessoais
            conforme descrito nesta Política de Privacidade. O consentimento pode ser revogado a
            qualquer momento, sem prejuízo da licitude do tratamento realizado anteriormente. Esta
            política pode ser atualizada periodicamente, e notificaremos você sobre alterações
            significativas.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">10. Canais de contato</h2>
          <p className="text-muted-foreground">
            Em caso de dúvidas e solicitações, entre em contato com o nosso Encarregado de Dados:
          </p>
          <p className="text-muted-foreground">
            📧{" "}
            <a
              href="mailto:suporte@checkoutcartwave.com.br"
              className="text-primary underline underline-offset-4"
            >
              suporte@checkoutcartwave.com.br
            </a>
          </p>
        </section>

      </article>
    </div>
  );
}
