import data from "../data/budget-currencies.json";

const currencyNames = new Intl.DisplayNames(["en"], { type: "currency" });

export const budgetCurrencies = data.currencyCodes.map((code) => ({ code, name: currencyNames.of(code) }));

export function suggestBudgetCurrency(
  timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
  locales = globalThis.navigator?.languages ?? [],
) {
  if (Object.hasOwn(data.zoneCurrency, timeZone)) return data.zoneCurrency[timeZone];

  for (const locale of locales) {
    const region = new Intl.Locale(locale).region;
    if (Object.hasOwn(data.regionCurrency, region)) return data.regionCurrency[region];
  }
  return "";
}
