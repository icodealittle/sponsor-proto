import { state } from '../state';
import { html, initials, type Raw } from '../ui';

export interface View {
  title: string;
  body: Raw;
  /** Wire up events after the HTML is in the DOM. */
  mount?: (root: HTMLElement) => void | (() => void);
  /** Marketing pages use the full-width site chrome; app pages use the portal header. */
  chrome?: 'site' | 'app';
}

export function shell(view: View, active: string): Raw {
  const u = state.user;
  const nav = [
    { href: '#/sponsors', label: 'Sponsor Database', key: 'sponsors' },
    { href: '#/submit', label: 'Submit a Sponsor', key: 'submit' },
    { href: '#/requests', label: 'My Requests', key: 'requests' },
  ];
  const userArea = u
    ? html`<div class="user-menu">
        <button class="avatar" data-action="toggle-user" aria-haspopup="true" aria-expanded="false" title="${u.name}">${initials(u.name)}</button>
        <div class="user-pop" hidden>
          <p><strong>${u.name}</strong><br /><small>${u.email}</small></p>
          <a href="#/requests">My Requests &amp; Submissions</a>
          <button class="linklike" data-action="logout">Log out</button>
        </div>
      </div>`
    : html`<button class="btn btn-sm btn-outline-light" data-action="login">Log in</button>`;

  const header =
    view.chrome === 'site'
      ? html`<header class="site-header">
          <div class="utility"><div class="wrap">
            <a class="brand" href="#/"><span class="logo-mark">U</span><span>University</span></a>
            <nav class="utility-links"><a href="#/">Programs</a><a href="#/find-a-sponsor">Center for Innovation</a>${userArea}</nav>
          </div></div>
          <div class="subnav"><div class="wrap">
            <a href="#/" class="${active === 'programs' ? 'on' : ''}">Programs &amp; Partnerships</a>
            <a href="#/find-a-sponsor" class="${active === 'find' ? 'on' : ''}">Find a Class Sponsor</a>
            <a href="#/">Faculty Resources</a><a href="#/">Events</a>
          </div></div>
        </header>`
      : html`<header class="app-header"><div class="wrap">
          <a class="brand dark" href="#/portal"><span class="logo-mark">U</span><span>Class Sponsors</span></a>
          <nav class="app-nav">${nav.map((n) => html`<a href="${n.href}" class="${active === n.key ? 'on' : ''}">${n.label}</a>`)}</nav>
          ${userArea}
        </div></header>`;

  return html`
    <a class="skip" href="#main">Skip to content</a>
    ${header}
    <main id="main" class="${view.chrome === 'site' ? 'site-main' : 'app-main'}">${view.body}</main>
    <footer class="footer"><div class="wrap">
      <span>Prototype · no real data or authentication</span>
      <span class="demo-tools">Demo:
        <button class="linklike" data-action="reset-demo">Reset data</button> ·
        <button class="linklike" data-action="empty-demo">Show empty states</button>
      </span>
    </div></footer>`;
}
