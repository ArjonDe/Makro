"use client";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatNumber } from "@/lib/utils";

const tip = { contentStyle: { background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 } };
const tick = { fontSize: 11, fill: "hsl(var(--muted-foreground))" };

export function ActivityChart({ data }: { data: { day: string; richtig: number; falsch: number }[] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis dataKey="day" tick={tick} interval={1} />
          <YAxis allowDecimals={false} tick={tick} />
          <Tooltip {...tip} cursor={{ fill: "hsl(var(--muted))" }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="richtig" stackId="a" fill="hsl(var(--success))" name="richtig" radius={[0, 0, 0, 0]} />
          <Bar dataKey="falsch" stackId="a" fill="hsl(var(--destructive))" name="falsch" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

const cardColors: Record<string, string> = {
  Neu: "hsl(var(--muted-foreground))",
  Lernen: "hsl(var(--warning))",
  Wiederholen: "hsl(var(--primary))",
  Beherrscht: "hsl(var(--success))",
};

export function CardStatusChart({ data }: { data: { name: string; value: number }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="h-56">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={2} stroke="hsl(var(--card))">
            {data.map((d) => (
              <Cell key={d.name} fill={cardColors[d.name]} />
            ))}
          </Pie>
          <Tooltip {...tip} formatter={(v) => `${v} Karten (${formatNumber((Number(v) / Math.max(1, total)) * 100, 0)} %)`} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExamScoreChart({ data }: { data: { label: string; punkte: number; note: number }[] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="label" tick={tick} />
          <YAxis domain={[0, 90]} tick={tick} />
          <Tooltip {...tip} formatter={(v, n) => (n === "punkte" ? [`${formatNumber(Number(v))} P.`, "Punkte"] : [String(v), String(n)])} />
          <Line type="monotone" dataKey="punkte" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExamShareChart({ data }: { data: { label: string; y2022: number; y2023: number; y2024: number; y2025: number }[] }) {
  return (
    <div className="h-72">
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis dataKey="label" tick={tick} />
          <YAxis tick={tick} unit=" P" />
          <Tooltip {...tip} cursor={{ fill: "hsl(var(--muted))" }} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="y2022" name="2022" fill="hsl(var(--chart-1))" radius={[3, 3, 0, 0]} />
          <Bar dataKey="y2023" name="2023" fill="hsl(var(--chart-2))" radius={[3, 3, 0, 0]} />
          <Bar dataKey="y2024" name="2024" fill="hsl(var(--chart-3))" radius={[3, 3, 0, 0]} />
          <Bar dataKey="y2025" name="2025" fill="hsl(var(--chart-4))" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ShareBarChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <div className="h-64">
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ left: 8, right: 24 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
          <XAxis type="number" tick={tick} unit=" %" />
          <YAxis type="category" dataKey="name" width={140} tick={tick} />
          <Tooltip {...tip} formatter={(v) => `${v} %`} cursor={{ fill: "hsl(var(--muted))" }} />
          <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
