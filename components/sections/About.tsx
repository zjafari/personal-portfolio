import { Section } from "@/components/layout/Section";
import { SectionTitle } from "@/components/layout/SectionTitle";

const currentSkills = [
  "Network Administration and Troubleshooting",
  "TCP/IP, LAN/WAN, Routing and Switching",
  "Linux System Administration",
  "Python for Network Automation",
  "Bash Scripting and IT Operations",
];

export default function About() {
  return (
    <Section id="about">
      <SectionTitle title="About Me" />
      <div className="grid gap-8 lg:grid-cols-2 items-start">
        <div className="space-y-5">
          <p className="text-muted-dark leading-relaxed">
            I am an IT and Networking professional with hands-on experience in
            network technologies, infrastructure support, and technical
            problem-solving. My professional interests include network
            operations, connectivity troubleshooting, infrastructure support,
            and improving IT service reliability.
          </p>
          <p className="text-muted-dark leading-relaxed">
            I am currently strengthening my technical skills in:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-dark">
            {currentSkills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-5">
          <p className="text-muted-dark leading-relaxed">
            I enjoy investigating technical issues, identifying root causes,
            documenting solutions, and improving operational efficiency.
          </p>
        </div>
      </div>
    </Section>
  );
}