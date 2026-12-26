'use client';

import { useUI } from '@/context/ui-context';
import { contactEmail } from '@/constant/contactInfo';
import { heroData } from '@/constant/heroData';
import { SITE_NAME } from '@/constant/site';
import { socialLinks } from '@/constant/socialLinks';

const link =
  'inline-block py-1.5 text-muted-foreground transition-colors hover:text-foreground';

export default function Footer() {
  const { openTerminal } = useUI();
  return (
    <footer className="border-t">
      <div className="page flex flex-col gap-8 py-12 md:flex-row md:justify-between">
        <div className="shrink-0">
          <p className="font-medium">{SITE_NAME}</p>
          <a href={`mailto:${contactEmail}`} className={link}>
            {contactEmail}
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {socialLinks.map(({ name, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noreferrer" className={link}>
                {name}
              </a>
            </li>
          ))}
          <li>
            <a
              href={heroData.resumeLink}
              target="_blank"
              rel="noreferrer"
              className={link}
            >
              Resume
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={openTerminal}
              className={`${link} cursor-pointer`}
            >
              Terminal
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}
