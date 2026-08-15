import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useLocation,
  useParams,
} from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import api from "./services/api";

/* =========================
   HOME
========================= */

function Home() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-white shadow-sm">
        <div className="container">
          <Link
            className="navbar-brand fw-bold text-primary fs-4"
            to="/"
          >
            🏥 MediCare
          </Link>

          <div className="d-flex gap-2">
            <Link
              to="/login"
              className="btn btn-outline-primary px-4"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="btn btn-primary px-4"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-6">
              <span className="badge bg-primary-subtle text-primary px-3 py-2 mb-3">
                Trusted Healthcare Platform
              </span>

              <h1 className="display-4 fw-bold">
                Find the Right Doctor.
                <span className="text-primary">
                  {" "}
                  Book Easily.
                </span>
              </h1>

              <p className="lead text-secondary mt-3">
                Search trusted doctors, check availability
                and book appointments online.
              </p>

              <div className="mt-4 d-flex gap-3 flex-wrap">
                <Link
                  to="/register"
                  className="btn btn-primary btn-lg px-4"
                >
                  Book an Appointment
                </Link>

                <Link
                  to="/login"
                  className="btn btn-outline-secondary btn-lg px-4"
                >
                  Login
                </Link>
              </div>
            </div>

            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="hero-card">
                <div className="doctor-icon">
                  👨‍⚕️
                </div>

                <h3 className="fw-bold mt-3">
                  Your Health, Our Priority
                </h3>

                <p className="text-muted">
                  Connect with qualified healthcare
                  professionals whenever you need them.
                </p>

                <div className="appointment-card">
                  <small className="text-muted">
                    Next Appointment
                  </small>

                  <h5 className="fw-bold mb-1">
                    Dr. Sarah Johnson
                  </h5>

                  <small className="text-primary">
                    Cardiologist
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================
   REGISTER
========================= */

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "patient",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        "/auth/register",
        formData
      );

      if (response.data.token) {
        localStorage.setItem(
          "token",
          response.data.token
        );
      }

      if (response.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );
      }

      toast.success("Registration successful!");

      setTimeout(() => {
        navigate("/login");
      }, 800);
    } catch (error) {
      console.error("REGISTER ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="text-center mb-4">
          <div className="auth-logo">🏥</div>

          <h2 className="fw-bold">
            Create Account
          </h2>

          <p className="text-muted">
            Join MediCare today
          </p>
        </div>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            name="name"
            className="form-control mb-3"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            className="form-control mb-3"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <select
            name="role"
            className="form-select mb-3"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="patient">
              Register as Patient
            </option>

            <option value="doctor">
              Register as Doctor
            </option>
          </select>

          <input
            type="password"
            name="password"
            className="form-control mb-3"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="btn btn-primary w-100 py-2"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>
        </form>

        <div className="text-center mt-3">
          <span className="text-muted">
            Already have an account?{" "}
          </span>

          <Link to="/login">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

/* =========================
   LOGIN
========================= */

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error(
        "Please enter email and password"
      );
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        "/auth/login",
        {
          email: email.trim(),
          password,
        }
      );

      if (response.data.token) {
        localStorage.setItem(
          "token",
          response.data.token
        );
      }

      if (response.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );
      }

      toast.success("Login successful!");

      const role = response.data.user?.role;

      setTimeout(() => {
        if (role === "doctor") {
          navigate("/doctor-dashboard");
        } else if (role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/patient-dashboard");
        }
      }, 500);
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="text-center mb-4">
          <div className="auth-logo">🏥</div>

          <h2 className="fw-bold">
            Welcome Back
          </h2>

          <p className="text-muted">
            Login to your MediCare account
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Email Address
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 py-2"
            disabled={loading}
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>
        </form>

        <div className="text-center mt-3">
          <span className="text-muted">
            Don't have an account?{" "}
          </span>

          <Link to="/register">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}

/* =========================
   PATIENT DASHBOARD
========================= */

function PatientDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const [search, setSearch] = useState("");

  const [specialization, setSpecialization] =
    useState("All");

  const [doctors, setDoctors] = useState([]);

  const [appointments, setAppointments] =
    useState([]);

  const [loadingDoctors, setLoadingDoctors] =
    useState(true);

  const [loadingAppointments, setLoadingAppointments] =
    useState(true);

  const fetchDoctors = async () => {
    try {
      setLoadingDoctors(true);

      const response =
        await api.get("/doctors");

      console.log(
        "DOCTORS RESPONSE:",
        response.data
      );

      setDoctors(
        response.data.doctors || []
      );
    } catch (error) {
      console.error(
        "FETCH DOCTORS ERROR:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to load doctors"
      );
    } finally {
      setLoadingDoctors(false);
    }
  };

  const fetchAppointments = async () => {
    const patientId =
      user?._id || user?.id;

    if (!patientId) {
      setLoadingAppointments(false);
      return;
    }

    try {
      setLoadingAppointments(true);

      const response =
        await api.get(
          `/appointments/my?patient=${patientId}`
        );

      setAppointments(
        response.data.appointments || []
      );
    } catch (error) {
      console.error(
        "FETCH APPOINTMENTS ERROR:",
        error
      );
    } finally {
      setLoadingAppointments(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
    fetchAppointments();
  }, []);

  const specializations = [
    "All",
    ...new Set(
      doctors
        .map(
          (doctor) =>
            doctor.specialization
        )
        .filter(Boolean)
    ),
  ];

  const filteredDoctors =
    doctors.filter((doctor) => {
      const name = doctor.name || "";

      const doctorSpecialization =
        doctor.specialization || "";

      const matchesSearch =
        name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        doctorSpecialization
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesSpecialization =
        specialization === "All" ||
        doctorSpecialization ===
          specialization;

      return (
        matchesSearch &&
        matchesSpecialization
      );
    });

  const bookAppointment = (doctor) => {
    if (!doctor?._id) {
      toast.error(
        "Doctor ID not found"
      );

      console.error(
        "INVALID DOCTOR:",
        doctor
      );

      return;
    }

    navigate(
      `/book-appointment/${doctor._id}`,
      {
        state: {
          doctor,
        },
      }
    );
  };

  const cancelAppointment =
    async (id) => {
      if (
        !window.confirm(
          "Are you sure you want to cancel this appointment?"
        )
      ) {
        return;
      }

      try {
        await api.put(
          `/appointments/${id}/cancel`
        );

        toast.success(
          "Appointment cancelled"
        );

        fetchAppointments();
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            "Failed to cancel appointment"
        );
      }
    };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
        <div className="container-fluid px-4">
          <Link
            to="/patient-dashboard"
            className="navbar-brand fw-bold text-primary fs-4"
          >
            🏥 MediCare
          </Link>

          <div className="d-flex align-items-center gap-3">
            <div className="d-none d-md-block text-end">
              <div className="fw-semibold">
                {user?.name || "Patient"}
              </div>

              <small className="text-muted">
                Patient
              </small>
            </div>

            <button
              onClick={logout}
              className="btn btn-outline-danger btn-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <section className="dashboard-header">
        <div className="container-fluid px-4">
          <p className="text-primary fw-semibold mb-1">
            PATIENT DASHBOARD
          </p>

          <h1 className="fw-bold">
            Hello, {user?.name || "Patient"} 👋
          </h1>

          <p className="text-muted">
            Find a doctor and manage your
            appointments.
          </p>
        </div>
      </section>

      <section className="container-fluid px-4 pb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h3 className="fw-bold mb-1">
              My Appointments
            </h3>

            <p className="text-muted mb-0">
              Your appointments
            </p>
          </div>

          <span className="badge bg-primary rounded-pill">
            {appointments.length}
          </span>
        </div>

        {loadingAppointments ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" />
          </div>
        ) : appointments.length === 0 ? (
          <div className="empty-state py-4">
            <div className="display-6">
              📅
            </div>

            <h5 className="fw-bold mt-2">
              No appointments yet
            </h5>

            <p className="text-muted mb-0">
              Book your first appointment below.
            </p>
          </div>
        ) : (
          <div className="row g-3">
            {appointments.map(
              (appointment) => (
                <div
                  className="col-md-6 col-xl-4"
                  key={appointment._id}
                >
                  <div className="appointment-list-card">
                    <div className="d-flex justify-content-between">
                      <div>
                        <h5 className="fw-bold mb-1">
                          {appointment.doctor
                            ?.name ||
                            "Doctor"}
                        </h5>

                        <p className="text-primary mb-2">
                          {appointment.doctor
                            ?.specialization ||
                            "Specialist"}
                        </p>
                      </div>

                      <span
                        className={`badge ${
                          appointment.status ===
                          "cancelled"
                            ? "bg-danger"
                            : appointment.status ===
                              "completed"
                            ? "bg-secondary"
                            : appointment.status ===
                              "confirmed"
                            ? "bg-primary"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {appointment.status}
                      </span>
                    </div>

                    <div className="small text-muted mb-3">
                      <div>
                        📅 {appointment.date}
                      </div>

                      <div>
                        ⏰ {appointment.time}
                      </div>
                    </div>

                    {appointment.status !==
                      "cancelled" &&
                      appointment.status !==
                        "completed" && (
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() =>
                            cancelAppointment(
                              appointment._id
                            )
                          }
                        >
                          Cancel Appointment
                        </button>
                      )}
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </section>

      <section className="container-fluid px-4 py-4">
        <div className="search-panel">
          <div className="row g-3 align-items-end">
            <div className="col-lg-6">
              <label className="form-label fw-semibold">
                Search Doctor
              </label>

              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Doctor name or specialization..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />
            </div>

            <div className="col-lg-4">
              <label className="form-label fw-semibold">
                Specialization
              </label>

              <select
                className="form-select form-select-lg"
                value={specialization}
                onChange={(e) =>
                  setSpecialization(
                    e.target.value
                  )
                }
              >
                {specializations.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="col-lg-2">
              <div className="text-muted small">
                {filteredDoctors.length} doctors
                found
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-fluid px-4 pb-5">
        <h3 className="fw-bold mb-4">
          Find Doctors
        </h3>

        {loadingDoctors ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" />

            <p className="text-muted mt-3">
              Loading doctors...
            </p>
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="text-center py-5">
            <div className="display-5">
              👨‍⚕️
            </div>

            <h5 className="fw-bold mt-3">
              No doctors found
            </h5>
          </div>
        ) : (
          <div className="row g-4">
            {filteredDoctors.map(
              (doctor) => (
                <div
                  className="col-md-6 col-xl-4"
                  key={doctor._id}
                >
                  <div className="doctor-card h-100">
                    <div className="d-flex justify-content-between">
                      <div className="doctor-avatar">
                        👨‍⚕️
                      </div>

                      <span className="badge bg-success-subtle text-success">
                        ● Available
                      </span>
                    </div>

                    <div className="mt-3">
                      <h5 className="fw-bold mb-1">
                        {doctor.name}
                      </h5>

                      <p className="text-primary fw-semibold">
                        {doctor.specialization ||
                          "General Physician"}
                      </p>

                      <div className="small text-muted d-flex gap-3 flex-wrap">
                        <span>
                          🏆{" "}
                          {doctor.experience ||
                            0}{" "}
                          Years
                        </span>

                        <span>
                          💰 ₹
                          {doctor.consultationFee ||
                            0}
                        </span>
                      </div>
                    </div>

                    <hr />

                    <button
                      className="btn btn-primary w-100"
                      onClick={() =>
                        bookAppointment(
                          doctor
                        )
                      }
                    >
                      📅 Book Appointment
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </section>
    </div>
  );
}

/* =========================
   BOOK APPOINTMENT
========================= */

function BookAppointment() {
  const navigate = useNavigate();
  const location = useLocation();

  const { doctorId } =
    useParams();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const doctor =
    location.state?.doctor;

  const [date, setDate] =
    useState("");

  const [time, setTime] =
    useState("");

  const [notes, setNotes] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!date) {
      toast.error(
        "Please select appointment date"
      );
      return;
    }

    if (!time) {
      toast.error(
        "Please select appointment time"
      );
      return;
    }

    const patientId =
      user?._id || user?.id;

    const finalDoctorId =
      doctorId || doctor?._id;

    if (!patientId) {
      toast.error(
        "Patient ID not found. Please login again."
      );

      navigate("/login");
      return;
    }

    if (
      !finalDoctorId ||
      finalDoctorId === "undefined"
    ) {
      toast.error(
        "Doctor ID missing. Please select doctor again."
      );

      navigate(
        "/patient-dashboard"
      );
      return;
    }

    try {
      setLoading(true);

      await api.post(
        "/appointments",
        {
          patient: patientId,
          doctor: finalDoctorId,
          date,
          time,
          notes,
        }
      );

      toast.success(
        "Appointment booked successfully!"
      );

      setTimeout(() => {
        navigate(
          "/patient-dashboard"
        );
      }, 800);
    } catch (error) {
      console.error(
        "BOOK APPOINTMENT ERROR:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to book appointment"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page min-vh-100 bg-light">
      <nav className="navbar bg-white shadow-sm">
        <div className="container">
          <Link
            to="/patient-dashboard"
            className="navbar-brand fw-bold text-primary"
          >
            🏥 MediCare
          </Link>

          <Link
            to="/patient-dashboard"
            className="btn btn-outline-secondary"
          >
            ← Back
          </Link>
        </div>
      </nav>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4 p-lg-5">
                <p className="text-primary fw-semibold mb-1">
                  APPOINTMENT
                </p>

                <h2 className="fw-bold">
                  Book Appointment
                </h2>

                {doctor && (
                  <div className="doctor-summary p-4 mt-4">
                    <div className="d-flex align-items-center gap-3">
                      <div className="doctor-avatar">
                        👨‍⚕️
                      </div>

                      <div>
                        <h5 className="fw-bold mb-1">
                          {doctor.name}
                        </h5>

                        <p className="text-primary mb-0">
                          {doctor.specialization ||
                            "General Physician"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3">
                      Consultation Fee:
                      <strong>
                        {" "}
                        ₹
                        {doctor.consultationFee ||
                          0}
                      </strong>
                    </div>
                  </div>
                )}

                <form
                  onSubmit={handleBooking}
                  className="mt-4"
                >
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Appointment Date
                      </label>

                      <input
                        type="date"
                        className="form-control form-control-lg"
                        value={date}
                        min={
                          new Date()
                            .toISOString()
                            .split("T")[0]
                        }
                        onChange={(e) =>
                          setDate(
                            e.target.value
                          )
                        }
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">
                        Appointment Time
                      </label>

                      <select
                        className="form-select form-select-lg"
                        value={time}
                        onChange={(e) =>
                          setTime(
                            e.target.value
                          )
                        }
                      >
                        <option value="">
                          Select Time
                        </option>

                        <option value="10:00 AM">
                          10:00 AM
                        </option>

                        <option value="11:00 AM">
                          11:00 AM
                        </option>

                        <option value="12:00 PM">
                          12:00 PM
                        </option>

                        <option value="02:00 PM">
                          02:00 PM
                        </option>

                        <option value="03:00 PM">
                          03:00 PM
                        </option>

                        <option value="04:00 PM">
                          04:00 PM
                        </option>

                        <option value="05:00 PM">
                          05:00 PM
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="form-label fw-semibold">
                      Notes
                    </label>

                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Describe your problem..."
                      value={notes}
                      onChange={(e) =>
                        setNotes(
                          e.target.value
                        )
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 mt-4"
                    disabled={loading}
                  >
                    {loading
                      ? "Booking..."
                      : "Confirm Appointment"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   DOCTOR DASHBOARD
========================= */

function DoctorDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const doctorId =
    user?._id || user?.id;

  const [appointments, setAppointments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [updatingId, setUpdatingId] =
    useState(null);

  const fetchAppointments = async () => {
    if (!doctorId) {
      toast.error(
        "Doctor ID not found. Please login again."
      );
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response =
        await api.get(
          `/appointments/doctor?doctor=${doctorId}`
        );

      console.log(
        "DOCTOR APPOINTMENTS:",
        response.data
      );

      setAppointments(
        response.data.appointments || []
      );
    } catch (error) {
      console.error(
        "DOCTOR APPOINTMENTS ERROR:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to load appointments"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (
    appointmentId,
    status
  ) => {
    try {
      setUpdatingId(appointmentId);

      await api.put(
        `/appointments/${appointmentId}/status`,
        {
          status,
        }
      );

      toast.success(
        `Appointment ${status}`
      );

      await fetchAppointments();
    } catch (error) {
      console.error(
        "UPDATE STATUS ERROR:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to update appointment"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const pendingCount =
    appointments.filter(
      (item) =>
        item.status === "pending"
    ).length;

  const confirmedCount =
    appointments.filter(
      (item) =>
        item.status === "confirmed"
    ).length;

  const completedCount =
    appointments.filter(
      (item) =>
        item.status === "completed"
    ).length;

  return (
    <div className="min-vh-100 bg-light">
      {/* NAVBAR */}

      <nav className="navbar bg-white shadow-sm sticky-top">
        <div className="container-fluid px-4">
          <Link
            to="/doctor-dashboard"
            className="navbar-brand fw-bold text-primary fs-4"
          >
            🏥 MediCare
          </Link>

          <div className="d-flex align-items-center gap-3">
            <div className="text-end d-none d-md-block">
              <div className="fw-bold">
                Dr. {user?.name || "Doctor"}
              </div>

              <small className="text-muted">
                Doctor
              </small>
            </div>

            <button
              className="btn btn-outline-danger btn-sm"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* HEADER */}

      <section className="container-fluid px-4 py-5">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <span className="badge bg-primary mb-2">
              DOCTOR DASHBOARD
            </span>

            <h1 className="fw-bold">
              Welcome, Dr.{" "}
              {user?.name || "Doctor"} 👨‍⚕️
            </h1>

            <p className="text-muted mb-0">
              Manage your patient appointments
              from one place.
            </p>
          </div>

          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <button
              className="btn btn-outline-primary"
              onClick={fetchAppointments}
            >
              🔄 Refresh
            </button>
          </div>
        </div>
      </section>

      {/* STATS */}

      <section className="container-fluid px-4 pb-4">
        <div className="row g-3">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-4">
              <small className="text-muted">
                Total Appointments
              </small>

              <h2 className="fw-bold mt-2 mb-0">
                {appointments.length}
              </h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-4">
              <small className="text-muted">
                Pending
              </small>

              <h2 className="fw-bold text-warning mt-2 mb-0">
                {pendingCount}
              </h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-4">
              <small className="text-muted">
                Confirmed
              </small>

              <h2 className="fw-bold text-primary mt-2 mb-0">
                {confirmedCount}
              </h2>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm p-4">
              <small className="text-muted">
                Completed
              </small>

              <h2 className="fw-bold text-success mt-2 mb-0">
                {completedCount}
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* APPOINTMENTS */}

      <section className="container-fluid px-4 pb-5">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h3 className="fw-bold mb-1">
                  Patient Appointments
                </h3>

                <p className="text-muted mb-0">
                  Review and manage appointment
                  requests.
                </p>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" />

                <p className="text-muted mt-3">
                  Loading appointments...
                </p>
              </div>
            ) : appointments.length ===
              0 ? (
              <div className="text-center py-5">
                <div className="display-4">
                  📅
                </div>

                <h5 className="fw-bold mt-3">
                  No appointments yet
                </h5>

                <p className="text-muted">
                  New patient appointments
                  will appear here.
                </p>
              </div>
            ) : (
              <div className="row g-4">
                {appointments.map(
                  (appointment) => {
                    const patient =
                      appointment.patient;

                    const isUpdating =
                      updatingId ===
                      appointment._id;

                    return (
                      <div
                        className="col-lg-6 col-xl-4"
                        key={
                          appointment._id
                        }
                      >
                        <div className="card h-100 border shadow-sm">
                          <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-start">
                              <div className="d-flex align-items-center gap-3">
                                <div
                                  className="rounded-circle bg-primary-subtle d-flex align-items-center justify-content-center"
                                  style={{
                                    width: "50px",
                                    height: "50px",
                                    fontSize:
                                      "24px",
                                  }}
                                >
                                  👤
                                </div>

                                <div>
                                  <h5 className="fw-bold mb-1">
                                    {patient?.name ||
                                      "Patient"}
                                  </h5>

                                  <small className="text-muted">
                                    Patient
                                  </small>
                                </div>
                              </div>

                              <span
                                className={`badge ${
                                  appointment.status ===
                                  "pending"
                                    ? "bg-warning text-dark"
                                    : appointment.status ===
                                      "confirmed"
                                    ? "bg-primary"
                                    : appointment.status ===
                                      "completed"
                                    ? "bg-success"
                                    : "bg-danger"
                                }`}
                              >
                                {
                                  appointment.status
                                }
                              </span>
                            </div>

                            <hr />

                            <div className="small mb-3">
                              <div className="mb-2">
                                📧{" "}
                                {patient?.email ||
                                  "No email"}
                              </div>

                              <div className="mb-2">
                                📱{" "}
                                {patient?.phone ||
                                  "No phone"}
                              </div>

                              <div className="mb-2">
                                📅{" "}
                                {
                                  appointment.date
                                }
                              </div>

                              <div className="mb-2">
                                ⏰{" "}
                                {
                                  appointment.time
                                }
                              </div>

                              {appointment.notes && (
                                <div className="mt-3 p-3 bg-light rounded">
                                  <strong>
                                    Notes:
                                  </strong>

                                  <div className="text-muted mt-1">
                                    {
                                      appointment.notes
                                    }
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* PENDING */}

                            {appointment.status ===
                              "pending" && (
                              <div className="d-flex gap-2 mt-3">
                                <button
                                  className="btn btn-success flex-fill"
                                  disabled={
                                    isUpdating
                                  }
                                  onClick={() =>
                                    updateStatus(
                                      appointment._id,
                                      "confirmed"
                                    )
                                  }
                                >
                                  {isUpdating
                                    ? "Updating..."
                                    : "✓ Accept"}
                                </button>

                                <button
                                  className="btn btn-outline-danger flex-fill"
                                  disabled={
                                    isUpdating
                                  }
                                  onClick={() =>
                                    updateStatus(
                                      appointment._id,
                                      "cancelled"
                                    )
                                  }
                                >
                                  ✕ Reject
                                </button>
                              </div>
                            )}

                            {/* CONFIRMED */}

                            {appointment.status ===
                              "confirmed" && (
                              <button
                                className="btn btn-success w-100 mt-3"
                                disabled={
                                  isUpdating
                                }
                                onClick={() =>
                                  updateStatus(
                                    appointment._id,
                                    "completed"
                                  )
                                }
                              >
                                {isUpdating
                                  ? "Updating..."
                                  : "✓ Mark Completed"}
                              </button>
                            )}

                            {/* COMPLETED */}

                            {appointment.status ===
                              "completed" && (
                              <div className="alert alert-success mt-3 mb-0 py-2">
                                ✓ Appointment
                                completed
                              </div>
                            )}

                            {/* CANCELLED */}

                            {appointment.status ===
                              "cancelled" && (
                              <div className="alert alert-danger mt-3 mb-0 py-2">
                                Appointment
                                cancelled
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* =========================
   SIMPLE DASHBOARD
========================= */

function SimpleDashboard({
  title,
  role,
}) {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar bg-white shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold text-primary">
            🏥 MediCare
          </span>

          <button
            onClick={logout}
            className="btn btn-outline-danger"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="container py-5">
        <span className="badge bg-primary mb-2">
          {role}
        </span>

        <h1 className="fw-bold">
          {title}
        </h1>

        <p className="text-muted">
          Welcome, {user?.name || "User"}!
        </p>
      </div>
    </div>
  );
}

/* =========================
   APP
========================= */

function App() {
  return (
    <>
      <Toaster position="top-right" />

      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/patient-dashboard"
            element={
              <PatientDashboard />
            }
          />

          <Route
            path="/book-appointment/:doctorId"
            element={
              <BookAppointment />
            }
          />

          <Route
            path="/doctor-dashboard"
            element={
              <DoctorDashboard />
            }
          />

          <Route
            path="/admin-dashboard"
            element={
              <SimpleDashboard
                title="Admin Dashboard"
                role="Admin"
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;