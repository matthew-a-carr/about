import type { CSSProperties, FunctionComponent, ReactNode } from 'react';
import { FaAws, FaJava, FaMicrosoft } from 'react-icons/fa';
import { RiNextjsFill } from 'react-icons/ri';
import {
  SiAngular,
  SiCypress,
  SiDocker,
  SiGooglecloud,
  SiJavascript,
  SiKotlin,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiReact,
  SiSnowflake,
  SiSpringboot,
  SiTerraform,
  SiTypescript,
} from 'react-icons/si';

const skills: { name: string; icon: ReactNode }[] = [
  {
    name: 'Java',
    icon: <FaJava className="h-6 w-6" />,
  },
  {
    name: 'Spring Boot',
    icon: <SiSpringboot className="h-6 w-6" />,
  },
  {
    name: 'Kotlin',
    icon: <SiKotlin className="h-6 w-6" />,
  },
  {
    name: 'PostgreSQL',
    icon: <SiPostgresql className="h-6 w-6" />,
  },
  {
    name: 'MySQL',
    icon: <SiMysql className="h-6 w-6" />,
  },
  {
    name: 'MongoDB',
    icon: <SiMongodb className="h-6 w-6" />,
  },
  {
    name: 'Snowflake',
    icon: <SiSnowflake className="h-6 w-6" />,
  },
  {
    name: 'Terraform',
    icon: <SiTerraform className="h-6 w-6" />,
  },
  {
    name: 'Docker',
    icon: <SiDocker className="h-6 w-6" />,
  },
  {
    name: 'JavaScript',
    icon: <SiJavascript className="h-6 w-6" />,
  },
  {
    name: 'TypeScript',
    icon: <SiTypescript className="h-6 w-6" />,
  },
  {
    name: 'Cypress',
    icon: <SiCypress className="h-6 w-6" />,
  },
  {
    name: 'Angular',
    icon: <SiAngular className="h-6 w-6" />,
  },
  {
    name: 'React',
    icon: <SiReact className="h-6 w-6" />,
  },
  {
    name: 'NextJS',
    icon: <RiNextjsFill className="h-6 w-6" />,
  },
  {
    name: 'AWS',
    icon: <FaAws className="h-6 w-6" />,
  },
  {
    name: 'Azure',
    icon: <FaMicrosoft className="h-6 w-6" />,
  },
  {
    name: 'GCP',
    icon: <SiGooglecloud className="h-6 w-6" />,
  },
];

// Icon tile colours, cycled from the shared palette.
const colours = [
  'var(--accent)',
  'var(--coral)',
  'var(--spa)',
  'var(--peach)',
  'var(--lemon)',
];

const TechnicalSkills: FunctionComponent = () => (
  <>
    {skills.map((skill, index) => (
      <div
        key={skill.name}
        className="skill-tile group flex items-center gap-3 p-3.5"
        style={{ '--c': colours[index % colours.length] } as CSSProperties}
      >
        <div
          aria-hidden="true"
          className="skill-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-md"
        >
          {skill.icon}
        </div>
        <span className="text-sm font-semibold text-[color:var(--fg)]">
          {skill.name}
        </span>
      </div>
    ))}
  </>
);

export default TechnicalSkills;
