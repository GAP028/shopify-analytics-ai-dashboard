import { n } from "../theme/nocturne";

function MetricCard({ title, value }) {
  return (
    <div style={styles.card}>
      <div style={styles.accentStripe} aria-hidden="true" />
      <div style={styles.content}>
        <p style={styles.title}>{title}</p>
        <p style={styles.value}>{value}</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    position: "relative",
    overflow: "hidden",
    borderRadius: "14px",
    padding: "16px",
    backgroundColor: n.card,
    border: `1px solid ${n.cardBorder}`,
    boxShadow: n.shadow,
    backdropFilter: "blur(14px)"
  },
  accentStripe: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: "3px",
    background: `linear-gradient(180deg, ${n.violet} 0%, ${n.cyan} 95%)`,
    opacity: 0.85
  },
  content: {
    paddingLeft: "12px",
    display: "flex",
    flexDirection: "column"
  },
  title: {
    margin: 0,
    fontSize: "11px",
    fontWeight: 650,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: n.textMuted
  },
  value: {
    margin: "10px 0 0",
    fontSize: "26px",
    fontWeight: 720,
    letterSpacing: "-0.022em",
    color: n.text,
    lineHeight: 1.12
  }
};

export default MetricCard;
