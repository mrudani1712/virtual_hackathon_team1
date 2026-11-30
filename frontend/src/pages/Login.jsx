
import { useState } from "react";
import {
  Link,
  useNavigate,
  useSearchParams
} from "react-router-dom";

import {
  GraduationCap,
  Users,
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck
} from "lucide-react";

import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const roles = [
    {
      id: "student",
      title: "Student",
      icon: GraduationCap,
      description: "Learn & submit"
    },
    {
      id: "facilitator",
      title: "Teacher",
      icon: Users,
      description: "Evaluate & guide"
    },
    {
      id: "admin",
      title: "Admin",
      icon: ShieldCheck,
      description: "Manage platform"
    }
  ];

  const [role, setRole] = useState(
    params.get("role") === "student"
      ? "student"
      : params.get("role") === "admin"
      ? "admin"
      : "facilitator"
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const selectedRole = roles.find((r) => r.id === role);

  function handleLogin(e) {
    e.preventDefault();

    // Temporary frontend demo authentication
    sessionStorage.setItem("role", role);
    sessionStorage.setItem("email", email.trim());

    navigate(`/${role}/dashboard`, {
      replace: true
    });
  }

  return (
    <div className="login-page">

      {/* LEFT SIDE BANNER */}

      <div className="login-banner">

        <Link to="/" className="brand">
          <div className="brand-icon">
            <GraduationCap size={26} />
          </div>
          <span>DesignAssess AI</span>
        </Link>

        <div className="login-banner-content">

          <span className="login-tag">
            TECHNOLOGY FOR SOCIAL GOOD
          </span>

          <h1>
            Learn smarter.
            <br />
            Evaluate fairly.
            <br />
            Grow together.
          </h1>

          <p>
            An intelligent learning and assignment evaluation
            platform connecting students, teachers and
            administrators.
          </p>

          <div className="login-benefit">
            <ShieldCheck size={24} />
            Human-approved AI evaluations
          </div>

          <div className="login-benefit">
            <GraduationCap size={24} />
            Personalized learning and doubt resolution
          </div>

          <div className="login-benefit">
            <Users size={24} />
            Connected educational community
          </div>

        </div>

        <small>
          Barabari Collective — Hackathon Prototype
        </small>

      </div>

      {/* RIGHT SIDE LOGIN FORM */}

      <div className="login-main">

        <div className="login-form-card">

          <Link to="/" className="back-link">
            <ArrowLeft size={18} />
            Back to home
          </Link>

          <h1>Welcome back!</h1>

          <p className="login-subtitle">
            Select your role to access your workspace.
          </p>

          {/* ROLE SELECTION */}

          <div
            className="role-selector"
            role="group"
            aria-label="Select your role"
          >
            {roles.map(
              ({ id, title, icon: Icon, description }) => (
                <button
                  key={id}
                  type="button"
                  className={
                    role === id ? "role active" : "role"
                  }
                  aria-pressed={role === id}
                  onClick={() => setRole(id)}
                >
                  <Icon size={26} />

                  <strong>{title}</strong>

                  <small>{description}</small>

                </button>
              )
            )}
          </div>

          {/* LOGIN FORM */}

          <form onSubmit={handleLogin}>

            <label htmlFor="email">
              Email address
            </label>

            <div className="input-wrapper">

              <Mail size={19} />

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            <label htmlFor="password">
              Password
            </label>

            <div className="input-wrapper">

              <Lock size={19} />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />

              <button
                type="button"
                className="password-toggle"
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>

            </div>

            <button
              type="submit"
              className="primary-btn login-submit"
            >
              Sign in as {selectedRole.title}

              <ArrowRight size={18} />

            </button>

          </form>

          {/* DEMO INFORMATION */}

          <div className="demo-notice">

            <ShieldCheck size={20} />

            <p>
              Demo mode: Use any valid sample email and a
              password of at least six characters.
              Do not use your real password.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}
