"use client";
// Interaktive Elemente des Phillipskurven-Moduls
import { useMemo, useState } from "react";
import { CartesianGrid, Legend, Line, LineChart, ReferenceDot, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";

function Slider({ label, value, min, max, step, onChange, unit = "", hint }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; unit?: string; hint?: string }) {
  return (
    <label className="block space-y-1 text-sm">
      <span className="flex justify-between gap-2">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums text-primary">
          {formatNumber(value, 2)}
          {unit}
        </span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[hsl(var(--primary))]" />
      {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

const axisStyle = { fontSize: 12, fill: "hsl(var(--muted-foreground))" };
const tooltipStyle = { contentStyle: { background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 } };

function WidgetCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <Card className="my-6 border-primary/30 bg-primary/[0.03]">
      <CardHeader>
        <CardTitle className="text-base">🔬 {title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

/** π = πᵉ + (μ + z) − α·u über u = 0 … 12 % */
function curve(piE: number, muz: number, alpha: number) {
  return Array.from({ length: 25 }, (_, i) => {
    const u = i * 0.5;
    return { u, pi: Math.round((piE + muz - alpha * u) * 100) / 100 };
  });
}

/** Ursprüngliche Phillipskurve: Trade-off bei verankerten Erwartungen */
export function PcOriginal() {
  const [alpha, setAlpha] = useState(0.5);
  const [muz, setMuz] = useState(2.5);
  const [u, setU] = useState(5);
  const piE = 2;
  const data = useMemo(() => curve(piE, muz, alpha), [muz, alpha]);
  const pi = piE + muz - alpha * u;
  const un = muz / alpha;
  return (
    <WidgetCard title="Das „Menü“ der Wirtschaftspolitik" description="Modell mit verankerten Erwartungen (πᵉ = 2 %). Wähle eine Arbeitslosenquote und lies die zugehörige Inflation ab. (Illustrative Werte, keine Messdaten.)">
      <div className="grid gap-6 md:grid-cols-[1fr_240px]">
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={data} margin={{ top: 10, right: 16, bottom: 18, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="u" type="number" domain={[0, 12]} tick={axisStyle} label={{ value: "u in %", position: "insideBottom", offset: -8, ...axisStyle }} />
              <YAxis domain={[-4, 8]} tick={axisStyle} label={{ value: "π in %", angle: -90, position: "insideLeft", ...axisStyle }} />
              <Tooltip {...tooltipStyle} formatter={(v) => `${formatNumber(Number(v))} %`} labelFormatter={(l) => `u = ${l} %`} />
              <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" />
              <Line dataKey="pi" name="Phillipskurve" stroke="hsl(var(--chart-1))" strokeWidth={2.5} dot={false} isAnimationActive={false} />
              <ReferenceDot x={u} y={pi} r={6} fill="hsl(var(--chart-5))" stroke="none" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4">
          <Slider label="Gewählte Arbeitslosenquote u" value={u} min={0} max={12} step={0.5} onChange={setU} unit=" %" />
          <Slider label="Steigung α" value={alpha} min={0.2} max={1.5} step={0.05} onChange={setAlpha} />
          <Slider label="μ + z" value={muz} min={0.5} max={6} step={0.25} onChange={setMuz} unit=" %" />
          <div className="rounded-md bg-background p-3 text-sm">
            <p>
              Inflation: <b>{formatNumber(pi)} %</b>
            </p>
            <p>
              uₙ = (μ+z)/α = <b>{formatNumber(un)} %</b>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{u < un ? "u < uₙ → π > πᵉ" : u > un ? "u > uₙ → π < πᵉ" : "u = uₙ → π = πᵉ"}</p>
          </div>
        </div>
      </div>
    </WidgetCard>
  );
}

/** Verschiebung der Kurve durch Erwartungen */
export function PcExpectations() {
  const [piE, setPiE] = useState(2);
  const [muz, setMuz] = useState(2);
  const alpha = 0.4;
  const data = useMemo(() => {
    const base = curve(2, 2, alpha);
    const shifted = curve(piE, muz, alpha);
    return base.map((d, i) => ({ u: d.u, ausgang: d.pi, neu: shifted[i].pi }));
  }, [piE, muz]);
  const un0 = 2 / alpha;
  const un1 = muz / alpha;
  return (
    <WidgetCard title="Was verschiebt die Phillipskurve?" description="Ausgangslage: πᵉ = 2 %, μ + z = 2 %, α = 0,4 → uₙ = 5 % (wie Ü3.5). Verändere πᵉ und μ + z.">
      <div className="grid gap-6 md:grid-cols-[1fr_240px]">
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={data} margin={{ top: 10, right: 16, bottom: 18, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="u" type="number" domain={[0, 12]} tick={axisStyle} label={{ value: "u in %", position: "insideBottom", offset: -8, ...axisStyle }} />
              <YAxis domain={[-4, 10]} tick={axisStyle} />
              <Tooltip {...tooltipStyle} formatter={(v) => `${formatNumber(Number(v))} %`} labelFormatter={(l) => `u = ${l} %`} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <ReferenceLine x={un0} stroke="hsl(var(--chart-1))" strokeDasharray="4 4" />
              <ReferenceLine x={un1} stroke="hsl(var(--chart-5))" strokeDasharray="4 4" />
              <Line dataKey="ausgang" name="Ausgangskurve" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line dataKey="neu" name="neue Kurve" stroke="hsl(var(--chart-5))" strokeWidth={2.5} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4">
          <Slider label="Erwartete Inflation πᵉ" value={piE} min={0} max={8} step={0.5} onChange={setPiE} unit=" %" hint="πᵉ ↑ → Kurve parallel nach oben, uₙ bleibt" />
          <Slider label="μ + z" value={muz} min={0.5} max={5} step={0.25} onChange={setMuz} unit=" %" hint="μ ↑ (Ölpreis) oder z ↑ → Kurve nach oben, uₙ ↑" />
          <div className="rounded-md bg-background p-3 text-sm">
            uₙ: {formatNumber(un0)} % → <b>{formatNumber(un1)} %</b>
          </div>
        </div>
      </div>
    </WidgetCard>
  );
}

/** Simulation der Inflationsdynamik bei verankerten vs. adaptiven Erwartungen */
export function PcSimulation() {
  const [theta, setTheta] = useState(1);
  const [u, setU] = useState(4);
  const [un, setUn] = useState(5);
  const [alpha, setAlpha] = useState(0.4);
  const target = 2;
  const data = useMemo(() => {
    const rows: { t: number; pi: number; piE: number }[] = [];
    let prev = target;
    for (let t = 0; t <= 10; t++) {
      const uT = t === 0 ? un : u;
      const piE = (1 - theta) * target + theta * prev;
      const pi = piE - alpha * (uT - un);
      rows.push({ t, pi: Math.round(pi * 100) / 100, piE: Math.round(piE * 100) / 100 });
      prev = pi;
    }
    return rows;
  }, [theta, u, un, alpha]);
  return (
    <WidgetCard
      title="Simulation: verankert (θ = 0) vs. adaptiv (θ = 1)"
      description="Ab Periode 1 hält die Politik u dauerhaft auf dem gewählten Wert. πₜᵉ = (1 − θ)·π* + θ·πₜ₋₁ und πₜ = πₜᵉ − α(uₜ − uₙ), π* = 2 %."
    >
      <div className="grid gap-6 md:grid-cols-[1fr_240px]">
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={data} margin={{ top: 10, right: 16, bottom: 18, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="t" tick={axisStyle} label={{ value: "Periode t", position: "insideBottom", offset: -8, ...axisStyle }} />
              <YAxis tick={axisStyle} />
              <Tooltip {...tooltipStyle} formatter={(v) => `${formatNumber(Number(v))} %`} labelFormatter={(l) => `t = ${l}`} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <ReferenceLine y={target} stroke="hsl(var(--muted-foreground))" strokeDasharray="4 4" />
              <Line dataKey="pi" name="Inflation π" stroke="hsl(var(--chart-5))" strokeWidth={2.5} isAnimationActive={false} />
              <Line dataKey="piE" name="Erwartung πᵉ" stroke="hsl(var(--chart-1))" strokeDasharray="5 4" strokeWidth={2} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4">
          <Slider label="θ (Gewicht der Vorjahresinflation)" value={theta} min={0} max={1} step={0.1} onChange={setTheta} />
          <Slider label="Arbeitslosenquote u ab t = 1" value={u} min={2} max={9} step={0.5} onChange={setU} unit=" %" />
          <Slider label="natürliche Quote uₙ" value={un} min={3} max={8} step={0.5} onChange={setUn} unit=" %" />
          <Slider label="α" value={alpha} min={0.2} max={1.5} step={0.1} onChange={setAlpha} />
          <p className="rounded-md bg-background p-3 text-xs text-muted-foreground">
            {u < un
              ? theta === 0
                ? "Verankert: Inflation springt einmalig nach oben und bleibt dort stabil."
                : theta === 1
                  ? "Adaptiv: Inflation steigt jede Periode um α(uₙ − u) – Lohn-Preis-Spirale."
                  : "Teilweise adaptiv: Inflation steigt, nähert sich aber einem höheren Niveau."
              : u > un
                ? "u > uₙ: Inflation sinkt (bei θ = 1 jedes Jahr weiter → Deflationsgefahr)."
                : "u = uₙ: Inflation bleibt beim Ziel."}
          </p>
        </div>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-muted-foreground">
              <th className="p-1 text-left">t</th>
              {data.map((d) => (
                <th key={d.t} className="p-1 text-right">
                  {d.t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-1">π in %</td>
              {data.map((d) => (
                <td key={d.t} className="p-1 text-right tabular-nums">
                  {formatNumber(d.pi, 1)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </WidgetCard>
  );
}

/** Kurzfristige Kurven für verschiedene πᵉ und die senkrechte langfristige Phillipskurve */
export function PcLongRun() {
  const [step, setStep] = useState(0);
  const un = 5;
  const alpha = 0.5;
  const levels = [2, 4, 6, 8];
  const data = useMemo(
    () =>
      Array.from({ length: 21 }, (_, i) => {
        const u = 1 + i * 0.5;
        const row: Record<string, number> = { u };
        levels.forEach((l, k) => {
          if (k <= step) row[`pe${l}`] = Math.round((l - alpha * (u - un)) * 100) / 100;
        });
        return row;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [step],
  );
  const colors = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-5))"];
  return (
    <WidgetCard title="Friedman/Phelps: Die Kurve wandert nach oben" description="Die Politik will u = 3 % halten. Jede Runde passen sich die Erwartungen an – die kurzfristige Kurve verschiebt sich nach oben. Langfristig bleibt nur uₙ = 5 %.">
      <div className="grid gap-6 md:grid-cols-[1fr_240px]">
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={data} margin={{ top: 10, right: 16, bottom: 18, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="u" type="number" domain={[1, 11]} tick={axisStyle} label={{ value: "u in %", position: "insideBottom", offset: -8, ...axisStyle }} />
              <YAxis domain={[-2, 12]} tick={axisStyle} />
              <Tooltip {...tooltipStyle} formatter={(v) => `${formatNumber(Number(v))} %`} labelFormatter={(l) => `u = ${l} %`} />
              <ReferenceLine x={un} stroke="hsl(var(--foreground))" strokeWidth={2} label={{ value: "langfristige PC", position: "top", ...axisStyle }} />
              {levels.map((l, k) =>
                k <= step ? <Line key={l} dataKey={`pe${l}`} name={`πᵉ = ${l} %`} stroke={colors[k]} strokeWidth={2} dot={false} isAnimationActive={false} /> : null,
              )}
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-3 text-sm">
          <Slider label="Runde" value={step} min={0} max={3} step={1} onChange={setStep} />
          <p className="rounded-md bg-background p-3">
            Bei u = 3 %: π = {formatNumber(levels[step] - alpha * (3 - un))} % (πᵉ = {levels[step]} %).
            <br />
            <span className="text-xs text-muted-foreground">Nächste Runde: πᵉ steigt auf diesen Wert. Um u &lt; uₙ zu halten, muss die Inflation immer weiter steigen.</span>
          </p>
        </div>
      </div>
    </WidgetCard>
  );
}

/** PC-Kurve in Produktionsform: π − πᵉ = (α/L)(Y − Yₙ) */
export function PcOutput() {
  const [gap, setGap] = useState(2);
  const [alpha, setAlpha] = useState(0.4);
  const L = 1; // Produktionslücke in % von L ausgedrückt
  const data = useMemo(() => Array.from({ length: 21 }, (_, i) => {
    const g = -5 + i * 0.5;
    return { g, d: Math.round(((alpha / L) * g) * 100) / 100 };
  }), [alpha]);
  const d = (alpha / L) * gap;
  return (
    <WidgetCard title="PC-Kurve: Produktionslücke und Inflation" description="x-Achse: Produktionslücke (Y − Yₙ) in % des Arbeitsangebots L; y-Achse: π − πᵉ in Prozentpunkten.">
      <div className="grid gap-6 md:grid-cols-[1fr_240px]">
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={data} margin={{ top: 10, right: 16, bottom: 18, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="g" type="number" domain={[-5, 5]} tick={axisStyle} label={{ value: "(Y − Yₙ)/L in %", position: "insideBottom", offset: -8, ...axisStyle }} />
              <YAxis tick={axisStyle} />
              <Tooltip {...tooltipStyle} formatter={(v) => `${formatNumber(Number(v))} Pp`} />
              <ReferenceLine x={0} stroke="hsl(var(--muted-foreground))" label={{ value: "Yₙ", position: "top", ...axisStyle }} />
              <ReferenceLine y={0} stroke="hsl(var(--muted-foreground))" />
              <Line dataKey="d" name="π − πᵉ" stroke="hsl(var(--chart-1))" strokeWidth={2.5} dot={false} isAnimationActive={false} />
              <ReferenceDot x={gap} y={d} r={6} fill="hsl(var(--chart-5))" stroke="none" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4">
          <Slider label="Produktionslücke" value={gap} min={-5} max={5} step={0.5} onChange={setGap} unit=" %" />
          <Slider label="α" value={alpha} min={0.2} max={1.5} step={0.1} onChange={setAlpha} />
          <p className="rounded-md bg-background p-3 text-sm">
            π − πᵉ = <b>{formatNumber(d)} Pp</b>
            <br />
            <span className="text-xs text-muted-foreground">{gap > 0 ? "Positive Lücke (Boom) → Inflation über Erwartung" : gap < 0 ? "Negative Lücke (Rezession) → Inflation unter Erwartung" : "Y = Yₙ → π = πᵉ"}</span>
          </p>
        </div>
      </div>
    </WidgetCard>
  );
}

export function PhillipsWidget({ name }: { name: "pc-original" | "pc-expectations" | "pc-simulation" | "pc-longrun" | "pc-output" }) {
  switch (name) {
    case "pc-original":
      return <PcOriginal />;
    case "pc-expectations":
      return <PcExpectations />;
    case "pc-simulation":
      return <PcSimulation />;
    case "pc-longrun":
      return <PcLongRun />;
    case "pc-output":
      return <PcOutput />;
  }
}
