const currencySymbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
};

export default function formatCurrency(currencyCode: string) {
  return currencySymbols[currencyCode]
    ? currencySymbols[currencyCode]
    : `${currencyCode}`;
}
