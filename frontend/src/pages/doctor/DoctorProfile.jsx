import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function DoctorProfile() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    specialization: "",
    experience: "",
    consultationFee: "",
    availableDays: [],
    availableFrom: "",
    availableTo: "",
  });

  /* =========================
     LOAD PROFILE
  ========================= */

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "/doctors/profile"
      );

      const doctor =
        response.data?.doctor;

      if (!doctor) {
        throw new Error(
          "Doctor profile not found"
        );
      }

      setForm({
        name: doctor.name || "",
        phone: doctor.phone || "",
        specialization:
          doctor.specialization || "",
        experience:
          doctor.experience ?? "",
        consultationFee:
          doctor.consultationFee ?? "",
        availableDays:
          Array.isArray(doctor.availableDays)
            ? doctor.availableDays
            : [],
        availableFrom:
          doctor.availableFrom || "",
        availableTo:
          doctor.availableTo || "",
      });
    } catch (err) {
      console.error(
        "LOAD PROFILE ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to load doctor profile"
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     INPUT CHANGE
  ========================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =========================
     DAY SELECT
  ========================= */

  const toggleDay = (day) => {
    setForm((prev) => {
      const exists =
        prev.availableDays.includes(day);

      return {
        ...prev,
        availableDays: exists
          ? prev.availableDays.filter(
              (item) => item !== day
            )
          : [...prev.availableDays, day],
      };
    });
  };

  /* =========================
     SAVE PROFILE
  ========================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!form.name.trim()) {
      setError("Name is required");
      return;
    }

    if (!form.phone.trim()) {
      setError("Phone number is required");
      return;
    }

    if (
      form.experience !== "" &&
      Number(form.experience) < 0
    ) {
      setError(
        "Experience cannot be negative"
      );
      return;
    }

    if (
      form.consultationFee !== "" &&
      Number(form.consultationFee) < 0
    ) {
      setError(
        "Consultation fee cannot be negative"
      );
      return;
    }

    try {
      setSaving(true);

      const response = await api.put(
        "/doctors/profile",
        {
          name: form.name.trim(),
          phone: form.phone.trim(),
          specialization:
            form.specialization.trim(),
          experience:
            form.experience === ""
              ? 0
              : Number(form.experience),
          consultationFee:
            form.consultationFee === ""
              ? 0
              : Number(form.consultationFee),
          availableDays:
            form.availableDays,
          availableFrom:
            form.availableFrom,
          availableTo:
            form.availableTo,
        }
      );

      const doctor =
        response.data?.doctor;

      if (doctor) {
        setForm({
          name: doctor.name || "",
          phone: doctor.phone || "",
          specialization:
            doctor.specialization || "",
          experience:
            doctor.experience ?? 0,
          consultationFee:
            doctor.consultationFee ?? 0,
          availableDays:
            Array.isArray(doctor.availableDays)
              ? doctor.availableDays
              : [],
          availableFrom:
            doctor.availableFrom || "",
          availableTo:
            doctor.availableTo || "",
        });
      }

      setMessage(
        "Profile updated successfully!"
      );
    } catch (err) {
      console.error(
        "UPDATE PROFILE ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Failed to update profile"
      );
    } finally {
      setSaving(false);
    }
  };

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <div style={styles.center}>
        <div style={styles.spinner}>
          Loading profile...
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}

      <div style={styles.header}>
        <div>
          <div style={styles.logo}>
            🏥 MediCare
          </div>

          <div style={styles.subtitle}>
            Doctor Profile
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            navigate("/doctor-dashboard")
          }
          style={styles.backButton}
        >
          ← Dashboard
        </button>
      </div>

      {/* CONTENT */}

      <div style={styles.container}>
        <div style={styles.card}>
          <div style={styles.profileIcon}>
            👨‍⚕️
          </div>

          <h1 style={styles.title}>
            Doctor Profile
          </h1>

          <p style={styles.description}>
            Manage your professional information
            and appointment availability.
          </p>

          {message && (
            <div style={styles.success}>
              ✓ {message}
            </div>
          )}

          {error && (
            <div style={styles.error}>
              ✕ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* BASIC INFORMATION */}

            <h2 style={styles.sectionTitle}>
              Basic Information
            </h2>

            <div style={styles.grid}>
              <div style={styles.field}>
                <label style={styles.label}>
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Dr. John Smith"
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Phone Number
                </label>

                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                  style={styles.input}
                />
              </div>
            </div>

            {/* PROFESSIONAL INFORMATION */}

            <h2 style={styles.sectionTitle}>
              Professional Information
            </h2>

            <div style={styles.grid}>
              <div style={styles.field}>
                <label style={styles.label}>
                  Specialization
                </label>

                <input
                  type="text"
                  name="specialization"
                  value={
                    form.specialization
                  }
                  onChange={handleChange}
                  placeholder="Cardiologist"
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Experience (Years)
                </label>

                <input
                  type="number"
                  name="experience"
                  min="0"
                  value={form.experience}
                  onChange={handleChange}
                  placeholder="5"
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Consultation Fee (₹)
                </label>

                <input
                  type="number"
                  name="consultationFee"
                  min="0"
                  value={
                    form.consultationFee
                  }
                  onChange={handleChange}
                  placeholder="500"
                  style={styles.input}
                />
              </div>
            </div>

            {/* AVAILABILITY */}

            <h2 style={styles.sectionTitle}>
              Availability
            </h2>

            <div style={styles.field}>
              <label style={styles.label}>
                Available Days
              </label>

              <div style={styles.days}>
                {DAYS.map((day) => {
                  const selected =
                    form.availableDays.includes(
                      day
                    );

                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() =>
                        toggleDay(day)
                      }
                      style={{
                        ...styles.dayButton,
                        ...(selected
                          ? styles.daySelected
                          : {}),
                      }}
                    >
                      {selected ? "✓ " : ""}
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={styles.grid}>
              <div style={styles.field}>
                <label style={styles.label}>
                  Available From
                </label>

                <input
                  type="time"
                  name="availableFrom"
                  value={
                    form.availableFrom
                  }
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>

              <div style={styles.field}>
                <label style={styles.label}>
                  Available To
                </label>

                <input
                  type="time"
                  name="availableTo"
                  value={form.availableTo}
                  onChange={handleChange}
                  style={styles.input}
                />
              </div>
            </div>

            {/* SAVE */}

            <button
              type="submit"
              disabled={saving}
              style={{
                ...styles.saveButton,
                ...(saving
                  ? styles.disabled
                  : {}),
              }}
            >
              {saving
                ? "Saving..."
                : "Save Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

/* =========================
   STYLES
========================= */

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #eef6ff, #f8fbff)",
    color: "#17213c",
  },

  center: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f4f8fc",
  },

  spinner: {
    fontSize: "18px",
    fontWeight: "600",
  },

  header: {
    background: "#ffffff",
    minHeight: "82px",
    padding: "0 7%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow:
      "0 2px 12px rgba(0,0,0,0.06)",
  },

  logo: {
    fontSize: "26px",
    fontWeight: "800",
    color: "#1264e8",
  },

  subtitle: {
    marginTop: "4px",
    color: "#64748b",
    fontSize: "14px",
  },

  backButton: {
    border: "1px solid #1264e8",
    background: "#ffffff",
    color: "#1264e8",
    padding: "11px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
  },

  container: {
    maxWidth: "950px",
    margin: "40px auto",
    padding: "0 20px",
  },

  card: {
    background: "#ffffff",
    borderRadius: "24px",
    padding: "40px",
    boxShadow:
      "0 15px 45px rgba(30,60,90,0.10)",
  },

  profileIcon: {
    width: "76px",
    height: "76px",
    borderRadius: "50%",
    background: "#e8f2ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "38px",
    marginBottom: "18px",
  },

  title: {
    margin: "0",
    fontSize: "32px",
    fontWeight: "800",
  },

  description: {
    color: "#64748b",
    marginTop: "8px",
    marginBottom: "30px",
  },

  success: {
    padding: "13px 16px",
    background: "#e9f9ef",
    color: "#16803c",
    borderRadius: "10px",
    marginBottom: "20px",
    fontWeight: "600",
  },

  error: {
    padding: "13px 16px",
    background: "#fff0f0",
    color: "#d63031",
    borderRadius: "10px",
    marginBottom: "20px",
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: "20px",
    marginTop: "30px",
    marginBottom: "18px",
    paddingBottom: "10px",
    borderBottom:
      "1px solid #e8edf3",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
  },

  field: {
    marginBottom: "18px",
  },

  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    fontSize: "14px",
    color: "#334155",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 14px",
    border: "1px solid #d8e0ea",
    borderRadius: "10px",
    fontSize: "15px",
    outline: "none",
    background: "#ffffff",
  },

  days: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },

  dayButton: {
    border: "1px solid #d8e0ea",
    background: "#ffffff",
    color: "#475569",
    padding: "10px 14px",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "600",
  },

  daySelected: {
    background: "#1264e8",
    color: "#ffffff",
    borderColor: "#1264e8",
  },

  saveButton: {
    width: "100%",
    marginTop: "15px",
    border: "none",
    background: "#1264e8",
    color: "#ffffff",
    padding: "15px",
    borderRadius: "11px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "700",
  },

  disabled: {
    opacity: 0.65,
    cursor: "not-allowed",
  },
};