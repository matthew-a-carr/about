import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Page from './page';

const sections = [
  { id: 'intro', heading: 'Matthew Carr' },
  { id: 'building', heading: "What I'm building" },
  { id: 'about', heading: 'How I work' },
  { id: 'skills', heading: 'Technical skills' },
  { id: 'current', heading: 'Out of office' },
];

const externalLinks = [
  'https://github.com/matthew-a-carr',
  'https://www.linkedin.com/in/matthew-carr-17012284',
  'https://github.com/matthew-a-carr/travel-planner',
  'https://github.com/matthew-a-carr/ai-plugins',
  'https://github.com/matthew-a-carr/about',
  'https://benifex.com',
];

describe('Page', () => {
  it('renders every section with its heading', () => {
    const { container } = render(<Page />);

    for (const { id, heading } of sections) {
      const section = container.querySelector<HTMLElement>(`section#${id}`);
      if (!section) throw new Error(`missing section #${id}`);
      expect(
        within(section).getByRole('heading', { name: heading }),
      ).toBeInTheDocument();
    }
  });

  it('links only to the expected sites, each in a new tab', () => {
    render(<Page />);

    const links = screen.getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      externalLinks,
    );
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });
});
