import test from 'node:test';
import assert from 'node:assert/strict';
import { HOME, runCommand } from '../src/lib/portfolio-shell';

test('open goes to pages and projects', () => {
  assert.equal(runCommand('open work', HOME).navigate, '/work');
  assert.equal(runCommand('open projects', HOME).navigate, '/work');
  assert.equal(runCommand('open home', HOME).navigate, '/');
  assert.equal(runCommand('open adda', HOME).navigate, '/work/adda');
  assert.equal(runCommand('open nope', HOME).navigate, undefined);
});

test('pet opens the companion, private repo is not linked', () => {
  assert.equal(runCommand('pet', HOME).openPet, true);
  assert.doesNotMatch(
    JSON.stringify(runCommand('projects', HOME)),
    /shahadathhs\/khelar-jhuli/,
  );
});
