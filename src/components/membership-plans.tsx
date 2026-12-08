import { useId, useState } from "react";
import {
  ArrowRight,
  Award,
  Check,
  CircleDashed,
  Crown,
  Gem,
  Minus,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  MEMBERSHIP_FEATURES,
  PAXCARE_PLANS,
  formatPlanPrice,
  type MembershipFeatureValue,
  type MembershipPlanKey,
} from "@/lib/paxcare-portal";

const PLAN_ICONS: Record<MembershipPlanKey, LucideIcon> = {
  silver: Award,
  gold: Sparkles,
  platinum: Crown,
  diamond: Gem,
};

function FeatureStatus({ value }: { value: MembershipFeatureValue }) {
  const Icon = value.status === "included" ? Check : value.status === "not-included" ? Minus : CircleDashed;
  return (
    <span className={`membership-feature-status is-${value.status}`}>
      <Icon size={14} aria-hidden="true" />
      <span>{value.label}</span>
    </span>
  );
}

export function MembershipPlans({
  portalUrl,
  context = "showcase",
}: {
  portalUrl: string;
  context?: "showcase" | "account";
}) {
  const [selected, setSelected] = useState<MembershipPlanKey>("gold");
  const groupId = useId();
  const PlanName = context === "account" ? "h4" : "h3";
  const ComparisonTitle = context === "account" ? "h4" : "h3";

  return (
    <div className={`membership-plans membership-${context}`} data-membership-context={context}>
      <div className="membership-cards" role="group" aria-label="Planos PAXCARE Membership">
        {PAXCARE_PLANS.map((plan, index) => {
          const Icon = PLAN_ICONS[plan.key];
          const isSelected = selected === plan.key;
          return (
            <article
              className={`membership-card ${isSelected ? "is-selected" : ""} ${plan.featured ? "is-featured" : ""}`}
              key={plan.key}
              data-plan={plan.key}
              data-selected={isSelected}
              data-testid={`commercial-plan-${plan.key}`}
            >
              <div className="membership-card-topline">
                <span className="membership-plan-icon"><Icon size={19} aria-hidden="true" /></span>
                <span className="membership-card-badge">{isSelected ? "SELECIONADO" : plan.featured ? "EM DESTAQUE" : `0${index + 1}`}</span>
              </div>
              <PlanName>{plan.name}</PlanName>
              <p className="membership-tagline">{plan.tagline}</p>
              <div className="membership-price">
                <strong>{formatPlanPrice(plan.priceCents)}</strong>
                <span>por mês</span>
              </div>
              <p className="membership-description">{plan.description}</p>
              <ul className="membership-benefits">
                {plan.benefits.map((benefit) => <li key={benefit}><Check size={14} aria-hidden="true" />{benefit}</li>)}
              </ul>
              <Button
                type="button"
                variant="quiet"
                className="membership-select"
                aria-pressed={isSelected}
                aria-label={isSelected ? `${plan.name} selecionado` : `Selecionar ${plan.name} para destacar`}
                aria-controls={`${groupId}-comparison`}
                onClick={() => setSelected(plan.key)}
              >
                {isSelected ? <Check size={14} aria-hidden="true" /> : <span className="membership-select-dot" aria-hidden="true" />}
                {isSelected ? "Plano em destaque" : "Selecionar para comparar"}
              </Button>
              <Button asChild variant={isSelected ? "champagne" : "outline"} className="membership-cta">
                <a href={portalUrl}>Conhecer {plan.name}<ArrowRight size={15} aria-hidden="true" /></a>
              </Button>
            </article>
          );
        })}
      </div>

      <section className="membership-comparison" aria-labelledby={`${groupId}-comparison-title`}>
        <div className="membership-comparison-heading">
          <div>
            <span className="eyebrow">COMPARATIVO POR LINHA</span>
            <ComparisonTitle id={`${groupId}-comparison-title`}>Cada detalhe, no seu lugar.</ComparisonTitle>
          </div>
          <p>Perceba o que muda entre os planos sem perder o fio da comparação.</p>
        </div>
        <span className="membership-table-hint">Deslize horizontalmente para comparar todos os planos.</span>
        <div
          id={`${groupId}-comparison`}
          className="membership-table-scroll"
          role="region"
          aria-label="Tabela comparativa dos planos PAXCARE"
          tabIndex={0}
        >
          <table className="membership-table">
            <caption>Comparação de recursos entre Silver, Gold, Platinum e Diamond</caption>
            <thead>
              <tr>
                <th scope="col">Recurso</th>
                {PAXCARE_PLANS.map((plan) => (
                  <th scope="col" key={plan.key} className={selected === plan.key ? "is-selected" : ""}>
                    {plan.name}<small>{formatPlanPrice(plan.priceCents)} / mês</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MEMBERSHIP_FEATURES.map((feature) => (
                <tr key={feature.key} data-feature={feature.key}>
                  <th scope="row">{feature.label}</th>
                  {PAXCARE_PLANS.map((plan) => (
                    <td key={plan.key} className={selected === plan.key ? "is-selected" : ""}>
                      <FeatureStatus value={plan.features[feature.key]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="membership-notes">
          <p>*Percentuais, limites, créditos e condições de consumo são consultados no portal.</p>
          <p>Valores mensais. Esta vitrine não efetua contratação ou cobrança.</p>
        </div>
      </section>
    </div>
  );
}
