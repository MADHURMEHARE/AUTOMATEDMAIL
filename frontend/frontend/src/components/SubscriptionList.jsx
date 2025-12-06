import { useState } from "react";

const styles = {
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "14px 16px",
    transition: "box-shadow 0.2s, transform 0.1s",
  },

  left: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },

  name: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#111827",
  },

  plan: {
    fontSize: "13px",
    color: "#6b7280",
  },

  badge: {
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: "600",
  },

  pagination: {
    display: "flex",
    gap: "8px",
    justifyContent: "center",
    marginTop: "20px",
    flexWrap: "wrap",
  },

  pageBtn: {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "1px solid #e5e7eb",
    backgroundColor: "#ffffff",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
  },

  activePage: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    borderColor: "#2563eb",
  },

  disabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },

  empty: {
    textAlign: "center",
    fontSize: "14px",
    color: "#6b7280",
    padding: "20px 0",
  },
};

const ITEMS_PER_PAGE = 5;

const SubscriptionList = ({ data }) => {
  const [page, setPage] = useState(1);

  if (!data.length) {
    return <div style={styles.empty}>No subscriptions available</div>;
  }

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const currentData = data.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const getStatusStyle = (status) =>
    status === "ACTIVE"
      ? { backgroundColor: "#dcfce7", color: "#166534" }
      : { backgroundColor: "#fee2e2", color: "#991b1b" };

  return (
    <>
      {/* List */}
      <div style={styles.list}>
        {currentData.map((s) => (
          <div
            key={s._id}
            style={styles.item}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 6px 18px rgba(0,0,0,0.08)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow = "none")
            }
          >
            <div style={styles.left}>
              <div style={styles.name}>{s.name}</div>
              <div style={styles.plan}>{s.plan}</div>
            </div>

            <span
              style={{
                ...styles.badge,
                ...getStatusStyle(s.status),
              }}
            >
              {s.status}
            </span>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div style={styles.pagination}>
        <button
          style={{
            ...styles.pageBtn,
            ...(page === 1 ? styles.disabled : {}),
          }}
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            style={{
              ...styles.pageBtn,
              ...(page === i + 1 ? styles.activePage : {}),
            }}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          style={{
            ...styles.pageBtn,
            ...(page === totalPages ? styles.disabled : {}),
          }}
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default SubscriptionList;
