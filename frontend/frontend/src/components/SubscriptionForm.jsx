import { useState } from "react";
import { createSubscription } from "../services/subscriptionApi";

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    padding:"10px"
  },

  label: {
  fontSize: "13px",
  fontWeight: "500",
  color: "#374151",
  marginBottom: "6px",
  marginTop: "2px",
},

  input: {
    width: "100%",
    padding: "10px 12px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  },

  inputFocus: {
    borderColor: "#2563eb",
    boxShadow: "0 0 0 2px rgba(37, 99, 235, 0.15)",
  },

  row: {
    display: "flex",
    gap: "12px",
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.2s, transform 0.1s",
  },
};

const SubscriptionForm = ({ reload }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    plan: "",
    startDate: "",
    endDate: "",
  });

  const [focused, setFocused] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await createSubscription(form);
      alert("✅ Subscription created");

      setForm({
        name: "",
        email: "",
        plan: "",
        startDate: "",
        endDate: "",
      });

      reload();
    } catch (error) {
      console.error("API ERROR:", error.response?.data || error);
      alert("❌ Failed to create subscription");
    }
  };

  return (
    <form style={styles.form} onSubmit={submit}>
      {/* Name */}
      <div>
        <div style={styles.label}>Name</div>
        <input
          name="name"
          placeholder="Customer name"
          value={form.name}
          onChange={handleChange}
          onFocus={() => setFocused("name")}
          onBlur={() => setFocused(null)}
          style={{
            ...styles.input,
            ...(focused === "name" ? styles.inputFocus : {}),
          }}
        />
      </div>

      {/* Email */}
      <div>
        <div style={styles.label}>Email</div>
        <input
          name="email"
          placeholder="customer@email.com"
          value={form.email}
          onChange={handleChange}
          onFocus={() => setFocused("email")}
          onBlur={() => setFocused(null)}
          style={{
            ...styles.input,
            ...(focused === "email" ? styles.inputFocus : {}),
          }}
        />
      </div>

      {/* Plan */}
      <div>
        <div style={styles.label}>Plan</div>
        <input
          name="plan"
          placeholder="Basic / Premium"
          value={form.plan}
          onChange={handleChange}
          onFocus={() => setFocused("plan")}
          onBlur={() => setFocused(null)}
          style={{
            ...styles.input,
            ...(focused === "plan" ? styles.inputFocus : {}),
          }}
        />
      </div>

      {/* Dates */}
      <div style={styles.row}>
        <div style={{ flex: 1 }}>
          <div style={styles.label}>Start Date</div>
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            onFocus={() => setFocused("startDate")}
            onBlur={() => setFocused(null)}
            style={{
              ...styles.input,
              ...(focused === "startDate" ? styles.inputFocus : {}),
            }}
          />
        </div>

        <div style={{ flex: 1 }}>
          <div style={styles.label}>End Date</div>
          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            onFocus={() => setFocused("endDate")}
            onBlur={() => setFocused(null)}
            style={{
              ...styles.input,
              ...(focused === "endDate" ? styles.inputFocus : {}),
            }}
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        style={styles.button}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#2563eb")}
        onMouseDown={(e) => (e.target.style.transform = "scale(0.98)")}
        onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
      >
        Add Subscription
      </button>
    </form>
  );
};

export default SubscriptionForm;
