'use client';

import { toast } from 'sonner';
import { contactEmail } from '@/constant/contactInfo';

/** How to reach Sajib. The same on Home and on Contact. */
export default function Reach() {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      toast.success('Email copied');
    } catch {
      toast.error(`Could not copy. The address is ${contactEmail}`);
    }
  };

  return (
    <>
      <p className="text">
        Email is the most direct line. I read every packet, and reply to most.
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
        <a href={`mailto:${contactEmail}`} className="button">
          Email me
        </a>
        <button type="button" onClick={copy} className="link cursor-pointer">
          Copy address
        </button>
      </div>
      <p className="text-sm break-all text-white/80">{contactEmail}</p>
    </>
  );
}
