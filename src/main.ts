import './styles.css';
import { resetDemo, save, state } from './state';
import type { Route } from './types';
import { $, html, navigate, openModal, toast } from './ui';
import { databaseView } from './views/database';
import { shell, type View } from './views/layout';
import { findSponsorView, hubView, programsView } from './views/marketing';
import { requestsView } from './views/requests';
import { profileView, requestView } from './views/sponsor';
import { submitView, thanksView } from './views/submit';

const app = $('#app')!;
let cleanup: (() => void) | void;

function parse(): Route {
  const [p, qs = ''] = location.hash.replace(/^#/, '').split('?');
  return { path: p.split('/').filter(Boolean), query: new URLSearchParams(qs) };
}

/** Returns [view, activeNavKey, requiresLogin]. */
function resolve({ path, query }: Route): [View, string, boolean] {
  const [a, b, c] = path;
  switch (a) {
    case undefined: return [programsView(), 'programs', false];
    case 'find-a-sponsor': return [findSponsorView(), 'find', false];
    case 'portal': return [hubView(), '', true];
    case 'sponsors':
      if (!b) return [databaseView(), 'sponsors', true];
      return [c === 'request' ? requestView(b) : profileView(b), 'sponsors', true];
    case 'submit':
      return [b === 'thanks' && c ? thanksView(c) : submitView(), 'submit', true];
    case 'requests': return [requestsView(query), 'requests', true];
    default: return [programsView(), 'programs', false];
  }
}

function render(): void {
  if (typeof cleanup === 'function') cleanup();
  const route = parse();
  let [view, active, needsLogin] = resolve(route);
  let pending: string | null = null;
  if (needsLogin && !state.user) {
    pending = location.hash;
    [view, active] = [findSponsorView(), 'find'];
  }
  document.title = `${view.title} · Class Sponsors (prototype)`;
  // Fresh container each render so per-view listeners are dropped with the old DOM.
  const page = document.createElement('div');
  page.className = 'page';
  page.innerHTML = shell(view, active).value;
  app.replaceChildren(page);
  cleanup = view.mount?.(page);
  window.scrollTo(0, 0);
  if (pending) openLogin(pending, true);
}

function openLogin(next = '#/portal', gated = false): void {
  openModal({
    title: 'Log in',
    body: html`
      <p>Use your university account to access Class Sponsors.</p>
      <div class="sso-box"><span class="logo-mark">U</span><div><strong>University single sign-on</strong><br /><small class="muted">Prototype: signs you in as a demo faculty member</small></div></div>`,
    actions: [
      { label: 'Cancel', variant: 'ghost', onClick: () => { if (gated) navigate('#/find-a-sponsor'); } },
      {
        label: 'Continue with SSO',
        variant: 'primary',
        onClick: () => {
          state.user = { name: 'Jordan Rivera', email: 'jrivera@university.example.edu' };
          save();
          toast('Signed in as Jordan Rivera');
          navigate(next);
        },
      },
    ],
  });
}

/* Global, delegated actions that live in the shell (header/footer). */
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const el = t.closest<HTMLElement>('[data-action]');
  const pop = $('.user-pop');
  if (pop && !t.closest('.user-menu')) pop.hidden = true;
  if (!el) return;
  switch (el.dataset.action) {
    case 'login': openLogin(el.dataset.next); break;
    case 'logout':
      state.user = null; save(); toast('Logged out'); navigate('#/find-a-sponsor'); break;
    case 'toggle-user':
      if (pop) { pop.hidden = !pop.hidden; el.setAttribute('aria-expanded', String(!pop.hidden)); }
      break;
    case 'reset-demo': resetDemo(); toast('Demo data reset'); render(); break;
    case 'empty-demo': resetDemo(true); toast('All requests cleared'); render(); break;
  }
});

window.addEventListener('hashchange', render);
render();
