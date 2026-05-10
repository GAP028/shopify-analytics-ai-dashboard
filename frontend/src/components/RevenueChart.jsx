import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import { n } from "../theme/nocturne";

function RevenueChart({ data }) {
  const grid = "#1f2940";
  const tick = "#9aa7bd";

  return (
    <section style={styles.card} aria-label="Courbe des revenus">
      <div style={styles.header}>
        <div>
          <h3 style={styles.title}>Chiffre d’affaires sur 7 jours</h3>
          <p style={styles.meta}>
            Courbe tirée du endpoint <span style={{ color: n.cyan }}>/api/stats</span>. La forme intrigue ; la vérité
            reste du côté de votre console réseau.
          </p>
        </div>
      </div>

      <div style={styles.chartWrap}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 14, left: -4, right: 8, bottom: 6 }}>
            <defs>
              <linearGradient id="noxLineFade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={n.violet} />
                <stop offset="100%" stopColor={n.cyan} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 6" stroke={grid} strokeOpacity={0.7} vertical={false} />
            <XAxis
              dataKey="day"
              stroke={tick}
              tick={{ fill: tick, fontSize: 11, fontWeight: 560 }}
              tickLine={{ stroke: n.lineSoft }}
            />
            <YAxis
              stroke={tick}
              tick={{ fill: tick, fontSize: 11, fontWeight: 560 }}
              tickFormatter={(value) =>
                Intl.NumberFormat("fr-FR", { notation: "compact", compactDisplay: "short" }).format(value)
              }
              tickLine={{ stroke: n.lineSoft }}
            />
            <Tooltip
              formatter={(value) =>
                Intl.NumberFormat("fr-FR", {
                  style: "currency",
                  currency: "EUR",
                  maximumFractionDigits: 0
                }).format(value)
              }
              contentStyle={{
                borderRadius: "10px",
                border: `1px solid ${n.cardBorder}`,
                backgroundColor: n.cardSolid,
                color: n.text,
                boxShadow: n.shadow
              }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="url(#noxLineFade)"
              strokeWidth={2.85}
              dot={{ r: 4.2, strokeWidth: 0, fill: n.cyan }}
              activeDot={{ r: 5.5, strokeWidth: 2, stroke: "#f8fafc", fill: n.violet }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

const styles = {
  card: {
    marginTop: "14px",
    borderRadius: "14px",
    padding: "18px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: n.card,
    boxShadow: n.shadow,
    backdropFilter: "blur(16px)"
  },
  header: {
    marginBottom: "8px"
  },
  title: {
    margin: 0,
    color: n.text,
    fontWeight: 710,
    letterSpacing: "-0.015em",
    fontSize: "17px"
  },
  meta: {
    margin: "6px 0 0",
    color: n.textMuted,
    fontSize: "13px",
    maxWidth: "640px",
    lineHeight: 1.58
  },
  chartWrap: {
    width: "100%",
    height: "284px",
    paddingTop: "6px",
    cursor: "default"
  }
};

export default RevenueChart;
