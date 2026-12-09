import { useState } from "react";
import Reveal from "./Reveal";
import wbdLogo from "../assets/wbd.png";
import outlierLogo from "../assets/outlier.png";
import zeeLogo from "../assets/zee.png";

const companyLogos = {
  "wbd.png": wbdLogo,
  "outlier.png": outlierLogo,
  "zee.png": zeeLogo,
};

// Keep brand marks on a light surface in either theme.
function CompanyLogo({ experience }) {
  const [failed, setFailed] = useState(false);
  const logo = companyLogos[experience.logo] || experience.logo;
  const showImage = logo && !failed;

  return (
    <span className="career-logo" aria-hidden="true">
      {showImage ? (
        <img
          src={logo}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="career-logo-fallback">
          {experience.initials || experience.company.slice(0, 1)}
        </span>
      )}
    </span>
  );
}

function CareerEntry({ experience }) {
  const isCurrent = /present/i.test(experience.period);
  return (
    <article className={`career-row ${isCurrent ? "career-row-current" : ""}`}>
      <div className="career-meta">
        <p className="career-period">{experience.period}</p>
        {isCurrent && <span className="career-current"><i aria-hidden="true" />Current role</span>}
      </div>
      <span className="career-marker" aria-hidden="true"><i /></span>
      <div className="career-details">
        <div className="career-company-line">
          <div>
            <h3>{experience.company}</h3>
            <p className="career-role">{experience.role}</p>
          </div>
          <CompanyLogo experience={experience} />
        </div>
        <p className="career-summary">{experience.summary}</p>
        {experience.technologies?.length > 0 && (
          <ul className="career-technologies" aria-label={`${experience.company} technologies`}>
            {experience.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function Experience({ experiences }) {
  return (
    <section id="experience" className="section-band experience-band">
      <div className="page-shell section experience-section">
        <Reveal className="career-heading">
          <div>
            <p className="career-eyebrow">The journey so far</p>
            <h2>Experience<span>.</span></h2>
          </div>
          <p className="career-heading-note">Building interfaces.<br />{" "}Growing with every team.</p>
        </Reveal>
        <ol className="career-list">
          {experiences.map((experience) => (
            <li key={`${experience.company}-${experience.role}`}>
              <Reveal><CareerEntry experience={experience} /></Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
