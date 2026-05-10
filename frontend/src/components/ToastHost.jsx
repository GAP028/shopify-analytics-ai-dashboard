import { useEffect, useState } from "react";
import { TOAST_EVENT } from "../utils/toast";
import { n } from "../theme/nocturne";

export default function ToastHost() {
  const [message, setMessage] = useState(null);

  useEffect(() => {
    let hideTimer;
    const onToast = (event) => {
      const next = event.detail?.message ?? "";
      setMessage(next);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setMessage(null), 2600);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!message) return null;

  return (
    <div role="status" aria-live="polite" style={wrap}>
      {message}
    </div>
  );
}

const wrap = {
  position: "fixed",
  bottom: "22px",
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: 9999,
  maxWidth: "min(92vw, 420px)",
  padding: "10px 16px",
  borderRadius: "10px",
  border: `1px solid ${n.cardBorder}`,
  backgroundColor: "rgba(15,23,42,0.92)",
  color: n.text,
  fontSize: "13px",
  fontWeight: 600,
  boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
  backdropFilter: "blur(10px)"
};
