import { useEffect, useState } from "react";
import { getSubscriptions } from "../services/subscriptionApi";
import SubscriptionForm from "./SubscriptionForm";
import SubscriptionList from "./SubscriptionList";

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f8fafc, #eef2f7)",
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    color: "#1f2937",
  },

  header: {
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
  },

  headerInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "18px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1e3a8a", // Indigo-800
    letterSpacing: "-0.3px",
  },

  subtitle: {
    fontSize: "14px",
    color: "#6b7280",
    marginTop: "2px",
  },

  statBox: {
    backgroundColor: "#f1f5ff",
    color: "#1e40af",
    padding: "8px 18px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: "600",
    border: "1px solid #c7d2fe",
  },

  main: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 24px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "380px 1fr",
    gap: "28px",
    alignItems: "flex-start",
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: "14px",
    padding: "24px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "18px",
    paddingBottom: "10px",
    borderBottom: "1px solid #e5e7eb",
    color: "#111827",
  },

  footer: {
    marginTop: "40px",
    textAlign: "center",
    fontSize: "12px",
    color: "#6b7280",
    padding: "20px 0",
    borderTop: "1px solid #e5e7eb",
    backgroundColor: "#ffffff",
  },
};

const Dashboard = () => {
  const [subs, setSubs] = useState([]);

  const load = async () => {
    const res = await getSubscriptions();
    setSubs(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div>
            <h1 style={styles.title}>Subscription Manager</h1>
            <p style={styles.subtitle}>
              Monitor plans, customers & activity
            </p>
          </div>

          <div style={styles.statBox}>
            Total Subscriptions: {subs.length}
          </div>
        </div>
      </header>

      {/* Main */}
      <main style={styles.main}>
        <div style={styles.grid}>
          {/* Add Subscription */}
          <section style={styles.card}>
            <h2 style={styles.cardTitle}>Add New Subscription</h2>
            <SubscriptionForm reload={load} />
          </section>

          {/* List */}
          <section style={styles.card}>
            <h2 style={styles.cardTitle}>Active Subscriptions</h2>
            <SubscriptionList data={subs} />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        © 2025 Subscription Manager · Built with MERN Stack
      </footer>
    </div>
  );
};

export default Dashboard;
