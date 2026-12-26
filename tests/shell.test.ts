import test from 'node:test';
import assert from 'node:assert/strict';
import { COMMANDS, HOME, runCommand } from '../src/lib/portfolio-shell';

test('open goes to pages and projects', () => {
  assert.equal(runCommand('open work', HOME).navigate, '/work');
  assert.equal(runCommand('open projects', HOME).navigate, '/work');
  assert.equal(runCommand('open home', HOME).navigate, '/');
  assert.equal(runCommand('open adda', HOME).navigate, '/work/adda');
  assert.equal(runCommand('open nope', HOME).navigate, undefined);
});

test('pet is gone, private repo is not linked', () => {
  assert.ok(!(COMMANDS as readonly string[]).includes('pet'));
  assert.doesNotMatch(
    JSON.stringify(runCommand('projects', HOME)),
    /shahadathhs\/khelar-jhuli/,
  );
});
