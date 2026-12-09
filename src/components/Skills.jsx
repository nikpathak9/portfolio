import { Braces, PanelsTopLeft, Network } from "lucide-react";
import Reveal from "./Reveal";

const GROUP_ICONS = [Braces, PanelsTopLeft, Network];

export default function Skills({ groups }) {
  return (
    <section id="skills" className="section-band skills-band">
      <div className="page-shell section">
        <Reveal className="capabilities-heading">
          <div>
            <p className="capabilities-eyebrow">The tools behind the work</p>
            <h2>Capabilities<span>.</span></h2>
          </div>
          <p className="capabilities-heading-note">A practical toolkit.<br />{" "}Thoughtfully put together.</p>
        </Reveal>

        <div className="capability-groups">
          {groups.map((group, index) => {
            const Icon = GROUP_ICONS[index % GROUP_ICONS.length];
            return (
              <Reveal className="capability-group" key={group.label}>
                <div className="capability-group-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={23} strokeWidth={1.25} aria-hidden="true" />
                </div>
                <h3>{group.label}</h3>
                <p className="capability-description">{group.description}</p>
                <ul className="capability-tools" aria-label={group.label}>
                  {group.items.map((item) => (
                    <li key={item}><span aria-hidden="true" />{item}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
