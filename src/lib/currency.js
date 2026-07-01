const formatter = new Intl.NumberFormat("en-BD", {
  maximumFractionDigits: 0,
});

export function formatBDT(amount) {
  return `৳${formatter.format(Math.round(amount || 0))}`;
}
