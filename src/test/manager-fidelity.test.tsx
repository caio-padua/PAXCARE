import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ManagerShowcase } from "@/components/manager-showcase";
import MeuPulsoCliente, { mediaExemplo } from "@/components/manager-ui/MeuPulsoCliente";
import MeusJogosCliente from "@/components/manager-ui/meus-jogos/MeusJogosCliente";
import Volante from "@/components/manager-ui/meus-jogos/Volante";
import Pedidos from "@/components/manager-ui/meus-jogos/Pedidos";
import type { PedidoVisto } from "@/components/manager-ui/meus-jogos/tipos";
import FotosCorpoCliente from "@/components/manager-ui/FotosCorpoCliente";
import { PORTAL_TABS, PORTAL_SUBTABS } from "@/lib/paxcare-portal";

describe("Manager presentation rules", () => {
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
  afterEach(() => vi.restoreAllMocks());
  it("keeps two distinct VIP subtabs without adding main tabs", () => {
    expect(PORTAL_TABS).toHaveLength(17);
    expect(PORTAL_SUBTABS.map(t => t.key)).toEqual(["boloes", "meusjogos"]);
  });
  it("accepts a voluntary example invitation, preserves it on return and permits leaving without network or storage", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    render(<ManagerShowcase />);
    fireEvent.click(screen.getByRole("tab", {name:"Grupo VIP"}));
    fireEvent.click(screen.getByTestId("grupo-vip-aceitar"));
    expect(screen.getByTestId("grupo-vip-situacao")).toHaveAttribute("data-status", "ativo");
    fireEvent.click(screen.getByTestId("club-vip-cta-meus-jogos"));
    expect(screen.queryByTestId("mj-nao-membro")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", {name:"← Voltar ao Grupo VIP"}));
    fireEvent.click(screen.getByTestId("grupo-vip-sair"));
    expect(screen.getByTestId("grupo-vip-situacao")).toHaveAttribute("data-status", "saiu");
    fireEvent.click(screen.getByTestId("club-vip-cta-meus-jogos"));
    expect(screen.getByTestId("mj-nao-membro")).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled(); expect(storageSpy).not.toHaveBeenCalled();
  });
  it("allows refusing the example invitation without assigning membership", () => {
    render(<ManagerShowcase />);
    fireEvent.click(screen.getByRole("tab", {name:"Grupo VIP"}));
    fireEvent.click(screen.getByTestId("grupo-vip-recusar"));
    expect(screen.getByTestId("grupo-vip-situacao")).toHaveAttribute("data-status", "recusou");
    expect(screen.queryByTestId("grupo-vip-sair")).not.toBeInTheDocument();
  });
  it("returns from pools to the actual origin without claiming an official receipt", () => {
    render(<ManagerShowcase />);
    fireEvent.click(screen.getByRole("tab", {name:"Início"}));
    fireEvent.click(screen.getByRole("button", {name:"Meus Bolões"}));
    expect(screen.getByTestId("sem-comprovante")).toBeInTheDocument();
    expect(screen.getByTestId("trilha-bolao").querySelector('[data-etapa="registro"]')).toHaveAttribute("data-estado","aguarda");
    fireEvent.click(screen.getByRole("button", {name:"← Voltar ao início"}));
    expect(screen.getByRole("tab", {name:"Início"})).toHaveAttribute("aria-selected","true");
  });
  it("never enables order submission or PIX for local number selection", () => {
    const fetchSpy = vi.spyOn(globalThis,"fetch");
    render(<MeusJogosCliente membro />);
    fireEvent.click(screen.getByRole("button", {name:"Dezena 01"}));
    expect(screen.getByRole("button", {name:"Dezena 01"})).toHaveAttribute("aria-pressed","true");
    expect(screen.getByTestId("mj-adicionar")).toBeDisabled();
    expect(screen.getByTestId("mj-favoritar")).toBeDisabled();
    fireEvent.click(screen.getByTestId("mj-aba-pedidos"));
    expect(screen.queryByTestId("mj-pix")).not.toBeInTheDocument();
    fireEvent.click(screen.getByTestId("mj-aba-resultados"));
    expect(screen.getByTestId("mj-resultados-estado")).toHaveAttribute("data-estado","indisponivel");
    expect(fetchSpy).not.toHaveBeenCalled();
  });
  it("computes example means without interpreting missing data as zero", () => {
    expect(mediaExemplo([null,null])).toBeNull();
    expect(mediaExemplo([100,null,120])).toBe(110);
    expect(mediaExemplo([0,10])).toBe(5);
  });
  it("records only a local synthetic pulse row and switches daily assessments", () => {
    const fetchSpy=vi.spyOn(globalThis,"fetch");
    render(<MeuPulsoCliente />);
    expect(screen.getByRole("radiogroup",{name:"Sono"})).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio",{name:"Tarde"}));
    expect(screen.getByRole("radiogroup",{name:"Energia"})).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio",{name:"Noite"}));
    expect(screen.getByRole("radiogroup",{name:"Libido"})).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Pressão máxima"),{target:{value:"120"}});
    fireEvent.change(screen.getByLabelText("Pressão mínima"),{target:{value:"80"}});
    fireEvent.click(screen.getByRole("button",{name:"Registrar exemplo"}));
    const history=screen.getByRole("region",{name:"Registros"});
    expect(within(history).getByText("120 / 80")).toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
  it("never uploads a photo or grants clinical consent", () => {
    const fetchSpy=vi.spyOn(globalThis,"fetch");
    render(<FotosCorpoCliente />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("button",{name:"Enviar fotos"})).toBeDisabled();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
  it("keeps selected numbers removable when the visual limit is reached", () => {
    const onAlternar=vi.fn(); render(<Volante min={1} max={3} maximo={2} marcadas={[1,2]} onAlternar={onAlternar} nome="Exemplo" />);
    expect(screen.getByRole("button",{name:"Dezena 03"})).toBeDisabled();
    expect(screen.getByRole("button",{name:"Dezena 01"})).not.toBeDisabled();
    fireEvent.click(screen.getByRole("button",{name:"Dezena 01"})); expect(onAlternar).toHaveBeenCalledWith(1);
  });
  it("does not show the receipt avatar for a pending order and never enables payment from supplied fixtures", () => {
    const order:PedidoVisto={id:1,modalidade:"megasena",nome:"Exemplo sintético",concurso:0,dataSorteio:"2026-12-07",totalCentavos:0,status:"aguardando_pagamento",rotulo:"Exemplo pendente",jogos:[],linhaDoTempo:[],prazos:{fechamentoOficialEm:"2026-12-07",limiteInternoEm:"2026-12-07",metaEfetivacaoEm:null},pagoEm:null,criadoEm:"2026-12-07",invoiceUrl:null,comprovante:null,falha:null,atrasadoNaMeta:false,podePagar:true,podeCancelar:true};
    const {rerender}=render(<Pedidos pedidos={[order]} carregando={false} erro="" onMudou={()=>undefined} />);
    expect(screen.queryByTestId("mj-avatar-finalizado")).not.toBeInTheDocument();
    expect(screen.getByTestId("mj-pagar")).toBeDisabled();
    rerender(<Pedidos pedidos={[{...order,status:"efetivado",podePagar:false,comprovante:{id:1,mime:"application/pdf",bytes:0,codigo:"EXEMPLO",criadoEm:"2026-12-07"}}]} carregando={false} erro="" onMudou={()=>undefined} />);
    expect(screen.getByTestId("mj-avatar-finalizado")).toBeInTheDocument();
    expect(screen.getByTestId("mj-baixar-comprovante")).toBeDisabled();
  });

});
