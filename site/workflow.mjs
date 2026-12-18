// Copyright 2026 Marco Baroni and the Royaume ONE contributors.
// SPDX-License-Identifier: Apache-2.0
import { advanceMission, advanceResource } from './packages/core/workflow.mjs';

const $ = id => document.getElementById(id);
const owner = 'demo-owner';
const agent = 'demo-agent';
const evidence = { reference: 'Rapport fictif de recette', reviewedBy: 'demo-inspector' };
const initial = () => ({
  resource: { id: 'resource-1', state: 'spotted' },
  first: { id: 'mission-1', dependencies: [], state: 'READY' },
  second: { id: 'mission-2', dependencies: ['mission-1'], state: 'READY' }
});
let state = initial();
const missionLabels = { READY: 'Prête', RUNNING: 'En cours', REVIEW: 'À valider', DONE: 'Terminée' };
const resourceLabels = { spotted: 'Repérée', verified: 'Vérifiée', evaluated: 'Évaluée', adopted: 'Adoptée' };
const nextResource = {
  spotted: ['Vérifier la source', { type: 'verify', source: 'https://example.com/design-reference', license: 'Exemple fictif' }],
  verified: ['Simuler une recette', { type: 'evaluate', evidence, baseline: 'État initial fictif', counterexample: 'Entrée manquante fictive', passed: true }],
  evaluated: ['Valider l’adoption', { type: 'adopt', actor: owner }]
};
function missionEvent(mission) {
  return {
    READY: ['Prendre la mission', { type: 'claim', actor: agent }],
    RUNNING: ['Remettre une preuve fictive', { type: 'submit', actor: agent, evidence }],
    REVIEW: ['Valider la livraison', { type: 'approve', actor: owner }]
  }[mission.state];
}
function context() { return { owner, completedIds: state.first.state === 'DONE' ? [state.first.id] : [] }; }
function render() {
  $('demo-realm-display').textContent = $('demo-realm-name').value.trim() || 'Mon Royaume';
  $('resource-status').textContent = resourceLabels[state.resource.state];
  const resourceAction = nextResource[state.resource.state];
  $('resource-next').textContent = resourceAction?.[0] || 'Adoption simulée';
  $('resource-next').disabled = !resourceAction;
  for (const key of ['first', 'second']) {
    const mission = state[key], action = missionEvent(mission);
    const locked = key === 'second' && state.first.state !== 'DONE';
    const needsEvaluation = key === 'first' && mission.state === 'RUNNING' && !['evaluated', 'adopted'].includes(state.resource.state);
    $(key + '-status').textContent = locked ? 'Dépendance non terminée' : missionLabels[mission.state];
    $(key + '-next').textContent = needsEvaluation ? 'Évaluer la référence d’abord' : action?.[0] || 'Livraison validée';
    $(key + '-next').disabled = !action || locked || needsEvaluation;
  }
}
function apply(key, result) {
  if (result.ok) {
    state = { ...state, [key]: result.value };
    $('workflow-feedback').textContent = 'État de démonstration actualisé.';
  } else $('workflow-feedback').textContent = 'Action non autorisée dans cet état.';
  render();
}
$('demo-realm-name').addEventListener('input', render);
$('resource-next').addEventListener('click', () => {
  const action = nextResource[state.resource.state];
  if (action) apply('resource', advanceResource(state.resource, action[1], context()));
});
for (const key of ['first', 'second']) {
  $(key + '-next').addEventListener('click', () => {
    const action = missionEvent(state[key]);
    if (action) apply(key, advanceMission(state[key], action[1], context()));
  });
}
$('workflow-reset').addEventListener('click', () => {
  state = initial(); $('demo-realm-name').value = 'Mon Royaume';
  $('workflow-feedback').textContent = 'Démonstration réinitialisée.'; render();
});
render();
