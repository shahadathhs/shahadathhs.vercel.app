import { USERNAME } from '@/constant/site';

/** The drop from the story line, with a shell prompt cut out of it. */
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-base font-bold text-white md:text-lg">
      <svg
        aria-hidden
        viewBox="5 1 22 30"
        className="-ml-2.5 h-7 w-auto shrink-0"
      >
        <mask id="logo-prompt">
          <rect width="32" height="32" fill="#fff" />
          <path
            d="M12 14.5l5 4.5-5 4.5"
            fill="none"
            stroke="#000"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
        <path
          mask="url(#logo-prompt)"
          fill="currentColor"
          d="M16 1S5 12.5 5 20a11 11 0 0 0 22 0C27 12.5 16 1 16 1z"
        />
      </svg>
      {USERNAME}
    </span>
  );
}
