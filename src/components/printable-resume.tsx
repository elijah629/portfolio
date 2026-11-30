import resume from "@/data/resume.json";

export function PrintableResume() {
  return (
    <article
      className="print-resume"
      aria-label={`${resume.identity.name} résumé`}
    >
      <ResumeHeader />
      <p className="resume-summary">{resume.summary}</p>

      <ResumeSection title="Engineering & Leadership">
        <ResumeEntries entries={resume.experience} />
      </ResumeSection>

      <ResumeSection title="Selected Projects">
        <div className="resume-project-list">
          {resume.projects.map((project) => (
            <section className="resume-project" key={project.name}>
              <h3>
                <a href={project.href}>{project.name}</a>
                <span> · {project.label}</span>
              </h3>
              <p>{project.details}</p>
            </section>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title="Education & Recognition">
        <p>
          <strong>{resume.education.school}</strong> · {resume.education.period} ·{" "}
          {resume.education.focus}
        </p>
        {resume.achievements.map((achievement) => (
          <p key={achievement}>{achievement}</p>
        ))}
      </ResumeSection>

      <ResumeSection title="Technical Skills">
        <div className="resume-skills">
          {resume.skills.map((skill) => (
            <p key={skill.category}>
              <strong>{skill.category}:</strong> {skill.items.join(", ")}
            </p>
          ))}
        </div>
      </ResumeSection>
    </article>
  );
}

function ResumeHeader() {
  return (
    <header className="resume-header">
      <h1>{resume.identity.name}</h1>
      <p className="resume-headline">{resume.identity.headline}</p>
      <p className="resume-contact">
        <span>{resume.identity.location}</span>
        {resume.identity.links.map((link) => (
          <a href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </p>
    </header>
  );
}

function ResumeEntries({
  entries,
}: {
  entries: (typeof resume.experience)[number][];
}) {
  return (
    <div className="resume-entries">
      {entries.map((entry) => (
        <section className="resume-entry" key={`${entry.role}-${entry.period}`}>
          <div className="resume-entry-heading">
            <div>
              <h3>{entry.role}</h3>
              {entry.href ? (
                <a href={entry.href}>{entry.organization}</a>
              ) : (
                <p>{entry.organization}</p>
              )}
            </div>
            <strong>{entry.period}</strong>
          </div>
          <ul>
            {entry.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="resume-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
