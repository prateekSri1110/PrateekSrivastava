import "./allStyles.css";

const education = [
    {
        level: "Secondary Education",
        qualification: "Class X",
        year: "2017",
        institution: "R.L.B. Memorial School (CBSE)",
        location: "Lucknow, Uttar Pradesh",
    },
    {
        level: "Senior Secondary",
        qualification: "Class XII",
        year: "2019",
        institution: "S.S. Coaching (NIOS)",
        location: "Lucknow, Uttar Pradesh",
    },
];

const university = [
    {
        degree: "Bachelor of Computer Applications",
        shortDegree: "BCA",
        year: "2020 - 2023",
        institution: "Chandigarh University",
        location: "Gharuan, Punjab",
    },
    {
        degree: "Master of Computer Applications",
        shortDegree: "MCA in AIML",
        year: "2023 - 2025",
        institution: "Chandigarh University",
        location: "Gharuan, Punjab",
    },
];

const experience = [
    {
        role: "Software Engineer",
        company: "CloudKeeper",
        location: "Noida",
        period: "Apr 2026 - Present",
        current: true,
    },
    {
        role: "Full Stack Developer Trainee",
        company: "CloudKeeper",
        location: "Noida",
        period: "Oct 2025 - Apr 2026",
    },
    {
        role: "Full Stack Developer Intern",
        company: "Liv Dairy Pvt Ltd",
        location: "Lucknow",
        period: "Nov 2025 - May 2026",
    },
    {
        role: "Web Designer Trainee",
        company: "BACE Solutions",
        location: "Lucknow",
        period: "2 months",
    },
];

function QualificationCard({ icon, title, children }) {
    return (
        <article className="qualification-card h-100">
            <header className="qualification-card-header">
                <span className="qualification-icon" aria-hidden="true">
                    <i className={`bi ${icon}`}></i>
                </span>
                <h3>{title}</h3>
            </header>
            <div className="qualification-card-body">{children}</div>
        </article>
    );
}

export default function Qualifications() {
    return (
        <section id="quali" className="qualification-section">
            <div className="container py-5">
                <div className="qualification-heading text-center">
                    <span className="qualification-kicker">My Journey</span>
                    <h2>Qualifications</h2>
                    <p>Education and professional experience that shaped my career.</p>
                </div>

                <div className="row g-4 align-items-stretch qualification-grid">
                    <div className="col-lg-4 col-md-6">
                        <QualificationCard icon="bi-mortarboard-fill" title="Education">
                            <div className="qualification-timeline">
                                {education.map((item) => (
                                    <div className="qualification-item" key={item.level}>
                                        <span className="timeline-dot" aria-hidden="true"></span>
                                        <span className="qualification-year">{item.year}</span>
                                        <h4>{item.qualification}</h4>
                                        <p className="qualification-institution">{item.institution}</p>
                                        <p className="qualification-location">
                                            <i className="bi bi-geo-alt-fill" aria-hidden="true"></i>
                                            {item.location}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </QualificationCard>
                    </div>

                    <div className="col-lg-4 col-md-6">
                        <QualificationCard icon="bi-building-fill" title="University">
                            <div className="qualification-timeline">
                                {university.map((item) => (
                                    <div className="qualification-item" key={item.shortDegree}>
                                        <span className="timeline-dot" aria-hidden="true"></span>
                                        <span className="qualification-year">{item.year}</span>
                                        <h4>{item.shortDegree}</h4>
                                        <p className="qualification-institution">{item.degree}</p>
                                        <p className="qualification-location">
                                            <i className="bi bi-building" aria-hidden="true"></i>
                                            {item.institution}, {item.location}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </QualificationCard>
                    </div>

                    <div className="col-lg-4 col-md-12">
                        <QualificationCard icon="bi-briefcase-fill" title="Experience">
                            <div className="qualification-timeline">
                                {experience.map((item) => (
                                    <div className="qualification-item" key={item.role}>
                                        <span className="timeline-dot" aria-hidden="true"></span>
                                        {item.current && <span className="current-badge">Current</span>}
                                        <span className="qualification-year">{item.period}</span>
                                        <h4>{item.role}</h4>
                                        <p className="qualification-institution">{item.company}</p>
                                        <p className="qualification-location">
                                            <i className="bi bi-geo-alt-fill" aria-hidden="true"></i>
                                            {item.location}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </QualificationCard>
                    </div>
                </div>
            </div>
        </section>
    );
}