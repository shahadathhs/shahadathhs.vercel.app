'use client';

import { Typewriter } from 'react-simple-typewriter';
import Command from '@/components/story/Command';
import { heroData } from '@/constant/heroData';

/** The login: who this is, before the story starts. */
export default function Hero() {
  return (
    <section
      data-place="valley"
      data-open
      data-hero
      className="flex min-h-svh flex-col justify-center gap-5 pt-24 pb-16"
    >
      <Command>ssh sajib@portfolio</Command>
      <p className="text-sm text-white/80">
        Welcome to <span className="font-bold text-white">SajibOS</span>: full
        stack engineering environment
      </p>
      <h1 className="text-[2.5rem] leading-[1.02] md:text-[min(6.1vw,4.75rem)] md:whitespace-nowrap font-bold tracking-tight text-white">
        {heroData.name}
      </h1>
      <p className="h-8 text-xl font-bold text-white md:text-2xl">
        <Typewriter
          words={heroData.typewriterWords}
          loop={0}
          cursor
          cursorStyle="_"
          typeSpeed={80}
          deleteSpeed={50}
          delaySpeed={1600}
        />
      </p>
      <p className="text">{heroData.tagline}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
        <a
          href={heroData.resumeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="button"
        >
          View resume
        </a>
        <a
          href={heroData.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
        >
          GitHub profile
        </a>
      </div>
    </section>
  );
}
