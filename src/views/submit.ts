import { ENGAGEMENTS, INDUSTRIES, SUBMISSION_STAGES } from '../data';
import { addItem, findItem, newId } from '../state';
import { breadcrumb, emptyState, fmtDate, formData, html, navigate, showErrors, stepper } from '../ui';
import type { View } from './layout';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function submitView(): View {
  return {
    title: 'Submit a Sponsor',
    chrome: 'app',
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: 'Class Sponsors', href: '#/portal' }, { label: 'Submit a Sponsor' }])}
        <h1>Submit a Sponsor</h1>
        <p class="lede">Suggest an organization for the database. The Center reviews every submission before it's listed.</p>
        <div class="two-col">
          <form class="form" id="submit-form" novalidate>
            <fieldset class="group"><legend>Organization</legend>
              <div class="field" data-field="org"><label for="org">Organization name *</label><input id="org" name="org" /></div>
              <div class="row">
                <div class="field" data-field="industry"><label for="industry">Industry *</label>
                  <select id="industry" name="industry"><option value="">Select</option>${INDUSTRIES.map((i) => html`<option>${i}</option>`)}<option>Other</option></select></div>
                <div class="field" data-field="website"><label for="website">Website</label><input id="website" name="website" placeholder="example.com" /></div>
              </div>
            </fieldset>
            <fieldset class="group"><legend>Contact</legend>
              <div class="row">
                <div class="field" data-field="contactName"><label for="contactName">Contact name *</label><input id="contactName" name="contactName" /></div>
                <div class="field" data-field="contactTitle"><label for="contactTitle">Title</label><input id="contactTitle" name="contactTitle" /></div>
              </div>
              <div class="field" data-field="contactEmail"><label for="contactEmail">Contact email *</label><input id="contactEmail" name="contactEmail" type="email" /></div>
              <div class="field" data-field="relationship"><span class="label">Your relationship</span>
                <div class="radios">
                  <label class="radio-card"><input type="radio" name="relationship" value="I know this contact" checked /> I know this contact</label>
                  <label class="radio-card"><input type="radio" name="relationship" value="Cold lead" /> Cold lead</label>
                </div></div>
            </fieldset>
            <fieldset class="group"><legend>Engagement</legend>
              <div class="field" data-field="engagement"><span class="label">Possible engagement types *</span>
                <div class="checks">${ENGAGEMENTS.map((e) => html`<label class="check"><input type="checkbox" name="engagement" value="${e}" /> ${e}</label>`)}</div></div>
              <div class="field" data-field="notes"><label for="notes">Notes</label><textarea id="notes" name="notes" rows="4" placeholder="Anything the Center should know?"></textarea></div>
            </fieldset>
            <div class="form-actions">
              <button class="btn btn-primary" type="submit">Submit sponsor</button>
              <a class="btn btn-ghost" href="#/portal">Cancel</a>
            </div>
          </form>
          <aside class="panel">
            <h2 class="panel-h">Review process</h2>
            ${stepper(SUBMISSION_STAGES, 0)}
            <p class="note">Most submissions are reviewed within 5 business days.</p>
          </aside>
        </div>
      </div>`,
    mount(root) {
      const form = root.querySelector<HTMLFormElement>('#submit-form')!;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const d = formData(form);
        const errors: Record<string, string> = {};
        if (!d.org?.trim()) errors.org = 'Enter the organization name.';
        if (!d.industry) errors.industry = 'Choose an industry.';
        if (!d.contactName?.trim()) errors.contactName = 'Enter a contact name.';
        if (!EMAIL.test(d.contactEmail ?? '')) errors.contactEmail = 'Enter a valid email address.';
        if (!d.engagement) errors.engagement = 'Pick at least one engagement type.';
        if (!showErrors(form, errors)) return;
        const id = newId('s');
        addItem({
          id,
          kind: 'submission',
          title: d.org.trim(),
          subtitle: `${d.industry} · Contact: ${d.contactName.trim()}`,
          createdAt: new Date().toISOString(),
          stage: 0,
          details: { Industry: d.industry, Contact: `${d.contactName} <${d.contactEmail}>`, Engagement: d.engagement },
        });
        navigate(`#/submit/thanks/${id}`);
      });
    },
  };
}

export function thanksView(id: string): View {
  const item = findItem(id);
  if (!item) {
    return { title: 'Not found', chrome: 'app', body: html`<div class="wrap">${emptyState('Submission not found', '', { label: 'My Requests', href: '#/requests' })}</div>` };
  }
  return {
    title: 'Thanks for your submission',
    chrome: 'app',
    body: html`
      <div class="wrap narrow center-col">
        <div class="success-icon" aria-hidden="true">&#10003;</div>
        <h1>Thanks for your submission</h1>
        <p class="lede">We've received <strong>${item.title}</strong>. You'll get an email when its status changes.</p>
        <div class="panel">
          <div class="row-between"><strong>${item.title}</strong><small class="muted">Submitted ${fmtDate(item.createdAt)}</small></div>
          ${stepper(SUBMISSION_STAGES, item.stage)}
        </div>
        <div class="form-actions centered">
          <a class="btn btn-primary" href="#/requests?tab=submission">View my submissions</a>
          <button class="btn btn-ghost" data-again>Submit another</button>
        </div>
      </div>`,
    mount(root) {
      root.querySelector('[data-again]')?.addEventListener('click', () => navigate('#/submit'));
    },
  };
}
