import { ArrowRight, ChevronDown, FileHeart, FolderInput, HeartHandshake, History, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const AUTONOMY_STEPS = [
  {
    icon: FolderInput,
    title: "Comece pelo que já está com você",
    text: "Reúna exames, laudos e registros recebidos em PDF, papel ou portais diferentes. A organização pessoal não depende de pertencer a uma clínica.",
  },
  {
    icon: History,
    title: "Transforme arquivos em uma linha do tempo",
    text: "Veja resultados em sequência, encontre documentos com menos esforço e chegue à consulta com o contexto que antes ficava espalhado.",
  },
  {
    icon: Share2,
    title: "Compartilhe por escolha, não por padrão",
    text: "Na experiência apresentada, você define categorias, prazo e profissional. A conexão com uma clínica acontece somente mediante autorização.",
  },
] as const;

export function AutonomyPanel() {
  return (
    <aside id="autonomia" className="autonomy-panel" aria-labelledby="autonomy-title" data-reveal>
      <div className="autonomy-heading">
        <span className="eyebrow">AUTONOMIA B2C, DESDE O PRIMEIRO ARQUIVO</span>
        <h3 id="autonomy-title">Seu ponto de partida não precisa ser uma clínica.</h3>
        <p>O PAXCARE foi desenhado para a pessoa organizar a própria história e, depois, conectar médicos e clínicas quando isso fizer sentido.</p>
      </div>
      <ol className="autonomy-steps">
        {AUTONOMY_STEPS.map(({ icon: Icon, title, text }, index) => (
          <li key={title}>
            <span className="autonomy-step-number">0{index + 1}</span>
            <Icon size={21} />
            <h4>{title}</h4>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <div className="autonomy-action">
        <span><HeartHandshake size={17} /> Independência para começar. Interoperabilidade autorizada para avançar.</span>
        <Button asChild variant="outline"><a href="#demonstracao">Ver na demonstração <ArrowRight size={15} /></a></Button>
      </div>
    </aside>
  );
}

const FAQ_ITEMS = [
  {
    question: "Preciso ser paciente de uma clínica para começar?",
    answer: "Não. A proposta B2C do PAXCARE começa pela organização pessoal: você reúne os documentos e registros que já possui. A conexão com clínicas pelo PAXMED é uma possibilidade adicional, autorizada por você, não o requisito para compreender a experiência.",
  },
  {
    question: "O que é demonstração e o que acontece no portal existente?",
    answer: "Nesta vitrine, os exemplos são locais e usam dados fictícios, sem autenticação, persistência ou ações de produção. Os links identificados levam ao portal existente, onde o acesso e os recursos dependem da conta, do vínculo e das regras do serviço. Recursos futuros aparecem como em desenvolvimento.",
  },
  {
    question: "Como um médico pessoa física participa?",
    answer: "A jornada apresentada prevê identificação individual por Nome, CRM e CPF. O médico visualiza apenas o que o paciente autorizou, dentro das categorias e do prazo definidos. A prévia médica é demonstrativa; convites reais pertencem ao portal e ao Manager.",
  },
  {
    question: "E quando quem participa é uma clínica ou empresa de saúde?",
    answer: "Clínicas e empresas se conectam pelo PAXMED, a plataforma B2B do ecossistema. O PAXCARE preserva a experiência pessoal do paciente e do médico PF; a interoperabilidade entre os dois ambientes depende de vínculo e autorização, sem compartilhamento automático entre clínicas.",
  },
  {
    question: "Categoria do Instituto Pádua é o mesmo que plano PAXCARE?",
    answer: "Não. Prata, Ouro, Platinum e Diamond pertencem ao relacionamento com o Instituto Pádua. Essencial, Integral e as propostas Premium e Exclusive pertencem ao catálogo PAXCARE. Uma categoria não contrata plano, não gera desconto automático e não equivale ao Grupo VIP.",
  },
  {
    question: "Como planos, créditos e valores devem ser interpretados?",
    answer: "Plano define a composição comercial; créditos de IA representam quantidades de uso. Os valores Premium e Exclusive mostrados na demonstração são rascunhos, não ofertas. Preços, franquias, excedentes e descontos só se tornam oficiais quando publicados pelo catálogo Corporate; nenhuma cobrança acontece nesta vitrine.",
  },
  {
    question: "A explicação de laudos substitui uma consulta?",
    answer: "Não. O recurso existente ajuda a compreender vocabulário e preparar perguntas para o médico, sem diagnosticar, prescrever ou afirmar melhora ou piora. O texto enviado segue para o serviço de IA já integrado à prévia; por isso, use exemplos e evite dados pessoais.",
  },
] as const;

export function PaxcareFaq() {
  return (
    <section id="faq" className="section faq-section" aria-labelledby="faq-title">
      <div className="page-width faq-layout">
        <div className="faq-intro" data-reveal>
          <span className="eyebrow">PERGUNTAS QUE MERECEM RESPOSTAS CLARAS</span>
          <h2 id="faq-title">Antes de guardar sua história,<br /><em>entenda cada escolha.</em></h2>
          <p>Da autonomia do paciente à conexão com clínicas, sem confundir demonstração, serviço existente e desenvolvimento futuro.</p>
          <span className="faq-intro-note"><FileHeart size={18} /> Clareza também faz parte do cuidado.</span>
        </div>
        <div className="faq-list" data-reveal>
          {FAQ_ITEMS.map((item, index) => (
            <details key={item.question} className="faq-item" open={index === 0}>
              <summary><span>{item.question}</span><ChevronDown size={18} aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
