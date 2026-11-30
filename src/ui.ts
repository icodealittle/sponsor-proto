/** Tiny safe templating: values are escaped unless wrapped with `raw()` or produced by `html`. */
export class Raw {
  constructor(public readonly value: string) {}
  toString(): string {
    return this.value;
  }
}

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (v: unknown): string => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
export const raw = (s: string): Raw => new Raw(s);

function render(v: unknown): string {
  if (v == null || v === false) return '';
  if (v instanceof Raw) return v.value;
  if (Array.isArray(v)) return v.map(render).join('');
  return esc(v);
}

export function html(strings: TemplateStringsArray, ...vals: unknown[]): Raw {
  let out = strings[0];
  vals.forEach((v, i) => (out += render(v) + strings[i + 1]));
  return new Raw(out);
}

export const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T | null =>
  root.querySelector<T>(sel);

export function navigate(hash: string): void {
  if (location.hash === hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
  else location.hash = hash;
}

export function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export const initials = (name: string): string =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/* ---------- Toasts ---------- */
export function toast(message: string): void {
  const host = $('#toasts')!;
  const el = document.createElement('div');
  el.className = 'toast';
  el.setAttribute('role', 'status');
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => el.classList.add('out'), 2800);
  setTimeout(() => el.remove(), 3200);
}

/* ---------- Modal ---------- */
export interface ModalOptions {
  title: string;
  body: Raw;
  actions: { label: string; variant?: 'primary' | 'danger' | 'ghost'; onClick?: () => void }[];
}

export function openModal(opts: ModalOptions): void {
  closeModal();
  const host = $('#modal-root')!;
  host.innerHTML = html`
    <div class="modal-backdrop" data-close-modal>
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button class="icon-btn modal-x" aria-label="Close" data-close-modal>&times;</button>
        <h2 id="modal-title">${opts.title}</h2>
        <div class="modal-body">${opts.body}</div>
        <div class="modal-actions">
          ${opts.actions.map((a, i) => html`<button class="btn btn-${a.variant ?? 'ghost'}" data-modal-action="${i}">${a.label}</button>`)}
        </div>
      </div>
    </div>`.value;
  host.querySelectorAll<HTMLElement>('[data-modal-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const a = opts.actions[Number(btn.dataset.modalAction)];
      closeModal();
      a.onClick?.();
    });
  });
  host.querySelectorAll<HTMLElement>('[data-close-modal]').forEach((el) =>
    el.addEventListener('click', (e) => {
      if (e.target === el) closeModal();
    }),
  );
  (host.querySelector('.modal .btn-primary, .modal .btn-danger') as HTMLElement | null)?.focus();
}

export function closeModal(): void {
  const host = $('#modal-root');
  if (host) host.innerHTML = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ---------- Shared components ---------- */
export function stepper(stages: string[], current: number, cancelled = false): Raw {
  return html`
    <ol class="stepper ${cancelled ? 'is-cancelled' : ''}" aria-label="Progress">
      ${stages.map((s, i) => {
        const st = i < current ? 'done' : i === current ? 'current' : 'todo';
        return html`<li class="step ${st}" ${i === current ? raw('aria-current="step"') : ''}>
          <span class="dot">${st === 'done' ? raw('&#10003;') : ''}</span><span class="label">${s}</span>
        </li>`;
      })}
    </ol>`;
}

export function badge(text: string, tone: string): Raw {
  return html`<span class="badge badge-${tone}">${text}</span>`;
}

export function availTone(a: string): string {
  return a === 'Available' ? 'green' : a === 'Limited' ? 'amber' : 'gray';
}

export function emptyState(title: string, text: string, cta?: { label: string; href: string }): Raw {
  return html`
    <div class="empty">
      <div class="empty-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28"><path fill="currentColor" d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm2 0v9h4l1 2h4l1-2h4V5z"/></svg>
      </div>
      <h3>${title}</h3>
      <p>${text}</p>
      ${cta ? html`<a class="btn btn-primary" href="${cta.href}">${cta.label}</a>` : ''}
    </div>`;
}

export function breadcrumb(items: { label: string; href?: string }[]): Raw {
  return html`<nav class="crumbs" aria-label="Breadcrumb">
    ${items.map((it, i) =>
      html`${i ? raw('<span aria-hidden="true">/</span>') : ''}${it.href ? html`<a href="${it.href}">${it.label}</a>` : html`<span aria-current="page">${it.label}</span>`}`,
    )}
  </nav>`;
}

/** Read a form into a plain object; multi-value fields (checkbox groups) become comma lists. */
export function formData(form: HTMLFormElement): Record<string, string> {
  const fd = new FormData(form);
  const out: Record<string, string> = {};
  for (const key of new Set(fd.keys())) out[key] = fd.getAll(key).map(String).join(', ');
  return out;
}

export function showErrors(form: HTMLFormElement, errors: Record<string, string>): boolean {
  form.querySelectorAll('.field-error').forEach((e) => e.remove());
  form.querySelectorAll('.invalid').forEach((e) => e.classList.remove('invalid'));
  const keys = Object.keys(errors);
  for (const k of keys) {
    const field = form.querySelector<HTMLElement>(`[data-field="${k}"]`);
    if (!field) continue;
    field.classList.add('invalid');
    const msg = document.createElement('p');
    msg.className = 'field-error';
    msg.textContent = errors[k];
    field.appendChild(msg);
  }
  if (keys.length) form.querySelector<HTMLElement>('.invalid input, .invalid select, .invalid textarea')?.focus();
  return keys.length === 0;
}
