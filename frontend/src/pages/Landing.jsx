
import {
  GraduationCap,
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  Layers3,
  BarChart3,
  Users,
  CheckCircle2,
  Sparkles,
  BookOpen,
  MessageCircle,
  Mic,
  ClipboardCheck
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Landing() {
  const features = [
    {
      icon: BrainCircuit,
      title: "Intelligent Evaluation",
      description:
        "Evaluate UI/UX assignments against customizable design principles and rubrics."
    },
    {
      icon: ShieldCheck,
      title: "Human-in-the-Loop",
      description:
        "Teachers retain complete control over final scores, evaluations and feedback."
    },
    {
      icon: Layers3,
      title: "Batch Assessment",
      description:
        "Manage multiple student submissions through a streamlined evaluation workflow."
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description:
        "Track learning progress, student performance and areas that need improvement."
    },
    {
      icon: BookOpen,
      title: "Personalized Learning",
      description:
        "Access learning modules, assignments and adaptive quizzes to strengthen understanding."
    },
    {
      icon: MessageCircle,
      title: "AI Learning Assistant",
      description:
        "Ask questions, receive simplified explanations and resolve learning difficulties."
    },
    {
      icon: Mic,
      title: "Voice Assistance",
      description:
        "Interact with the learning assistant through voice-based questions and explanations."
    },
    {
      icon: ClipboardCheck,
      title: "Teacher Support",
      description:
        "Raise unresolved queries directly to teachers and receive personalized guidance."
    }
  ];

  return (
    <div className="landing">

      {/* NAVIGATION BAR */}

      <nav className="landing-nav">

        <Link to="/" className="brand">
          <div className="brand-icon">
            <GraduationCap size={26} />
          </div>

          <span>
            DesignAssess
            <span className="accent"> AI</span>
          </span>
        </Link>

        <div className="nav-links">

          <a href="#features">Features</a>

          <a href="#workflow">How it works</a>

          <Link to="/login" className="primary-btn">
            Get Started
            <ArrowRight size={17} />
          </Link>

        </div>

      </nav>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <div className="hero-tag">
            <Sparkles size={16} />
            Technology for Social Good
          </div>

          <h1>
            Better feedback.
            <br />
            Fairer evaluations.
            <br />

            <span className="gradient-text">
              Brighter futures.
            </span>
          </h1>

          <p>
            Empowering students, teachers and administrators
            with intelligent learning, principle-based
            assignment evaluation and personalized feedback.
            Spend less time grading and more time helping
            students succeed.
          </p>

          {/* THREE ROLE PORTALS */}

          <div className="hero-buttons">

            <Link
              to="/login?role=facilitator"
              className="primary-btn"
            >
              <Users size={19} />
              Teacher Portal
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/login?role=student"
              className="secondary-btn"
            >
              <GraduationCap size={20} />
              Student Portal
            </Link>

            <Link
              to="/login?role=admin"
              className="secondary-btn admin-btn"
            >
              <ShieldCheck size={19} />
              Admin Portal
            </Link>

          </div>

          <div className="trust-row">

            <span>
              <CheckCircle2 size={17} />
              Fair evaluation
            </span>

            <span>
              <CheckCircle2 size={17} />
              Human approved
            </span>

            <span>
              <CheckCircle2 size={17} />
              Personalized learning
            </span>

          </div>

        </div>

        {/* DEMO EVALUATION PREVIEW */}

        <div className="preview-card">

          <div className="preview-header">

            <div>
              <small>DEMO EVALUATION REPORT</small>
              <h3>Mobile Banking UI</h3>
            </div>

            <span className="status">
              Pending review
            </span>

          </div>

          <div className="score-circle">
            <strong>86</strong>
            <span>out of 100</span>
          </div>

          {[
            ["Visual Hierarchy", 92],
            ["Navigation", 88],
            ["Accessibility", 76],
            ["Consistency", 88]
          ].map(([label, score]) => (

            <div className="score-item" key={label}>

              <div className="score-label">
                <span>{label}</span>
                <strong>{score}%</strong>
              </div>

              <div className="progress-track">

                <div
                  className="progress-fill"
                  style={{ width: `${score}%` }}
                />

              </div>

            </div>

          ))}

          <div className="feedback-box">

            <BrainCircuit size={22} />

            <div>

              <strong>Sample AI Feedback</strong>

              <p>
                Strong visual hierarchy. Improve text
                contrast and button accessibility.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* IMPACT SECTION */}

      <section className="impact-section">

        <div>
          <h2>30 → 100</h2>
          <p>Target students per facilitator</p>
        </div>

        <div>
          <h2>100%</h2>
          <p>Human approval required</p>
        </div>

        <div>
          <h2>One</h2>
          <p>Connected learning platform</p>
        </div>

      </section>

      {/* PLATFORM FEATURES */}

      <section id="features" className="features-section">

        <div className="section-heading">

          <span className="eyebrow">
            PLATFORM FEATURES
          </span>

          <h2>
            Designed for better learning outcomes
          </h2>

          <p>
            Everything students, teachers and administrators
            need for personalized learning, consistent
            evaluations and constructive feedback.
          </p>

        </div>

        <div className="feature-grid">

          {features.map(
            ({ icon: Icon, title, description }) => (

              <article
                className="feature-card"
                key={title}
              >

                <div className="feature-icon">
                  <Icon size={26} />
                </div>

                <h3>{title}</h3>

                <p>{description}</p>

              </article>

            )
          )}

        </div>

      </section>

      {/* ROLE BASED ACCESS */}

      <section className="features-section">

        <div className="section-heading">

          <span className="eyebrow">
            YOUR PERSONAL WORKSPACE
          </span>

          <h2>One platform. Three roles.</h2>

          <p>
            Dedicated workspaces for every member
            of the educational community.
          </p>

        </div>

        <div className="portal-grid">

          {/* STUDENT PORTAL */}

          <article className="feature-card portal-card">

            <div className="feature-icon">
              <GraduationCap size={30} />
            </div>

            <h3>Student Portal</h3>

            <p>
              Learn, practice, submit assignments and
              receive personalized feedback.
            </p>

            <ul className="portal-list">

              <li>
                <CheckCircle2 size={17} />
                Learning modules
              </li>

              <li>
                <CheckCircle2 size={17} />
                Quizzes and assignments
              </li>

              <li>
                <CheckCircle2 size={17} />
                AI chatbot and voice assistant
              </li>

              <li>
                <CheckCircle2 size={17} />
                Batches and leaderboard
              </li>

              <li>
                <CheckCircle2 size={17} />
                Raise queries and view feedback
              </li>

            </ul>

            <Link
              to="/login?role=student"
              className="primary-btn"
            >
              Enter Student Portal
              <ArrowRight size={17} />
            </Link>

          </article>

          {/* TEACHER PORTAL */}

          <article className="feature-card portal-card">

            <div className="feature-icon">
              <Users size={30} />
            </div>

            <h3>Teacher Portal</h3>

            <p>
              Guide students, evaluate assignments and
              deliver meaningful feedback.
            </p>

            <ul className="portal-list">

              <li>
                <CheckCircle2 size={17} />
                Manage student submissions
              </li>

              <li>
                <CheckCircle2 size={17} />
                AI-assisted evaluation
              </li>

              <li>
                <CheckCircle2 size={17} />
                Manual evaluation and re-evaluation
              </li>

              <li>
                <CheckCircle2 size={17} />
                Resolve student queries
              </li>

              <li>
                <CheckCircle2 size={17} />
                Review and approve feedback
              </li>

            </ul>

            <Link
              to="/login?role=facilitator"
              className="primary-btn"
            >
              Enter Teacher Portal
              <ArrowRight size={17} />
            </Link>

          </article>

          {/* ADMIN PORTAL */}

          <article className="feature-card portal-card">

            <div className="feature-icon">
              <ShieldCheck size={30} />
            </div>

            <h3>Admin Portal</h3>

            <p>
              Manage the educational platform through
              a centralized administrative workspace.
            </p>

            <ul className="portal-list">

              <li>
                <CheckCircle2 size={17} />
                Manage students
              </li>

              <li>
                <CheckCircle2 size={17} />
                Manage teachers
              </li>

              <li>
                <CheckCircle2 size={17} />
                Manage batches
              </li>

              <li>
                <CheckCircle2 size={17} />
                Monitor platform activity
              </li>

              <li>
                <CheckCircle2 size={17} />
                View overall analytics
              </li>

            </ul>

            <Link
              to="/login?role=admin"
              className="primary-btn"
            >
              Enter Admin Portal
              <ArrowRight size={17} />
            </Link>

          </article>

        </div>

      </section>

      {/* EVALUATION WORKFLOW */}

      <section id="workflow" className="workflow-section">

        <div className="section-heading">

          <span className="eyebrow">
            SIMPLE WORKFLOW
          </span>

          <h2>
            From submission to meaningful feedback
          </h2>

        </div>

        <div className="workflow-grid">

          {[
            [
              "01",
              "Submit",
              "Students upload their design assignments."
            ],
            [
              "02",
              "Evaluate",
              "AI generates rubric-based draft assessments."
            ],
            [
              "03",
              "Review",
              "Teachers verify, edit and approve results."
            ],
            [
              "04",
              "Improve",
              "Students receive actionable feedback and learning support."
            ]
          ].map(([number, title, description]) => (

            <div className="workflow-card" key={number}>

              <span>{number}</span>

              <h3>{title}</h3>

              <p>{description}</p>

            </div>

          ))}

        </div>

      </section>

      {/* FOOTER */}

      <footer className="landing-footer">

        <strong>DesignAssess AI</strong>

        <p>
          Built for equitable education and meaningful feedback.
        </p>

        <small>
          Barabari Collective Challenge — Hackathon Prototype
        </small>

      </footer>

    </div>
  );
}
