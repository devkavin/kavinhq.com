import React from "react";

export default function BorderBeam({ variant = "orbit" }) {
  return <span className={`border-beam border-beam--${variant}`} aria-hidden="true" />;
}
