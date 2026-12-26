import test from 'node:test';
import assert from 'node:assert/strict';
import { experienceData } from '../src/constant/experienceData';
import { aboutParagraphs } from '../src/constant/aboutMe';
import { heroData } from '../src/constant/heroData';
import { projects } from '../src/constant/projects';

const all = JSON.stringify([
  experienceData,
  aboutParagraphs,
  heroData,
  projects,
]);

test('voice rules', () => {
  assert.doesNotMatch(
    all,
    /passionate|coming soon|2am|midnight|honest|on time|turnaround|with the help of AI|AI-assisted/i,
  );
});

test('hero copy', () => {
  assert.equal(
    heroData.headline,
    'I build the product, the backend behind it, and the servers it runs on.',
  );
});

test('every job says what, where and when', () => {
  for (const job of experienceData) {
    assert.ok(job.company && job.designation && job.title && job.summary);
    assert.equal(job.responsibilities.length, 4, job.company);
  }
});
