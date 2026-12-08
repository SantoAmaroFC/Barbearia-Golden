// A coluna "beneficios" guarda um benefício por linha
export function parseBenefits(beneficios: string | null): string[] {
  return (beneficios ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

// Texto ao lado do preço: "/mês" para planos de 30 dias
export function periodLabel(dias: number): string {
  return dias === 30 ? "/mês" : `/${dias} dias`;
}
