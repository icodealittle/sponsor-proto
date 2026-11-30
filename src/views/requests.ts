import { REQUEST_STAGES, SUBMISSION_STAGES } from '../data';
import { findItem, save, state } from '../state';
import type { ItemKind, TrackedItem } from '../types';
import { badge, breadcrumb, emptyState, fmtDate, html, navigate, openModal, stepper, toast, type Raw } from '../ui';
import type { View } from './layout';

type Tab = 'all' | ItemKind;

const stagesFor = (i: TrackedItem) => (i.kind === 'request' ? REQUEST_STAGES : SUBMISSION_STAGES);

function statusBadge(i: TrackedItem): Raw {
  if (i.cancelled) return badge('Cancelled', 'gray');
  const stages = stagesFor(i);
  const done = i.stage === stages.length - 1;
  return badge(stages[i.stage], done ? 'green' : i.stage === 0 ? 'blue' : 'amber');
}

function card(i: TrackedItem): Raw {
  const stages = stagesFor(i);
  const final = i.stage >= stages.length - 1;
  return html`<article class="req-card ${i.cancelled ? 'cancelled' : ''}">
    <header class="row-between">
      <div>
        <span class="kind">${i.kind === 'request' ? 'Sponsor request' : 'Sponsor submission'}</span>
        <h3>${i.sponsorId ? html`<a href="#/sponsors/${i.sponsorId}">${i.title}</a>` : i.title}</h3>
        <p class="muted">${i.subtitle} · ${fmtDate(i.createdAt)}</p>
      </div>
      ${statusBadge(i)}
    </header>
    ${stepper(stages, i.stage, i.cancelled)}
    ${i.cancelled
      ? ''
      : html`<footer class="req-actions">
          <button class="linklike" data-details="${i.id}">Details</button>
          ${final ? '' : html`<button class="linklike danger" data-cancel="${i.id}">Cancel ${i.kind}</button>`}
          ${final ? '' : html`<button class="linklike demo" data-advance="${i.id}" title="Prototype only: simulate a status update">Advance status (demo)</button>`}
        </footer>`}
  </article>`;
}

export function requestsView(query: URLSearchParams): View {
  const tab = (['all', 'request', 'submission'].includes(query.get('tab') ?? '') ? query.get('tab') : 'all') as Tab;
  const items = state.items.filter((i) => tab === 'all' || i.kind === tab);
  const count = (k: Tab) => state.items.filter((i) => k === 'all' || i.kind === k).length;
  const tabs: [Tab, string][] = [['all', 'All'], ['request', 'Requests'], ['submission', 'Submissions']];

  const empty =
    tab === 'submission'
      ? emptyState('No submissions yet', 'Know a great partner organization? Suggest it for the database.', { label: 'Submit a sponsor', href: '#/submit' })
      : emptyState(
          tab === 'request' ? 'No requests yet' : 'Nothing here yet',
          'Browse the sponsor database and request a sponsor for your course.',
          { label: 'Browse sponsors', href: '#/sponsors' },
        );

  return {
    title: 'My Requests & Submissions',
    chrome: 'app',
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: 'Class Sponsors', href: '#/portal' }, { label: 'My Requests & Submissions' }])}
        <div class="page-head">
          <div><h1>My Requests &amp; Submissions</h1><p class="lede">Track where each request and submission stands.</p></div>
          <a class="btn btn-primary" href="#/sponsors">Find a sponsor</a>
        </div>
        <div class="tabs" role="tablist">
          ${tabs.map(([k, label]) => html`<a role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" href="#/requests?tab=${k}">${label} <span class="pill">${count(k)}</span></a>`)}
        </div>
        <div class="req-list">${items.length ? items.map(card) : empty}</div>
      </div>`,
    mount(root) {
      root.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const cancel = t.closest<HTMLElement>('[data-cancel]');
        const advance = t.closest<HTMLElement>('[data-advance]');
        const details = t.closest<HTMLElement>('[data-details]');
        if (cancel) {
          const item = findItem(cancel.dataset.cancel!)!;
          openModal({
            title: `Cancel this ${item.kind}?`,
            body: html`<p>Your ${item.kind} for <strong>${item.title}</strong> will be withdrawn. ${item.kind === 'request' ? "We'll let the sponsor know if we've already reached out." : ''}</p>`,
            actions: [
              { label: 'Keep it', variant: 'ghost' },
              {
                label: `Cancel ${item.kind}`,
                variant: 'danger',
                onClick: () => {
                  item.cancelled = true;
                  save();
                  toast(`${item.kind === 'request' ? 'Request' : 'Submission'} cancelled`);
                  navigate(location.hash);
                },
              },
            ],
          });
        } else if (advance) {
          const item = findItem(advance.dataset.advance!)!;
          item.stage = Math.min(item.stage + 1, stagesFor(item).length - 1);
          save();
          toast(`Status updated: ${stagesFor(item)[item.stage]}`);
          navigate(location.hash);
        } else if (details) {
          const item = findItem(details.dataset.details!)!;
          openModal({
            title: item.title,
            body: html`<dl class="dl">${Object.entries(item.details).map(([k, v]) => html`<dt>${k}</dt><dd>${v}</dd>`)}<dt>Reference</dt><dd>${item.id.toUpperCase()}</dd></dl>`,
            actions: [{ label: 'Close', variant: 'primary' }],
          });
        }
      });
    },
  };
}
