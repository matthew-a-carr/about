import { FunctionComponent, ReactNode } from 'react';
import { FaGithub, FaGlobeAsia, FaLinkedin } from 'react-icons/fa';
import { FAMILY_PAGE_URL } from '../../lib/trip';

const icons = [
  {
    href: 'https://github.com/matthew-a-carr',
    icon: <FaGithub className="w-4 h-4" />,
    label: 'GitHub',
  },
  {
    href: 'https://www.linkedin.com/in/matthew-carr-17012284',
    icon: <FaLinkedin className="w-4 h-4" />,
    label: 'LinkedIn',
  },
  {
    href: FAMILY_PAGE_URL,
    icon: <FaGlobeAsia className="w-4 h-4" />,
    label: 'Family travel page',
  },
];

interface FooterIconProps {
  label: string;
  href: string;
  icon: ReactNode;
}

const FooterIcon: FunctionComponent<FooterIconProps> = ({
  label,
  href,
  icon,
}) => (
  <a
    key={label}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="group inline-flex min-h-11 items-center gap-2.5 rounded-md border border-[color:var(--line)] bg-[color:var(--card)] px-4 text-sm font-medium text-[color:var(--fg)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--line-strong)]"
  >
    <span aria-hidden="true" className="text-[color:var(--accent)]">
      {icon}
    </span>
    <span>{label}</span>
  </a>
);

const Footer: FunctionComponent = () => (
  <>
    {icons.map(({ label, href, icon }) => (
      <FooterIcon key={label} label={label} href={href} icon={icon} />
    ))}
  </>
);

export default Footer;
