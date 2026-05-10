import { useState } from "react";
import AppLayout from "./layouts/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import SummariesPage from "./pages/SummariesPage";
import MockReadinessBanner from "./components/MockReadinessBanner";
import ToastHost from "./components/ToastHost";
import { n } from "./theme/nocturne";

function App() {
  const [activeView, setActiveView] = useState("dashboard");

  return (
    <AppLayout activeView={activeView} onNavigate={setActiveView}>
      <div style={styles.page}>
        <MockReadinessBanner />

        {activeView === "dashboard" && <DashboardPage />}
        {activeView === "products" && <ProductsPage />}
        {activeView === "summaries" && <SummariesPage />}

        <footer style={styles.footer}>
          <span>React · Node.js · Express · Alain-Patrick</span>
          <span style={styles.footerRight}>Portfolio — alternance fullstack</span>
        </footer>
        <ToastHost />
      </div>
    </AppLayout>
  );
}

const styles = {
  page: {
    display: "grid",
    gap: "16px"
  },
  footer: {
    marginTop: "4px",
    padding: "16px 2px 4px",
    display: "flex",
    gap: "12px",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    rowGap: "8px",
    color: n.textMuted,
    fontSize: "13px",
    borderTop: `1px solid ${n.lineSoft}`
  },
  footerRight: {
    fontSize: "12px",
    color: n.textDim
  }
};

export default App;
