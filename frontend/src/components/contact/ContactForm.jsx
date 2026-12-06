import React, { useState } from "react";
import { ChevronDown, Send } from "lucide-react";
import { buildWhatsAppUrl, composeWhatsAppMessage } from "../../lib/whatsapp";
import { budgetCurrencies } from "../../lib/budgetCurrency";

const projectTypes = ["Business Site", "Custom App", "E-Commerce", "Landing Page", "Website Fix", "Not sure yet"];
const currencyError = "Choose a currency for your budget.";

export default function ContactForm({ settings, form, setForm }) {
  const [error, setError] = useState("");
  const update = (key) => (event) => {
    const { value } = event.target;
    setForm((previous) => ({ ...previous, [key]: value }));
    if (error === currencyError && (key === "budgetCurrency" || key === "budget")) setError("");
  };
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.brief.trim()) {
      setError("Tell me your name and a little about the project.");
      return;
    }
    if (form.budget.trim() && !form.budgetCurrency) {
      setError(currencyError);
      event.currentTarget.elements.namedItem("budgetCurrency")?.focus();
      return;
    }
    setError("");
    window.open(buildWhatsAppUrl(settings.whatsapp_number, composeWhatsAppMessage(settings.whatsapp_message, form)), "_blank", "noopener,noreferrer");
  };
  return <form className="contact-form glass" onSubmit={submit} data-testid="contact-form" noValidate>
    <div className="field"><label htmlFor="contact-name">Your name</label><input id="contact-name" value={form.name} onChange={update("name")} placeholder="What should I call you?" required data-testid="contact-name"/></div>
    <fieldset className="field project-type" data-testid="contact-project-type">
      <legend>Project type</legend>
      <div className="project-options">
        {projectTypes.map((type) => (
          <label className="project-option" key={type}>
            <input type="radio" name="projectType" value={type} checked={form.projectType === type} onChange={update("projectType")} />
            <span>{type}</span>
          </label>
        ))}
      </div>
    </fieldset>
    <div className="field">
      <label htmlFor="contact-budget">Budget amount <span className="field-optional">(optional)</span></label>
      <div className="budget-field">
        <input id="contact-budget" inputMode="decimal" value={form.budget} onChange={update("budget")} placeholder="Enter an amount" data-testid="contact-budget" />
        <div className="budget-currency">
          <select
            className="budget-currency-select"
            name="budgetCurrency"
            aria-label="Budget currency"
            aria-invalid={error === currencyError || undefined}
            aria-describedby={error === currencyError ? "contact-form-error" : undefined}
            value={form.budgetCurrency}
            onChange={update("budgetCurrency")}
            data-testid="contact-budget-currency"
          >
            <option value="">Currency</option>
            {budgetCurrencies.map(({ code, name }) => <option key={code} value={code}>{code} · {name}</option>)}
          </select>
          <span className="budget-currency-value" aria-hidden="true">{form.budgetCurrency || "Currency"}<ChevronDown size={15} /></span>
        </div>
      </div>
    </div>
    <div className="field"><label htmlFor="contact-brief">Project brief</label><textarea id="contact-brief" rows="6" value={form.brief} onChange={update("brief")} placeholder="What are you building, and what needs to change?" required data-testid="contact-brief"/></div>
    {error && <p className="form-error" id="contact-form-error" role="alert">{error}</p>}
    <button className="button button-primary" type="submit" data-testid="contact-submit" data-cursor="CHAT">Continue on WhatsApp <Send size={15}/></button>
  </form>;
}
