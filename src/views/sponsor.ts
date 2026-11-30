import { ENGAGEMENTS, REQUEST_STAGES, SPONSORS, TERMS } from '../data';
import { addItem, newId, state } from '../state';
import type { Sponsor } from '../types';
import { availTone, badge, breadcrumb, emptyState, fmtDate, formData, html, initials, navigate, showErrors, stepper, toast } from '../ui';
import type { View } from './layout';

const find = (id: string): Sponsor | undefined => SPONSORS.find((s) => s.id === id);

function notFound(): View {
  return {
    title: 'Not found',
    chrome: 'app',
    body: html`<div class="wrap">${emptyState('Sponsor not found', 'This sponsor may have been removed from the database.', { label: 'Back to database', href: '#/sponsors' })}</div>`,
  };
}

export function profileView(id: string): View {
  const s = find(id);
  if (!s) return notFound();
  const existing = state.items.find((i) => i.kind === 'request' && i.sponsorId === s.id && !i.cancelled);
  const canRequest = s.availability !== 'Unavailable';

  const side = existing
    ? html`<aside class="panel status-panel">
        <h2 class="panel-h">Your request</h2>
        <p class="muted">${existing.subtitle}<br />Sent ${fmtDate(existing.createdAt)}</p>
        ${stepper(REQUEST_STAGES, existing.stage)}
        <a class="btn btn-ghost block" href="#/requests">View in My Requests</a>
      </aside>`
    : html`<aside class="panel">
        <h2 class="panel-h">Request this sponsor</h2>
        <p class="muted">${canRequest ? 'Tell us about your course and the Center will make the introduction.' : 'This sponsor is not taking new requests right now.'}</p>
        ${canRequest
          ? html`<a class="btn btn-primary block" href="#/sponsors/${s.id}/request">Request sponsor</a>`
          : html`<button class="btn btn-primary block" disabled>Request sponsor</button>`}
      </aside>`;

  return {
    title: s.name,
    chrome: 'app',
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: 'Sponsor Database', href: '#/sponsors' }, { label: s.name }])}
        <div class="profile-head">
          <span class="logo-lg">${initials(s.name)}</span>
          <div>
            <h1>${s.name}</h1>
            <p class="muted">${s.industry} · ${s.location} · ${s.size} employees</p>
            <div class="tags">${badge(s.availability, availTone(s.availability))}${s.engagement.map((e) => html`<span class="tag">${e}</span>`)}</div>
          </div>
        </div>
        <div class="two-col">
          <div class="stack">
            <section><h2 class="h3">About</h2><p>${s.about}</p></section>
            <section><h2 class="h3">Project ideas</h2><ul class="bullets">${s.projectIdeas.map((p) => html`<li>${p}</li>`)}</ul></section>
            <section><h2 class="h3">Topics</h2><div class="tags">${s.topics.map((t) => html`<span class="tag">${t}</span>`)}</div></section>
            <section><h2 class="h3">Past courses</h2>
              <table class="data compact"><thead><tr><th>Course</th><th>Engagement</th></tr></thead>
              <tbody>${s.pastCourses.map((c, i) => html`<tr><td>${c}</td><td>${s.engagement[i % s.engagement.length]}</td></tr>`)}</tbody></table>
            </section>
          </div>
          <div class="stack">
            ${side}
            <aside class="panel">
              <h2 class="panel-h">Details</h2>
              <dl class="dl">
                <dt>Primary contact</dt><dd>${s.contact.name}<br /><small class="muted">${s.contact.title}</small></dd>
                <dt>Website</dt><dd>${s.website}</dd>
                <dt>Company size</dt><dd>${s.size}</dd>
              </dl>
              <p class="note">Contact details are shared once the Center confirms a match.</p>
            </aside>
          </div>
        </div>
      </div>`,
  };
}

export function requestView(id: string): View {
  const s = find(id);
  if (!s) return notFound();
  const types = ENGAGEMENTS.filter((e) => s.engagement.includes(e));
  return {
    title: `Request ${s.name}`,
    chrome: 'app',
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: 'Sponsor Database', href: '#/sponsors' }, { label: s.name, href: `#/sponsors/${s.id}` }, { label: 'Request' }])}
        <h1>Request Sponsor</h1>
        <p class="lede">Share a few details about your course. We'll review and reach out to ${s.name} on your behalf.</p>
        <div class="two-col">
          <form class="form" id="request-form" novalidate>
            <fieldset class="group"><legend>Course</legend>
              <div class="row">
                <div class="field" data-field="code"><label for="code">Course code *</label><input id="code" name="code" placeholder="e.g. OM 310" /></div>
                <div class="field" data-field="section"><label for="section">Section</label><input id="section" name="section" placeholder="e.g. A" /></div>
              </div>
              <div class="field" data-field="courseTitle"><label for="courseTitle">Course title *</label><input id="courseTitle" name="courseTitle" /></div>
              <div class="row">
                <div class="field" data-field="term"><label for="term">Term *</label>
                  <select id="term" name="term"><option value="">Select a term</option>${TERMS.map((t) => html`<option>${t}</option>`)}</select></div>
                <div class="field" data-field="students"><label for="students">Number of students</label><input id="students" name="students" type="number" min="1" /></div>
              </div>
            </fieldset>
            <fieldset class="group"><legend>Engagement</legend>
              <div class="field" data-field="engagement"><span class="label">Type of engagement *</span>
                <div class="radios">${types.map((t, i) => html`<label class="radio-card"><input type="radio" name="engagement" value="${t}" ${i === 0 ? 'checked' : ''} /> ${t}</label>`)}</div>
              </div>
              <div class="field" data-field="description"><label for="description">What would you like to do with this sponsor? *</label>
                <textarea id="description" name="description" rows="5" placeholder="Describe the project, learning goals, and what you'd need from the sponsor."></textarea>
                <p class="hint">At least 20 characters.</p></div>
              <div class="field" data-field="dates"><label for="dates">Preferred dates or weeks</label><input id="dates" name="dates" placeholder="e.g. Weeks 6–10" /></div>
            </fieldset>
            <div class="field" data-field="agree"><label class="check"><input type="checkbox" name="agree" value="yes" /> I'm available to meet with the sponsor before the term starts *</label></div>
            <div class="form-actions">
              <button class="btn btn-primary" type="submit">Submit request</button>
              <a class="btn btn-ghost" href="#/sponsors/${s.id}">Cancel</a>
            </div>
          </form>
          <aside class="panel">
            <div class="mini-org"><span class="logo-md">${initials(s.name)}</span><div><strong>${s.name}</strong><br /><small class="muted">${s.industry}</small></div></div>
            ${badge(s.availability, availTone(s.availability))}
            <h3 class="panel-h">What happens next</h3>
            ${stepper(REQUEST_STAGES, 0)}
          </aside>
        </div>
      </div>`,
    mount(root) {
      const form = root.querySelector<HTMLFormElement>('#request-form')!;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const d = formData(form);
        const errors: Record<string, string> = {};
        if (!d.code?.trim()) errors.code = 'Enter a course code.';
        if (!d.courseTitle?.trim()) errors.courseTitle = 'Enter the course title.';
        if (!d.term) errors.term = 'Choose a term.';
        if (!d.engagement) errors.engagement = 'Choose an engagement type.';
        if ((d.description ?? '').trim().length < 20) errors.description = 'Add a short description (20+ characters).';
        if (!d.agree) errors.agree = 'Please confirm your availability.';
        if (!showErrors(form, errors)) return;
        addItem({
          id: newId('r'),
          kind: 'request',
          title: s.name,
          sponsorId: s.id,
          subtitle: `${d.code.trim()} · ${d.term} · ${d.engagement}`,
          createdAt: new Date().toISOString(),
          stage: 0,
          details: { Course: `${d.code} ${d.courseTitle}`, Term: d.term, Students: d.students || '—', Description: d.description },
        });
        toast(`Request sent for ${s.name}`);
        navigate(`#/sponsors/${s.id}`);
      });
    },
  };
}
