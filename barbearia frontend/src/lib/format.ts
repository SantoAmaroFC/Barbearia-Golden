const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

// O Postgres devolve colunas "numeric" como texto (ex.: "50.00"), por isso aceita string
export function formatPrice(value: string | number): string {
  return brl.format(Number(value));
}
