// Schematische Modellgrafiken (IS-LM-PC, Mundell-Fleming, WS-PS, Phillipskurve) als SVG
// Koordinaten sind normiert: x, y ∈ [0, 1], Ursprung unten links.

type Pt = [number, number];
type Tone = "base" | "shift" | "shift2" | "guide";

interface LineDef {
  p1: Pt;
  p2: Pt;
  label?: string;
  tone?: Tone;
  dashed?: boolean;
}
interface PointDef {
  at: Pt;
  label: string;
}
interface ArrowDef {
  from: Pt;
  to: Pt;
}
interface PanelDef {
  title?: string;
  xLabel: string;
  yLabel: string;
  lines: LineDef[];
  points?: PointDef[];
  arrows?: ArrowDef[];
  /** gestrichelte Hilfslinien zu den Achsen mit Beschriftung */
  ticksX?: { x: number; label: string }[];
  ticksY?: { y: number; label: string }[];
}
export interface DiagramDef {
  title: string;
  layout: "row" | "col";
  panels: PanelDef[];
  caption: string;
}

const L = (p1: Pt, p2: Pt, label?: string, tone: Tone = "base", dashed = false): LineDef => ({ p1, p2, label, tone, dashed });
const H = (y: number, label?: string, tone: Tone = "base"): LineDef => L([0.05, y], [0.95, y], label, tone, tone !== "base");
const V = (x: number, label?: string, tone: Tone = "base"): LineDef => L([x, 0.05], [x, 0.92], label, tone, tone !== "base");

/** Schnittpunkt zweier (unendlich verlängerter) Geraden */
function X(a: LineDef, b: LineDef): Pt {
  const [x1, y1] = a.p1, [x2, y2] = a.p2, [x3, y3] = b.p1, [x4, y4] = b.p2;
  const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(d) < 1e-9) return [x1, y1];
  const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d;
  return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
}
const shiftX = (l: LineDef, dx: number, label: string, tone: Tone = "shift"): LineDef => L([l.p1[0] + dx, l.p1[1]], [l.p2[0] + dx, l.p2[1]], label, tone, true);
const shiftY = (l: LineDef, dy: number, label: string, tone: Tone = "shift"): LineDef => L([l.p1[0], l.p1[1] + dy], [l.p2[0], l.p2[1] + dy], label, tone, true);

// Grundkurven
const IS = L([0.12, 0.88], [0.7, 0.12], "IS");

function islmpc(kind: "fiscal" | "monetary" | "oil" | "adaptive"): DiagramDef {
  const lm = H(0.42, "LM (r)");
  const a = X(IS, lm);
  const yn = a[0];
  const pcThroughA = L([yn - 0.33, 0.25], [yn + 0.33, 0.75], "PC");
  const piStar = 0.5;
  if (kind === "fiscal" || kind === "adaptive") {
    const is2 = shiftX(IS, 0.16, "IS'");
    const a1 = X(is2, lm);
    const lm2y = is2.p1[1] + ((yn - is2.p1[0]) * (is2.p2[1] - is2.p1[1])) / (is2.p2[0] - is2.p1[0]);
    const lm2 = H(lm2y, kind === "adaptive" ? "LM'' (r > rₙ')" : "LM' (rₙ')", "shift2");
    const lmAd = kind === "adaptive" ? [H(lm2y + 0.12, "LM' (r > rₙ')", "shift2")] : [];
    return {
      title: kind === "adaptive" ? "IS-LM-PC: G ↑ mit adaptiven Erwartungen" : "IS-LM-PC: dauerhafte Erhöhung der Staatsausgaben",
      layout: "col",
      panels: [
        {
          xLabel: "Y",
          yLabel: "r",
          lines: [IS, lm, is2, lm2, ...lmAd],
          points: [
            { at: a, label: "A" },
            { at: a1, label: "A'" },
            { at: [yn, lm2y], label: "A''" },
          ],
          arrows: [{ from: [a[0] + 0.02, a[1] + 0.06], to: [a1[0] - 0.02, a1[1] + 0.06] }],
          ticksX: [{ x: yn, label: "Yₙ" }, { x: a1[0], label: "Y'" }],
          ticksY: [{ y: 0.42, label: "rₙ" }, { y: lm2y, label: "rₙ'" }],
        },
        {
          xLabel: "Y",
          yLabel: "π − π*",
          lines: [pcThroughA, H(piStar, undefined, "guide"), V(yn, "Yₙ", "guide")],
          points: [
            { at: [yn, piStar], label: "A = A''" },
            { at: [a1[0], piStar + ((a1[0] - yn) * 0.5) / 0.66], label: "A'" },
          ],
          ticksY: [{ y: piStar, label: "0" }],
        },
      ],
      caption:
        kind === "adaptive"
          ? "Adaptive Erwartungen: Weil πᵉ mit der Vorjahresinflation steigt, muss die Zentralbank den Realzins vorübergehend über rₙ' anheben (Rezession), bevor die Inflation wieder auf π* sinkt."
          : "Kurzfristig: IS → IS', Zins konstant → Y ↑ (A → A'), π − π* > 0. Mittelfristig erhöht die Zentralbank den Zins auf den höheren natürlichen Zins rₙ' → Y = Yₙ (A''). Crowding-out der Investitionen.",
    };
  }
  if (kind === "monetary") {
    const lm2 = H(0.28, "LM' (r ↓)", "shift");
    const a1 = X(IS, lm2);
    return {
      title: "IS-LM-PC: expansive Geldpolitik",
      layout: "col",
      panels: [
        {
          xLabel: "Y",
          yLabel: "r",
          lines: [IS, lm, lm2],
          points: [
            { at: a, label: "A = A''" },
            { at: a1, label: "A'" },
          ],
          arrows: [{ from: [a[0] - 0.1, 0.41], to: [a[0] - 0.1, 0.3] }],
          ticksX: [{ x: yn, label: "Yₙ" }, { x: a1[0], label: "Y'" }],
          ticksY: [{ y: 0.42, label: "rₙ" }],
        },
        {
          xLabel: "Y",
          yLabel: "π − π*",
          lines: [pcThroughA, H(piStar, undefined, "guide"), V(yn, "Yₙ", "guide")],
          points: [
            { at: [yn, piStar], label: "A" },
            { at: [a1[0], piStar + ((a1[0] - yn) * 0.5) / 0.66], label: "A'" },
          ],
        },
      ],
      caption: "Kurzfristig: Zinssenkung → LM nach unten → Y ↑, π ↑ (A'). Mittelfristig kehrt die Zentralbank zu rₙ zurück → Y = Yₙ (Neutralität des Geldes). Bei adaptiven Erwartungen bleibt eine höhere Inflation zurück.",
    };
  }
  // Ölpreisschock: Yₙ sinkt, PC verschiebt sich nach links
  const yn2 = yn - 0.15;
  const pc2 = shiftX(pcThroughA, -0.15, "PC'");
  const lm2y = IS.p1[1] + ((yn2 - IS.p1[0]) * (IS.p2[1] - IS.p1[1])) / (IS.p2[0] - IS.p1[0]);
  return {
    title: "IS-LM-PC: dauerhafter Ölpreisschock",
    layout: "col",
    panels: [
      {
        xLabel: "Y",
        yLabel: "r",
        lines: [IS, lm, H(lm2y, "LM' (rₙ')", "shift2")],
        points: [
          { at: a, label: "A = A'" },
          { at: [yn2, lm2y], label: "A''" },
        ],
        ticksX: [{ x: yn, label: "Yₙ" }, { x: yn2, label: "Yₙ'" }],
        ticksY: [{ y: 0.42, label: "rₙ" }, { y: lm2y, label: "rₙ'" }],
      },
      {
        xLabel: "Y",
        yLabel: "π − π*",
        lines: [pcThroughA, pc2, H(piStar, undefined, "guide"), V(yn, "Yₙ", "guide"), V(yn2, "Yₙ'", "shift")],
        points: [
          { at: [yn, piStar + ((yn - yn2) * 0.5) / 0.66], label: "A'" },
          { at: [yn2, piStar], label: "A''" },
        ],
      },
    ],
    caption: "μ ↑ → uₙ ↑ → Yₙ ↓: PC verschiebt sich nach links. Bei unverändertem Zins liegt Y über Yₙ' → Inflation steigt (A'). Die Zentralbank hebt den Zins auf rₙ' → Y sinkt auf Yₙ' (A''). Auf dem Weg: Stagflation.",
  };
}

function mundellFleming(kind: "money-flex" | "money-fixed" | "money-contr" | "fiscal"): DiagramDef {
  const isC = L([0.12, 0.88], [0.72, 0.12], "IS");
  const lm = H(0.5, "LM");
  const zp = L([0.15, 0.12], [0.85, 0.88], "ZP"); // i auf y, W auf x: steigend (höheres i → Aufwertung)
  const a = X(isC, lm);
  const w0 = X(zp, lm);
  const tickW = (pt: Pt, label: string) => ({ x: pt[0], label });
  if (kind === "money-fixed") {
    return {
      title: "Offene VW: Geldpolitik bei festem Wechselkurs",
      layout: "row",
      panels: [
        { title: "Gütermarkt / Geldmarkt", xLabel: "Y", yLabel: "i", lines: [isC, lm], points: [{ at: a, label: "A" }], ticksY: [{ y: 0.5, label: "i = iᵃ" }] },
        { title: "Zinsparität", xLabel: "W", yLabel: "i", lines: [zp, lm], points: [{ at: w0, label: "A" }], ticksX: [tickW(w0, "W̄")] },
      ],
      caption: "Fester Kurs: W = W̄ = Wᵉ ⇒ i = iᵃ. Jede Zinssenkung würde abwerten; die Zentralbank muss intervenieren. LM bleibt (bzw. springt zurück) → Y, W, NX unverändert. Geldpolitik ist wirkungslos.",
    };
  }
  if (kind === "fiscal") {
    const is2 = shiftX(isC, 0.15, "IS'");
    const a1 = X(is2, lm);
    return {
      title: "Offene VW: expansive Fiskalpolitik (Zins konstant)",
      layout: "row",
      panels: [
        { title: "Gütermarkt / Geldmarkt", xLabel: "Y", yLabel: "i", lines: [isC, is2, lm], points: [{ at: a, label: "A" }, { at: a1, label: "A'" }], ticksX: [{ x: a[0], label: "Y" }, { x: a1[0], label: "Y'" }] },
        { title: "Zinsparität", xLabel: "W", yLabel: "i", lines: [zp, lm], points: [{ at: w0, label: "A = A'" }], ticksX: [tickW(w0, "W")] },
      ],
      caption: "IS → IS', Zins unverändert ⇒ W unverändert (Zinsparität). Y steigt, Importe steigen → NX sinkt. Bei festem Kurs ist Fiskalpolitik voll wirksam.",
    };
  }
  const contr = kind === "money-contr";
  const lm2 = H(contr ? 0.65 : 0.35, contr ? "LM' (i ↑)" : "LM' (i ↓)", "shift");
  const isW = shiftX(isC, contr ? -0.06 : 0.06, contr ? "IS (W ↑)" : "IS (W ↓)", "shift2");
  const a1 = X(isW, lm2);
  const w1 = X(zp, lm2);
  return {
    title: contr ? "Offene VW: kontraktive Geldpolitik, flexibler Kurs" : "Offene VW: expansive Geldpolitik, flexibler Kurs",
    layout: "row",
    panels: [
      {
        title: "Gütermarkt / Geldmarkt",
        xLabel: "Y",
        yLabel: "i",
        lines: [isC, lm, lm2, isW],
        points: [{ at: a, label: "A" }, { at: a1, label: "A'" }],
        ticksX: [{ x: a[0], label: "Y" }, { x: a1[0], label: "Y'" }],
        ticksY: [{ y: 0.5, label: "i₀" }, { y: lm2.p1[1], label: "i₁" }],
      },
      { title: "Zinsparität", xLabel: "W", yLabel: "i", lines: [zp, lm, lm2], points: [{ at: w0, label: "A" }, { at: w1, label: "A'" }], ticksX: [tickW(w0, "W₀"), tickW(w1, "W₁")] },
    ],
    caption: contr
      ? "Zinserhöhung → Aufwertung (W ↑, Zinsparität). Zinskanal (I ↓) und Wechselkurskanal (NX ↓) senken Y. NX insgesamt unbestimmt (Aufwertung senkt, geringeres Y erhöht NX)."
      : "Zinssenkung → Abwertung (W ↓, Zinsparität). Zinskanal (I ↑) und Wechselkurskanal (NX ↑) erhöhen Y; die IS verschiebt sich durch die Abwertung zusätzlich nach rechts. NX insgesamt unbestimmt.",
  };
}

function wsps(): DiagramDef {
  const ws = L([0.1, 0.85], [0.9, 0.2], "WS");
  const ws2 = shiftY(ws, -0.15, "WS' (z ↓)");
  const ps = H(0.45, "PS = 1/(1+μ)");
  const a = X(ws, ps);
  const a1 = X(ws2, ps);
  return {
    title: "Arbeitsmarkt: WS-PS-Modell",
    layout: "row",
    panels: [
      {
        xLabel: "u",
        yLabel: "W/P",
        lines: [ws, ws2, ps],
        points: [{ at: a, label: "A" }, { at: a1, label: "A'" }],
        ticksX: [{ x: a[0], label: "uₙ" }, { x: a1[0], label: "uₙ'" }],
      },
    ],
    caption: "Lohnsetzung (WS) fällt in u, Preissetzung (PS) ist horizontal bei 1/(1+μ). Schnittpunkt = natürliche Arbeitslosenquote uₙ. Sinkt z (z. B. Arbeitslosengeld ↓), verschiebt sich WS nach unten → uₙ sinkt. Steigt μ, verschiebt sich PS nach unten → uₙ steigt.",
  };
}

function phillips(): DiagramDef {
  const pc = L([0.1, 0.85], [0.85, 0.15], "PC (πᵉ = π*)");
  const pc2 = shiftY(pc, 0.18, "PC' (πᵉ ↑)");
  const un = 0.5;
  return {
    title: "Phillipskurve: kurzfristig vs. langfristig",
    layout: "row",
    panels: [
      {
        xLabel: "u",
        yLabel: "π",
        lines: [pc, pc2, V(un, "langfristige PC", "shift2")],
        points: [
          { at: X(pc, V(un)), label: "A" },
          { at: X(pc, V(0.32)), label: "B" },
          { at: X(pc2, V(0.32)), label: "C" },
        ],
        ticksX: [{ x: un, label: "uₙ" }, { x: 0.32, label: "u < uₙ" }],
      },
    ],
    caption: "Bei verankerten Erwartungen ist ein Punkt wie B dauerhaft möglich. Passen sich die Erwartungen an (adaptiv), verschiebt sich die Kurve nach oben (C): u < uₙ erfordert immer höhere Inflation. Langfristig ist die Phillipskurve senkrecht bei uₙ (NAIRU).",
  };
}

export const diagramPresets: Record<string, () => DiagramDef> = {
  "islmpc-fiscal": () => islmpc("fiscal"),
  "islmpc-monetary": () => islmpc("monetary"),
  "islmpc-oil": () => islmpc("oil"),
  "islmpc-adaptive": () => islmpc("adaptive"),
  "mf-money-flex": () => mundellFleming("money-flex"),
  "mf-money-fixed": () => mundellFleming("money-fixed"),
  "mf-money-contr": () => mundellFleming("money-contr"),
  "mf-fiscal": () => mundellFleming("fiscal"),
  wsps,
  phillips,
};

const toneClass: Record<Tone, string> = {
  base: "stroke-foreground",
  shift: "stroke-primary",
  shift2: "stroke-[hsl(var(--chart-3))]",
  guide: "stroke-muted-foreground",
};
const toneFill: Record<Tone, string> = {
  base: "fill-foreground",
  shift: "fill-primary",
  shift2: "fill-[hsl(var(--chart-3))]",
  guide: "fill-muted-foreground",
};

const W = 320;
const HGT = 220;
const PAD = 34;
const sx = (x: number) => PAD + x * (W - PAD - 12);
const sy = (y: number) => HGT - PAD - y * (HGT - PAD - 12);

function Panel({ p, id }: { p: PanelDef; id: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${HGT}`} className="w-full max-w-[420px]" role="img" aria-label={p.title ?? `${p.yLabel}-${p.xLabel}-Diagramm`}>
      <defs>
        <marker id={`arr-${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fill-foreground" />
        </marker>
      </defs>
      {p.title && (
        <text x={W / 2} y={12} textAnchor="middle" className="fill-muted-foreground text-[10px]">
          {p.title}
        </text>
      )}
      {/* Achsen */}
      <line x1={PAD} y1={HGT - PAD} x2={W - 8} y2={HGT - PAD} className="stroke-foreground" strokeWidth={1.2} markerEnd={`url(#arr-${id})`} />
      <line x1={PAD} y1={HGT - PAD} x2={PAD} y2={8} className="stroke-foreground" strokeWidth={1.2} markerEnd={`url(#arr-${id})`} />
      <text x={W - 10} y={HGT - PAD + 16} textAnchor="end" className="fill-foreground text-[12px] italic">
        {p.xLabel}
      </text>
      <text x={PAD - 6} y={14} textAnchor="end" className="fill-foreground text-[12px] italic">
        {p.yLabel}
      </text>
      {p.ticksX?.map((t, i) => (
        <g key={`tx${i}`}>
          <line x1={sx(t.x)} y1={HGT - PAD} x2={sx(t.x)} y2={HGT - PAD + 4} className="stroke-foreground" />
          <text x={sx(t.x)} y={HGT - PAD + 15} textAnchor="middle" className="fill-muted-foreground text-[10px]">
            {t.label}
          </text>
        </g>
      ))}
      {p.ticksY?.map((t, i) => (
        <g key={`ty${i}`}>
          <line x1={PAD - 4} y1={sy(t.y)} x2={PAD} y2={sy(t.y)} className="stroke-foreground" />
          <text x={PAD - 6} y={sy(t.y) + 3} textAnchor="end" className="fill-muted-foreground text-[10px]">
            {t.label}
          </text>
        </g>
      ))}
      {p.lines.map((l, i) => {
        const tone = l.tone ?? "base";
        return (
          <g key={`l${i}`}>
            <line
              x1={sx(l.p1[0])}
              y1={sy(l.p1[1])}
              x2={sx(l.p2[0])}
              y2={sy(l.p2[1])}
              className={toneClass[tone]}
              strokeWidth={tone === "guide" ? 1 : 2}
              strokeDasharray={l.dashed || tone === "guide" ? "5 4" : undefined}
            />
            {l.label && (
              <text x={sx(l.p2[0]) + 2} y={sy(l.p2[1]) - 4} textAnchor={l.p2[0] > 0.8 ? "end" : "start"} className={`${toneFill[tone]} text-[10px] font-medium`}>
                {l.label}
              </text>
            )}
          </g>
        );
      })}
      {p.arrows?.map((a, i) => (
        <line key={`a${i}`} x1={sx(a.from[0])} y1={sy(a.from[1])} x2={sx(a.to[0])} y2={sy(a.to[1])} className="stroke-primary" strokeWidth={1.5} markerEnd={`url(#arr-${id})`} />
      ))}
      {p.points?.map((pt, i) => (
        <g key={`p${i}`}>
          <circle cx={sx(pt.at[0])} cy={sy(pt.at[1])} r={3.5} className="fill-background stroke-foreground" strokeWidth={1.5} />
          <text x={sx(pt.at[0]) + 6} y={sy(pt.at[1]) - 6} className="fill-foreground text-[10px] font-semibold">
            {pt.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function ModelDiagram({ preset }: { preset: string }) {
  const make = diagramPresets[preset];
  if (!make) return null;
  const d = make();
  return (
    <figure className="my-4 rounded-lg border bg-card p-4">
      <figcaption className="mb-2 text-sm font-semibold">{d.title}</figcaption>
      <div className={d.layout === "row" ? "grid gap-4 sm:grid-cols-2" : "grid gap-2"}>
        {d.panels.map((p, i) => (
          <div key={i} className="flex justify-center">
            <Panel p={p} id={`${preset}-${i}`} />
          </div>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{d.caption}</p>
    </figure>
  );
}
