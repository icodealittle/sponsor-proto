import { ENGAGEMENTS, INDUSTRIES, SPONSORS } from '../data';
import { emptyFilters, save, state } from '../state';
import type { Availability, Engagement, Sponsor } from '../types';
import { $, availTone, badge, breadcrumb, emptyState, html, initials, type Raw } from '../ui';
import type { View } from './layout';

const AVAIL: Availability[] = ['Available', 'Limited', 'Unavailable'];
const AVAIL_ORDER: Record<Availability, number> = { Available: 0, Limited: 1, Unavailable: 2 };

export function filterSponsors(): Sponsor[] {
  const f = state.filters;
  const q = f.q.trim().toLowerCase();
  return SPONSORS.filter((s) => {
    if (q && ![s.name, s.industry, s.location, ...s.topics].join(' ').toLowerCase().includes(q)) return false;
    if (f.industries.length && !f.industries.includes(s.industry)) return false;
    if (f.availability.length && !f.availability.includes(s.availability)) return false;
    if (f.engagement.length && !f.engagement.some((e) => s.engagement.includes(e))) return false;
    return true;
  }).sort((a, b) =>
    f.sort === 'availability'
      ? AVAIL_ORDER[a.availability] - AVAIL_ORDER[b.availability] || a.name.localeCompare(b.name)
      : a.name.localeCompare(b.name),
  );
}

const activeCount = () => state.filters.industries.length + state.filters.availability.length + state.filters.engagement.length;

function checkGroup(name: string, legend: string, options: readonly string[], selected: readonly string[]): Raw {
  return html`<fieldset><legend>${legend}</legend>
    ${options.map((o) => html`<label class="check"><input type="checkbox" name="${name}" value="${o}" ${selected.includes(o) ? 'checked' : ''} /> ${o}</label>`)}
  </fieldset>`;
}

function chips(): Raw {
  const f = state.filters;
  const all = [
    ...f.industries.map((v) => ['industries', v]),
    ...f.availability.map((v) => ['availability', v]),
    ...f.engagement.map((v) => ['engagement', v]),
  ];
  if (!all.length) return html``;
  return html`<div class="chips">
    ${all.map(([k, v]) => html`<button class="chip" data-remove="${k}" data-value="${v}" aria-label="Remove filter ${v}">${v} <span aria-hidden="true">&times;</span></button>`)}
    <button class="linklike" data-clear>Clear all</button>
  </div>`;
}

function table(list: Sponsor[]): Raw {
  return html`<div class="table-wrap"><table class="data">
    <thead><tr><th>Sponsor</th><th>Industry</th><th>Engagement types</th><th>Topics</th><th>Availability</th><th><span class="sr">Actions</span></th></tr></thead>
    <tbody>
      ${list.map((s) => html`<tr data-href="#/sponsors/${s.id}">
        <td><div class="org"><span class="logo-sm">${initials(s.name)}</span><div><a href="#/sponsors/${s.id}">${s.name}</a><small>${s.location}</small></div></div></td>
        <td>${s.industry}</td>
        <td>${s.engagement.join(', ')}</td>
        <td>${s.topics.slice(0, 2).join(', ')}${s.topics.length > 2 ? html` <span class="muted">+${s.topics.length - 2}</span>` : ''}</td>
        <td>${badge(s.availability, availTone(s.availability))}</td>
        <td class="right"><a class="btn btn-sm btn-ghost" href="#/sponsors/${s.id}">View</a></td>
      </tr>`)}
    </tbody></table></div>`;
}

function grid(list: Sponsor[]): Raw {
  return html`<div class="card-grid">
    ${list.map((s) => html`<a class="sponsor-card" href="#/sponsors/${s.id}">
      <div class="sc-top"><span class="logo-md">${initials(s.name)}</span>${badge(s.availability, availTone(s.availability))}</div>
      <h3>${s.name}</h3>
      <p class="muted">${s.industry} · ${s.location}</p>
      <div class="tags">${s.topics.map((t) => html`<span class="tag">${t}</span>`)}</div>
      <p class="sc-foot">${s.engagement.join(' · ')}</p>
    </a>`)}
  </div>`;
}

function results(): Raw {
  const list = filterSponsors();
  const body = !list.length
    ? emptyState('No sponsors match your search', "Try removing a filter or searching for a different keyword. Don't see who you need? Suggest a new sponsor.", { label: 'Submit a sponsor', href: '#/submit' })
    : state.view === 'table' ? table(list) : grid(list);
  return html`${chips()}<p class="count" aria-live="polite">${list.length} of ${SPONSORS.length} sponsors</p>${body}`;
}

export function databaseView(): View {
  const f = state.filters;
  const n = activeCount();
  return {
    title: 'Sponsor Database',
    chrome: 'app',
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: 'Class Sponsors', href: '#/portal' }, { label: 'Sponsor Database' }])}
        <div class="page-head">
          <div><h1>Sponsor Database</h1><p class="lede">Browse organizations available to partner with your course.</p></div>
          <a class="btn btn-ghost" href="#/submit">+ Submit a sponsor</a>
        </div>
        <div class="toolbar">
          <label class="search"><span class="sr">Search sponsors</span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M10 2a8 8 0 0 1 6.3 12.9l5.4 5.4-1.4 1.4-5.4-5.4A8 8 0 1 1 10 2m0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12"/></svg>
            <input id="q" type="search" placeholder="Search by name, industry or topic" value="${f.q}" autocomplete="off" />
          </label>
          <div class="filter-wrap">
            <button class="btn btn-ghost" id="filter-btn" aria-expanded="false" aria-controls="filter-panel">Filters${n ? html` <span class="pill">${n}</span>` : ''}</button>
            <form id="filter-panel" class="filter-panel" hidden>
              ${checkGroup('industries', 'Industry', INDUSTRIES, f.industries)}
              ${checkGroup('availability', 'Availability', AVAIL, f.availability)}
              ${checkGroup('engagement', 'Engagement type', ENGAGEMENTS, f.engagement)}
              <div class="fp-actions"><button type="button" class="linklike" data-clear>Reset</button><button type="submit" class="btn btn-primary btn-sm">Apply</button></div>
            </form>
          </div>
          <label class="sort"><span>Sort</span>
            <select id="sort"><option value="name" ${f.sort === 'name' ? 'selected' : ''}>Name (A–Z)</option><option value="availability" ${f.sort === 'availability' ? 'selected' : ''}>Availability</option></select>
          </label>
          <div class="seg" role="group" aria-label="View">
            <button data-view="table" aria-pressed="${state.view === 'table'}" title="Table view">&#9776;</button>
            <button data-view="grid" aria-pressed="${state.view === 'grid'}" title="Card view">&#9638;</button>
          </div>
        </div>
        <div id="results">${results()}</div>
      </div>`,
    mount(root) {
      const res = $('#results', root)!;
      const refresh = () => {
        res.innerHTML = results().value;
        const btn = $('#filter-btn', root)!;
        const c = activeCount();
        btn.innerHTML = `Filters${c ? ` <span class="pill">${c}</span>` : ''}`;
      };
      const panel = $<HTMLFormElement>('#filter-panel', root)!;
      const fbtn = $('#filter-btn', root)!;
      const togglePanel = (open = panel.hidden) => {
        panel.hidden = !open;
        fbtn.setAttribute('aria-expanded', String(open));
      };

      $<HTMLInputElement>('#q', root)!.addEventListener('input', (e) => {
        state.filters.q = (e.target as HTMLInputElement).value;
        refresh();
      });
      $<HTMLSelectElement>('#sort', root)!.addEventListener('change', (e) => {
        state.filters.sort = (e.target as HTMLSelectElement).value as 'name' | 'availability';
        refresh();
      });
      fbtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePanel();
      });
      const outside = (e: MouseEvent) => {
        if (!panel.hidden && !panel.contains(e.target as Node) && !fbtn.contains(e.target as Node)) togglePanel(false);
      };
      document.addEventListener('click', outside);
      panel.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(panel);
        state.filters.industries = fd.getAll('industries').map(String);
        state.filters.availability = fd.getAll('availability').map(String) as Availability[];
        state.filters.engagement = fd.getAll('engagement').map(String) as Engagement[];
        togglePanel(false);
        refresh();
      });
      root.addEventListener('click', (e) => {
        const t = e.target as HTMLElement;
        const view = t.closest<HTMLElement>('[data-view]');
        if (view) {
          state.view = view.dataset.view as 'table' | 'grid';
          save();
          root.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b === view)));
          refresh();
          return;
        }
        if (t.closest('[data-clear]')) {
          const q = state.filters.q;
          state.filters = { ...emptyFilters(), q, sort: state.filters.sort };
          panel.querySelectorAll<HTMLInputElement>('input').forEach((i) => (i.checked = false));
          refresh();
          return;
        }
        const chip = t.closest<HTMLElement>('[data-remove]');
        if (chip) {
          const key = chip.dataset.remove as 'industries' | 'availability' | 'engagement';
          (state.filters[key] as string[]) = (state.filters[key] as string[]).filter((v) => v !== chip.dataset.value);
          const box = panel.querySelector<HTMLInputElement>(`input[name="${key}"][value="${chip.dataset.value}"]`);
          if (box) box.checked = false;
          refresh();
          return;
        }
        const row = t.closest<HTMLElement>('tr[data-href]');
        if (row && !t.closest('a,button')) location.hash = row.dataset.href!;
      });
      return () => document.removeEventListener('click', outside);
    },
  };
}
