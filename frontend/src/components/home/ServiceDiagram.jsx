import React from "react";

const diagrams = {
  "landing-pages": <>
    <rect x="23" y="11" width="108" height="70" rx="7" />
    <path d="M23 26h108M36 38h55M36 47h75M36 57h40" />
    <rect className="diagram-accent" x="36" y="65" width="34" height="7" rx="3" />
    <path className="diagram-dots" d="M131 48h28q12 0 12-12v-9h35" />
    <path className="diagram-signal" pathLength="1" d="M131 48h28q12 0 12-12v-9h35" />
    <circle cx="211" cy="27" r="5" />
  </>,
  "custom-apps": <>
    <rect x="20" y="34" width="36" height="27" rx="6" />
    <path d="m35 42 8 5-8 5z" />
    <rect x="81" y="34" width="36" height="27" rx="6" />
    <path d="m93 47 4 4 8-8" />
    <rect x="143" y="16" width="73" height="64" rx="7" />
    <path d="M143 33h73m-61 11h24m-24 11h24m-24 11h24" />
    <path className="diagram-accent" d="M188 44h15m-15 11h15m-15 11h15" />
    <path className="diagram-dots" d="M56 47h25m36 0h26" />
    <path className="diagram-signal" pathLength="1" d="M56 47h25m36 0h26" />
  </>,
  "e-commerce": <>
    <rect x="29" y="18" width="113" height="61" rx="7" />
    <path d="M29 33h113m-95 35h18m11 0h18m11 0h18" />
    <rect x="47" y="42" width="18" height="18" rx="3" />
    <rect x="76" y="42" width="18" height="18" rx="3" />
    <rect x="105" y="42" width="18" height="18" rx="3" />
    <path d="M181 43h21l-2 18h-17zM187 44v-4a5 5 0 0 1 10 0v4" />
    <path className="diagram-dots" d="M142 53h39" />
    <path className="diagram-signal" pathLength="1" d="M142 53h39" />
  </>,
  "business-sites": <>
    <rect x="92" y="9" width="50" height="24" rx="5" />
    <rect x="24" y="59" width="50" height="24" rx="5" />
    <rect x="92" y="59" width="50" height="24" rx="5" />
    <rect x="159" y="59" width="50" height="24" rx="5" />
    <path d="M104 21h26M36 71h26m42 0h26m41 0h26" />
    <path className="diagram-dots" d="M117 33v26M49 59V46h135v13" />
    <path className="diagram-signal" pathLength="1" d="M117 33v26m0-13h67v13" />
  </>,
  "templates-custom": <>
    <rect x="31" y="15" width="81" height="56" rx="6" />
    <rect x="22" y="25" width="81" height="56" rx="6" />
    <path d="M22 38h81m-67 12h23m-23 10h30m-30 10h23" />
    <rect x="151" y="31" width="25" height="25" rx="5" />
    <rect x="187" y="31" width="25" height="25" rx="5" />
    <path d="M159 43h9m-5-5v10m32-5h9" />
    <path className="diagram-dots" d="M112 44h39m25 0h11" />
    <path className="diagram-signal" pathLength="1" d="M112 44h39m25 0h11" />
  </>,
  "ui-ux-design": <>
    <rect x="24" y="21" width="69" height="54" rx="6" />
    <path d="M24 33h69m-57 13 22 14 21-14m-43 22h32" />
    <rect x="143" y="21" width="69" height="54" rx="6" />
    <path d="M143 33h69m-56 22 12-10 8 6 12-11 10 15m-42 12h27" />
    <path className="diagram-dots" d="M93 49h50" />
    <path className="diagram-signal" pathLength="1" d="M93 49h50" />
    <circle cx="118" cy="49" r="4" />
  </>,
  "website-fixes": <>
    <rect x="23" y="20" width="69" height="55" rx="6" />
    <rect x="145" y="20" width="69" height="55" rx="6" />
    <path d="M23 33h69m53 0h69M51 48l13 12m0-12L51 60" />
    <path className="diagram-accent" d="m173 54 5 5 9-12" />
    <path className="diagram-dots" d="M92 54h53" />
    <path className="diagram-signal" pathLength="1" d="M92 54h53" />
    <circle cx="119" cy="54" r="4" />
  </>,
  "managed-hosting": <>
    <rect x="29" y="13" width="87" height="17" rx="5" />
    <rect x="29" y="39" width="87" height="17" rx="5" />
    <rect x="29" y="65" width="87" height="17" rx="5" />
    <path d="M41 21h22M41 47h22M41 73h22" />
    <path className="diagram-accent" d="M102 21h2m-2 26h2m-2 26h2" />
    <rect x="164" y="30" width="42" height="36" rx="5" />
    <path d="M176 56v-7m8 7V43m8 13V39" />
    <path className="diagram-dots" d="M116 47h48" />
    <path className="diagram-signal" pathLength="1" d="M116 47h48" />
  </>,
};

export default function ServiceDiagram({ service }) {
  return <svg className="service-diagram" viewBox="0 0 236 95" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">{diagrams[service]}</svg>;
}
