// Copyright 2026 Marco Baroni and the Royaume ONE contributors.
// SPDX-License-Identifier: Apache-2.0

// Pure illustrative reducers. Trusted identity, persistence, leases and real
// approval/evidence verification belong to the future authenticated host.
const fail = reason => ({ ok: false, reason });
const good = value => ({ ok: true, value });
const present = value => typeof value === 'string' && value.trim().length > 0;
const evidence = value => value && present(value.reference) && present(value.reviewedBy);

export function advanceMission(mission, event, context = {}) {
  if (!mission || !event) return fail('invalid-input');
  const next = { ...mission };
  switch (event.type) {
    case 'claim':
      if (mission.state !== 'READY') return fail('not-ready');
      if (!present(event.actor)) return fail('missing-actor');
      if (!Array.isArray(mission.dependencies) ||
        mission.dependencies.some(id => !context.completedIds?.includes(id))) return fail('dependency-incomplete');
      next.state = 'RUNNING'; next.actor = event.actor;
      break;
    case 'submit':
      if (mission.state !== 'RUNNING' || event.actor !== mission.actor) return fail('not-assignee');
      if (!evidence(event.evidence)) return fail('missing-evidence');
      next.state = 'REVIEW'; next.evidence = { ...event.evidence };
      break;
    case 'approve':
      if (mission.state !== 'REVIEW' || !evidence(mission.evidence)) return fail('not-reviewable');
      if (event.actor !== context.owner || !present(context.owner) || event.actor === mission.actor) return fail('owner-approval-required');
      next.state = 'DONE'; next.approvedBy = event.actor;
      break;
    default: return fail('unknown-event');
  }
  return good(next);
}

export function advanceResource(resource, event, context = {}) {
  if (!resource || !event) return fail('invalid-input');
  const next = { ...resource };
  switch (event.type) {
    case 'verify':
      if (resource.state !== 'spotted' || !present(event.source) || !present(event.license)) return fail('verification-incomplete');
      try { if (new URL(event.source).protocol !== 'https:') return fail('invalid-source'); }
      catch { return fail('invalid-source'); }
      next.state = 'verified'; next.source = event.source; next.license = event.license;
      break;
    case 'evaluate':
      if (resource.state !== 'verified' || !evidence(event.evidence)) return fail('evaluation-incomplete');
      if (event.passed !== true || !present(event.baseline) || !present(event.counterexample)) return fail('test-not-passed');
      next.state = 'evaluated'; next.evidence = { ...event.evidence };
      break;
    case 'adopt':
      if (resource.state !== 'evaluated' || !evidence(resource.evidence)) return fail('not-evaluated');
      if (!present(context.owner) || event.actor !== context.owner || event.actor === resource.evidence.reviewedBy) return fail('owner-approval-required');
      next.state = 'adopted'; next.approvedBy = event.actor;
      break;
    default: return fail('unknown-event');
  }
  return good(next);
}
