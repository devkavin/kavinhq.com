import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import useReducedMotion from "../../hooks/useReducedMotionPreference";
import Reveal from "../motion/Reveal";

const BorderBeam = lazy(() => import("../../vendor/border-beam/BorderBeam"));

export default function ContactBand() {
  const reduced = useReducedMotion();
  const [sweeping, setSweeping] = useState(false);
  const sweepTimer = useRef();

  useEffect(() => () => clearTimeout(sweepTimer.current), []);

  const startSweep = () => {
    if (!reduced && !window.matchMedia("(forced-colors: active)").matches) setSweeping(true);
  };
  const stopSweep = () => {
    clearTimeout(sweepTimer.current);
    setSweeping(false);
  };

  return (
    <section className="ui-shell" aria-labelledby="home-contact-heading">
      <Reveal className="studio-contact">
        <h2 id="home-contact-heading">Have a project in mind?</h2>
        <div className="contact-cta-wrap">
          <Link
            className="button button-primary contact-cta"
            to="/contact"
            onPointerEnter={(event) => { if (event.pointerType === "mouse") startSweep(); }}
            onPointerLeave={stopSweep}
            onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) startSweep(); }}
            onBlur={stopSweep}
          >
            Start a project <ArrowRight size={17} aria-hidden="true" />
          </Link>
          {!reduced && sweeping && (
            <Suspense fallback={null}>
              <BorderBeam
                className="contact-cta-beam"
                aria-hidden="true"
                look="dither"
                colorVariant="mono"
                size="sm"
                strength={0.72}
                duration={1.5}
                borderRadius={999}
                onActivate={() => { sweepTimer.current = window.setTimeout(stopSweep, 900); }}
              >
                <span />
              </BorderBeam>
            </Suspense>
          )}
        </div>
      </Reveal>
    </section>
  );
}
