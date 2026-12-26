import CopyEmail from '@/components/contact/CopyEmail';
import PageHeader from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { contactEmail } from '@/constant/contactInfo';
import { heroData } from '@/constant/heroData';
import { socialLinks } from '@/constant/socialLinks';
import { pageMetadata } from '@/lib/metadata';

const intro =
  "Email is the best way to reach me. I'm based in Dhaka (GMT+6) and open to full stack and backend roles.";

export const metadata = pageMetadata({
  title: 'Contact',
  description: intro,
  path: '/contact',
});

const elsewhere = [
  { name: 'Resume', href: heroData.resumeLink },
  ...socialLinks,
];

export default function ContactPage() {
  return (
    <div className="page pb-28">
      <PageHeader title="Have a role or a product in mind?" intro={intro} />
      <p className="text-[clamp(0.95rem,4.4vw,1.875rem)] font-medium break-all">
        {contactEmail}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <a href={`mailto:${contactEmail}`}>Write an email</a>
        </Button>
        <CopyEmail email={contactEmail} />
      </div>
      <h2 className="mt-20 text-2xl">Elsewhere</h2>
      <ul className="mt-6 max-w-2xl border-t">
        {elsewhere.map(({ name, href }) => (
          <li key={name} className="border-b">
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-wrap items-baseline justify-between gap-x-6 py-4"
            >
              <span className="text-lg decoration-primary decoration-2 underline-offset-4 group-hover:underline">
                {name}
              </span>
              <span className="text-sm text-muted-foreground">
                {name === 'Resume'
                  ? 'PDF on Google Drive'
                  : href.replace(/^https:\/\/(www\.)?|\/$/g, '')}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
