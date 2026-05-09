export const metadata = {
  title: "Termos de Uso — Cartwave",
  description:
    "Termos de Uso e Política de Produtos e Atividades Proibidas da Cartwave Instituição de Pagamento.",
};

const prohibitedItems = [
  "Armas e substâncias controladas: armas de fogo, munições, narcóticos e acessórios.",
  "Produtos e serviços ilegais: itens furtados, jogos de azar ilegais.",
  "Materiais perigosos: explosivos e químicos restritos.",
  "Produtos falsificados: réplicas e pirataria.",
  "Fraude acadêmica: trabalhos e redações para uso indevido.",
  "Serviços financeiros ilegais ou não autorizados: opções binárias, e-wallets não autorizadas, câmbio e seguros não autorizados.",
  "Títulos de alto risco: ICOs e CFDs.",
  "Investimentos de segurança sem autorização: metais preciosos e derivativos.",
  "Pagamentos de terceiros: subcredenciadores e facilitadores de pagamento.",
  "Pirâmide e marketing multinível.",
  "Promessas de sucesso em jogos de azar.",
  "Promoção de violência ou discriminação.",
  "Produtos sem respaldo científico.",
  "Conteúdo sem autorização e violação de direitos intelectuais.",
  "Produtos com restrições de uso/transferência.",
  "Divulgação inadequada (compra, cancelamento, etc.).",
  "Produtos com potencial de fraude: lavagem de dinheiro e terrorismo.",
  "Esquemas de enriquecimento rápido e marketing enganoso.",
  "Cursos sem reconhecimento.",
  "Produtos com preços abusivos ou proibidos por lei.",
  "Organizações sem fins lucrativos e crowdfunding (quando vedados).",
  "Produtos com rótulo alterado.",
  "Produtos de uso crítico e telecomunicações: VPNs, redes sociais, streaming.",
  "Serviços de saúde não regulamentados.",
  "Dispositivos de interferência de comunicações.",
  "Animais e produtos da vida selvagem: espécies protegidas.",
  "Pesquisa e genealogia não autorizadas.",
  "Outros específicos: leilões, encontros casuais, campanhas políticas.",
  "Produtos relacionados ao governo e lotes dos correios.",
  "Ocultação e manejo de valores ilícitos.",
];

export default function TermosPage() {
  return (
    <div className="container mx-auto px-6 pb-12 pt-28">
      <article className="space-y-10">

        <header className="space-y-3">
          <h1 className="text-3xl font-bold md:text-4xl">Termos de Uso</h1>
          <p className="max-w-3xl text-muted-foreground">
            Esta página apresenta nossos Termos de Uso e a Política de Produtos e
            Atividades Proibidas, visando conformidade legal, segurança e ética nas transações.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Apresentação</h2>
          <p className="text-muted-foreground">
            A CARTWAVE INSTITUIÇÃO DE PAGAMENTO LTDA, inscrita no CNPJ nº 33.207.641/0001-70,
            com sede em Goiânia-GO, estabelece nesta cláusula as proibições de produtos e serviços.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Política de Produtos e Atividades Proibidas</h2>
          <ul className="list-disc space-y-1 pl-6 text-muted-foreground">
            {prohibitedItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Responsabilidade da empresa parceira</h2>
          <p className="text-muted-foreground">
            A parceira deve fiscalizar e impedir violações, respondendo por perdas e danos
            decorrentes do descumprimento desta política.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Notificação e resolução de vícios</h2>
          <p className="text-muted-foreground">
            A violação implica notificação com prazo de 15 dias para sanar. Não sanado, poderá
            ocorrer rescisão imediata e responsabilização.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Disposições finais</h2>
          <p className="text-muted-foreground">
            Cumprimento da LGPD e dos prazos legais de armazenamento de dados.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Atualização da política</h2>
          <p className="text-muted-foreground">
            Esta política poderá ser revisada em caso de mudanças legais, de negócio ou de risco.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Aprovação e vigência</h2>
          <p className="text-muted-foreground">
            Aprovada pela alta administração em 19/12/2024, com vigência indeterminada.
          </p>
        </section>

      </article>
    </div>
  );
}
