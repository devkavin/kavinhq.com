export function composeWhatsAppMessage(opening, details) {
  const budget = details.budget?.trim();
  const budgetText = [details.budgetCurrency, budget].filter(Boolean).join(" ");
  const lines = [
    opening.trim(),
    "",
    `Name: ${details.name || "Not provided"}`,
    `Project type: ${details.projectType || "Not selected"}`,
    ...(budget ? [`Budget: ${budgetText}`] : []),
    `Brief: ${details.brief || "I would like to discuss the details."}`,
  ];
  return lines.join("\n");
}

export function buildWhatsAppUrl(number, message) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
