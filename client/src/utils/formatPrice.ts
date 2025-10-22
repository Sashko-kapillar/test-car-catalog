export const formatPrice = (num: number) =>
  num.toLocaleString("uk-UA", { minimumFractionDigits: 0 });
