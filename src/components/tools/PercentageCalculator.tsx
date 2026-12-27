"use client";

import { useMemo, useState } from "react";
import { Segmented, Stat } from "./ui";

type Mode = "of" | "is-what-percent" | "find-whole" | "change";

const MODES: { id: Mode; label: string }[] = [
  { id: "of", label: "X% of Y" },
  { id: "is-what-percent", label: "X is what % of Y" },
  { id: "find-whole", label: "X is Y% of what" },
  { id: "change", label: "% increase / decrease" },
];

function fmt(n: number) {
  if (!isFinite(n)) return "—";
  return n.toLocaleString(undefined, { maximumFractionDigits: 4 });
}

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("of");

  // Mode 1: X% of Y
  const [ofX, setOfX] = useState("20");
  const [ofY, setOfY] = useState("150");

  // Mode 2: X is what % of Y
  const [wpX, setWpX] = useState("30");
  const [wpY, setWpY] = useState("120");

  // Mode 3: X is Y% of what
  const [fwX, setFwX] = useState("40");
  const [fwY, setFwY] = useState("25");

  // Mode 4: change from A to B
  const [chA, setChA] = useState("80");
  const [chB, setChB] = useState("100");

  const ofResult = useMemo(() => {
    const x = parseFloat(ofX);
    const y = parseFloat(ofY);
    return (x / 100) * y;
  }, [ofX, ofY]);

  const wpResult = useMemo(() => {
    const x = parseFloat(wpX);
    const y = parseFloat(wpY);
    return (x / y) * 100;
  }, [wpX, wpY]);

  const fwResult = useMemo(() => {
    const x = parseFloat(fwX);
    const y = parseFloat(fwY);
    return (x / (y / 100));
  }, [fwX, fwY]);

  const change = useMemo(() => {
    const a = parseFloat(chA);
    const b = parseFloat(chB);
    const diff = b - a;
    const pct = (diff / Math.abs(a)) * 100;
    return { diff, pct, up: diff >= 0 };
  }, [chA, chB]);

  return (
    <div data-clarity-mask="True">
      <Segmented label="Calculation type" value={mode} options={MODES} onChange={setMode} />

      <div className="mt-5">
        {mode === "of" && (
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="of-x">
                  Percentage (%)
                </label>
                <input id="of-x" className="input" inputMode="decimal" value={ofX} onChange={(e) => setOfX(e.target.value)} />
              </div>
              <div>
                <label className="field-label" htmlFor="of-y">
                  of this number
                </label>
                <input id="of-y" className="input" inputMode="decimal" value={ofY} onChange={(e) => setOfY(e.target.value)} />
              </div>
            </div>
            <p className="mt-4 text-sm text-muted">
              {ofX || "0"}% of {ofY || "0"} is
            </p>
            <p className="mt-1 text-4xl font-extrabold tracking-tight text-brand-700">{fmt(ofResult)}</p>
          </div>
        )}

        {mode === "is-what-percent" && (
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="wp-x">
                  This number
                </label>
                <input id="wp-x" className="input" inputMode="decimal" value={wpX} onChange={(e) => setWpX(e.target.value)} />
              </div>
              <div>
                <label className="field-label" htmlFor="wp-y">
                  is what % of this number
                </label>
                <input id="wp-y" className="input" inputMode="decimal" value={wpY} onChange={(e) => setWpY(e.target.value)} />
              </div>
            </div>
            <p className="mt-4 text-sm text-muted">
              {wpX || "0"} is what percent of {wpY || "0"}?
            </p>
            <p className="mt-1 text-4xl font-extrabold tracking-tight text-brand-700">{fmt(wpResult)}%</p>
          </div>
        )}

        {mode === "find-whole" && (
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="fw-x">
                  This number
                </label>
                <input id="fw-x" className="input" inputMode="decimal" value={fwX} onChange={(e) => setFwX(e.target.value)} />
              </div>
              <div>
                <label className="field-label" htmlFor="fw-y">
                  is this % of what number
                </label>
                <input id="fw-y" className="input" inputMode="decimal" value={fwY} onChange={(e) => setFwY(e.target.value)} />
              </div>
            </div>
            <p className="mt-4 text-sm text-muted">
              {fwX || "0"} is {fwY || "0"}% of
            </p>
            <p className="mt-1 text-4xl font-extrabold tracking-tight text-brand-700">{fmt(fwResult)}</p>
          </div>
        )}

        {mode === "change" && (
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="ch-a">
                  From (original value)
                </label>
                <input id="ch-a" className="input" inputMode="decimal" value={chA} onChange={(e) => setChA(e.target.value)} />
              </div>
              <div>
                <label className="field-label" htmlFor="ch-b">
                  To (new value)
                </label>
                <input id="ch-b" className="input" inputMode="decimal" value={chB} onChange={(e) => setChB(e.target.value)} />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:w-80">
              <Stat label={change.up ? "Increase" : "Decrease"} value={`${fmt(Math.abs(change.pct))}%`} tone={change.up ? "good" : "bad"} />
              <Stat label="Difference" value={fmt(change.diff)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
