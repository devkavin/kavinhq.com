import React from "react";
import { Check } from "lucide-react";

const items = ["Performance built in", "Search-ready structure", "You own the site"];

export default function TrustRow() {
  return (
    <ul className="studio-trust ui-shell" aria-label="What you can expect">
      {items.map((item, index) => (
        <li key={item} data-testid={`trust-item-${index + 1}`}>
          <Check size={17} aria-hidden="true" /> {item}
        </li>
      ))}
    </ul>
  );
}
