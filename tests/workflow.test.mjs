// Copyright 2026 Marco Baroni and the Royaume ONE contributors.
// SPDX-License-Identifier: Apache-2.0
import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceMission, advanceResource } from '../packages/core/workflow.mjs';

const context = { owner: 'owner', completedIds: ['first'] };
const ready = { id: 'second', state: 'READY', dependencies: ['first'] };
const proof = { reference: 'synthetic-test-report', reviewedBy: 'inspector' };
const claim = { type: 'claim', actor: 'agent' };
const submit = { type: 'submit', actor: 'agent', evidence: proof };
const approve = { type: 'approve', actor: 'owner' };

test('only a ready mission with complete dependencies can be claimed', () => {
  assert.equal(advanceMission(ready, claim, { completedIds: [] }).ok, false);
  assert.equal(advanceMission(ready, claim, context).value.state, 'RUNNING');
  assert.equal(advanceMission(ready, { type: 'claim' }, context).ok, false);
});
test('a duplicate claim is rejected', () => {
  const running = advanceMission(ready, claim, context).value;
  assert.equal(advanceMission(running, claim, context).ok, false);
});
test('submission requires assignee and evidence', () => {
  const running = advanceMission(ready, claim, context).value;
  assert.equal(advanceMission(running, { ...submit, evidence: {} }, context).ok, false);
  assert.equal(advanceMission(running, { ...submit, actor: 'other' }, context).ok, false);
});
test('semi-auto requires owner after submission, not worker self-approval', () => {
  const running = advanceMission(ready, claim, context).value;
  assert.equal(advanceMission(running, approve, context).ok, false);
  const review = advanceMission(running, submit, context).value;
  assert.equal(advanceMission(review, { ...approve, actor: 'agent' }, context).ok, false);
  assert.equal(advanceMission(review, approve, context).value.state, 'DONE');
});
const spotted = { id: 'r', state: 'spotted' };
const verify = { type: 'verify', source: 'https://example.com/design-reference', license: 'Synthetic example' };
const evaluate = { type: 'evaluate', evidence: proof, passed: true, baseline: 'before', counterexample: 'missing input' };
const adopt = { type: 'adopt', actor: 'owner' };
test('source verification rejects missing or non-HTTPS provenance', () => {
  assert.equal(advanceResource(spotted, { ...verify, license: '' }).ok, false);
  assert.equal(advanceResource(spotted, { ...verify, source: 'file:///private' }).ok, false);
  assert.equal(advanceResource(spotted, verify).value.state, 'verified');
});
test('a verified resource must pass an evaluation with a counterexample', () => {
  const verified = advanceResource(spotted, verify).value;
  assert.equal(advanceResource(verified, { ...evaluate, counterexample: '' }).ok, false);
  assert.equal(advanceResource(verified, { ...evaluate, passed: false }).ok, false);
  assert.equal(advanceResource(verified, evaluate).value.state, 'evaluated');
});
test('only an evaluated resource with separate owner approval is adopted', () => {
  const verified = advanceResource(spotted, verify).value;
  assert.equal(advanceResource(verified, adopt, context).ok, false);
  const evaluated = advanceResource(verified, evaluate).value;
  assert.equal(advanceResource(evaluated, { ...adopt, actor: 'inspector' }, context).ok, false);
  assert.equal(advanceResource(evaluated, adopt, context).value.state, 'adopted');
});
test('reducers leave inputs unchanged and fail closed on unknown events', () => {
  assert.equal(advanceMission(ready, { type: 'unknown' }).ok, false);
  assert.equal(advanceResource(spotted, { type: 'unknown' }).ok, false);
  assert.equal(ready.state, 'READY');
  assert.equal(spotted.state, 'spotted');
});
