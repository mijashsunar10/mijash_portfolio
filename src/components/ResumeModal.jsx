import { useEffect, useRef } from 'react';
import { X, Printer, Mail, Phone, MapPin, Code2, Globe, Briefcase, GraduationCap, Award } from 'lucide-react';
import { awards, education, experience, skills } from '../data/site';

const LinkedInIcon = ({ size = 13, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const ResumeModal = ({ onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    const page = document.getElementById('page');
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.body.classList.add('cv-open');
    page.inert = true;
    closeRef.current.focus();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('cv-open');
      page.inert = false;
      window.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="resume-modal-container" role="dialog" aria-modal="true" aria-label="CV of Mijash Sunar">
        {/* Modal Controls */}
        <div className="resume-modal-header-actions">
          <button className="resume-action-btn print-btn" onClick={handlePrint} title="Print Resume">
            <Printer size={16} />
            <span>Print / Save PDF</span>
          </button>
          <button ref={closeRef} className="resume-action-btn close-btn" onClick={onClose} aria-label="Close CV">
            <X size={18} />
          </button>
        </div>

        {/* Resume Sheet */}
        <div className="resume-sheet">
          {/* Header */}
          <header className="resume-sheet-header">
            <div className="resume-header-left">
              <h1>MIJASH SUNAR</h1>
              <p className="resume-subtitle">Software Engineer / Tech Lead | Full Stack Developer (MERN, Next.js) | Senior Instructor</p>
            </div>
            <div className="resume-header-right">
              <div className="resume-contact-item">
                <Phone size={13} />
                <a href="tel:+9779826115361">+977 982 611 5361</a>
              </div>
              <div className="resume-contact-item">
                <Mail size={13} />
                <a href="mailto:mijashsunar1@gmail.com">mijashsunar1@gmail.com</a>
              </div>
              <div className="resume-contact-item">
                <MapPin size={13} />
                <span>Pokhara, Nepal</span>
              </div>
              <div className="resume-contact-item">
                <LinkedInIcon size={13} />
                <a href="https://www.linkedin.com/in/mijash-sunar-566642362/" target="_blank" rel="noopener noreferrer">linkedin.com/in/mijash-sunar</a>
              </div>
              <div className="resume-contact-item">
                <Code2 size={13} />
                <a href="https://github.com/mijashsunar10" target="_blank" rel="noopener noreferrer">github.com/mijashsunar10</a>
              </div>
              <div className="resume-contact-item">
                <Globe size={13} />
                <a href="https://mijashsunar.com.np/" target="_blank" rel="noopener noreferrer">mijashsunar.com.np</a>
              </div>
            </div>
          </header>

          <hr className="resume-divider" />

          {/* Grid Layout */}
          <div className="resume-grid">
            {/* Main Column */}
            <main className="resume-main-col">
              {/* Profile Summary */}
              <section className="resume-section">
                <h2 className="resume-section-title">
                  <Award size={16} /> Professional Summary
                </h2>
                <p className="resume-text">
                  Full Stack Developer specializing in the Next.js and MERN Stack (MongoDB, Express.js, React.js, Node.js) with hands-on experience building scalable, production-grade web applications including a live Sweden-based fintech platform handling payment and inventory workflows. Skilled in translating complex requirements into responsive, user-friendly interfaces backed by clean, maintainable code. Also experienced in PHP, Laravel, and WordPress, enabling delivery of end-to-end solutions across diverse industries including fintech, healthcare, and education. Committed to continuously adapting to new technologies and best practices to build efficient, reliable digital products.
                </p>
              </section>

              {/* Work Experience */}
              <section className="resume-section">
                <h2 className="resume-section-title">
                  <Briefcase size={16} /> Experience
                </h2>
                <div className="resume-timeline">
                  {experience.map((job) => (
                    <div className="resume-timeline-item" key={job.company}>
                      <div className="resume-timeline-header">
                        <h3>{job.role}</h3>
                        <span className="resume-timeline-date">{job.date}</span>
                      </div>
                      <div className="resume-timeline-company">{job.company}, {job.place}</div>
                      <ul className="resume-bullets">
                        {job.points.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </main>

            {/* Sidebar Column */}
            <aside className="resume-side-col">
              {/* Technical Skills */}
              <section className="resume-section">
                <h2 className="resume-section-title">Skills</h2>
                {skills.map((group) => (
                  <div className="resume-skills-group" key={group.name}>
                    <h4>{group.name}</h4>
                    <div className="resume-skill-tags">
                      {group.items.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                ))}
              </section>

              {/* Education */}
              <section className="resume-section">
                <h2 className="resume-section-title">
                  <GraduationCap size={16} /> Education
                </h2>
                {education.map((e) => (
                  <div className="resume-side-item" key={e.title}>
                    <div className="resume-side-item-title">{e.title}</div>
                    <div className="resume-side-item-sub">{e.org}</div>
                    <div className="resume-side-item-date">{e.date}</div>
                  </div>
                ))}
              </section>

              {/* Key Achievements */}
              <section className="resume-section">
                <h2 className="resume-section-title">Awards</h2>
                {awards.map((a) => (
                  <div className="resume-side-item" key={a.title}>
                    <div className="resume-side-item-title">{a.title}</div>
                    <div className="resume-side-item-sub">{a.org}</div>
                  </div>
                ))}
              </section>

              {/* Core Strengths */}
              <section className="resume-section">
                <h2 className="resume-section-title">Strengths</h2>
                <div className="resume-skill-tags">
                  <span>Full-Stack Development</span>
                  <span>Problem-Solving Under Constraints</span>
                  <span>Adaptability & Continuous Learning</span>
                  <span>Teaching & Mentoring</span>
                  <span>Team Collaboration & Leadership</span>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
