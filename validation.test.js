import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBody } from '../src/routes.js';

test('required fields are rejected', () => {
  const errors = validateBody({ company: '', role: '' });
  assert.equal(errors.company, 'Company is required');
  assert.equal(errors.role, 'Role is required');
});

test('valid application input passes validation', () => {
  assert.deepEqual(validateBody({ company: 'Frigga Cloud', role: 'Developer Intern', status: 'Applied', appliedDate: '2026-12-17' }), {});
});
