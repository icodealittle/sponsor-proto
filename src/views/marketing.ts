import { state } from '../state';
import { breadcrumb, html } from '../ui';
import type { View } from './layout';

const photo = (label: string, hue: number) =>
  html`<div class="photo" style="--h:${hue}" role="img" aria-label="${label}"></div>`;

export function programsView(): View {
  const featured = [
    { t: 'Class Sponsors', d: 'Connect your course with an organization for real-world projects, speakers and case studies.', href: '#/find-a-sponsor', cta: 'Find a sponsor', h: 210 },
    { t: 'Faculty Fellows', d: 'A year-long cohort exploring new approaches to teaching and learning.', href: '#/', cta: 'Learn more', h: 190 },
  ];
  const more = [
    ['Teaching Circles', 230], ['Course Design Studio', 200], ['Learning Analytics', 220],
    ['Community Partnerships', 205], ['Open Educational Resources', 215],
  ] as const;
  return {
    title: 'Programs and Partnerships',
    chrome: 'site',
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: 'Home', href: '#/' }, { label: 'Programs and Partnerships' }])}
        <h1>Programs and Partnerships</h1>
        <p class="lede">Programs that help faculty bring new ideas, tools and partners into the classroom.</p>
        <h2 class="section-h">Featured programs</h2>
        <div class="promo-grid two">
          ${featured.map((f) => html`<article class="promo">
            ${photo(f.t, f.h)}
            <div class="promo-body"><h3>${f.t}</h3><p>${f.d}</p><a class="btn btn-yellow" href="${f.href}">${f.cta}</a></div>
          </article>`)}
        </div>
        <h2 class="section-h">More programs and partnerships</h2>
        <div class="promo-grid three">
          ${more.map(([t, h]) => html`<article class="promo small">
            ${photo(t, h)}
            <div class="promo-body"><h3>${t}</h3><p>Short description of the program and who it's for.</p><a class="btn btn-yellow btn-sm" href="#/">Learn more</a></div>
          </article>`)}
        </div>
      </div>`,
  };
}

export function findSponsorView(): View {
  const tiles = [
    ['Class projects', 'Students tackle a real problem the sponsor is facing.'],
    ['Guest speakers', 'Industry voices bring course concepts to life.'],
    ['Case studies & visits', 'Live cases and site visits ground theory in practice.'],
  ];
  const steps = [
    ['Browse', 'Search the sponsor database by industry, topic and availability.'],
    ['Request', 'Tell us about your course and what you have in mind.'],
    ['Connect', 'The Center reaches out and introduces you to the sponsor.'],
    ['Teach', 'Run the engagement and share feedback afterwards.'],
  ];
  return {
    title: 'Find a Class Sponsor',
    chrome: 'site',
    body: html`
      <div class="wrap">
        ${breadcrumb([{ label: 'Programs and Partnerships', href: '#/' }, { label: 'Find a Class Sponsor' }])}
        <h1>Find a Class Sponsor</h1>
        <p class="lede">Class sponsors are organizations that partner with faculty to give students hands-on experience with real business challenges.</p>
        <h2 class="section-h">What is a class sponsor?</h2>
        <div class="tiles">${tiles.map(([t, d]) => html`<div class="tile"><h3>${t}</h3><p>${d}</p></div>`)}</div>
        <h2 class="section-h">How it works</h2>
        <ol class="how">${steps.map(([t, d], i) => html`<li><span class="num">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`)}</ol>
        <div class="callout">
          <div><h3>Ready to get started?</h3><p>Log in with your university account to browse sponsors and track requests.</p></div>
          ${state.user
            ? html`<a class="btn btn-primary" href="#/portal">Go to Class Sponsors</a>`
            : html`<button class="btn btn-primary" data-action="login" data-next="#/portal">Log in to get started</button>`}
        </div>
      </div>`,
  };
}

export function hubView(): View {
  const name = state.user?.name.split(' ')[0] ?? '';
  return {
    title: 'Class Sponsors',
    chrome: 'app',
    body: html`
      <div class="wrap narrow">
        ${breadcrumb([{ label: 'Find a Class Sponsor', href: '#/find-a-sponsor' }, { label: 'Class Sponsors' }])}
        <h1>Welcome back, ${name}</h1>
        <p class="lede">What would you like to do?</p>
        <div class="choice-grid">
          <a class="choice" href="#/sponsors">
            <span class="choice-icon" aria-hidden="true">&#128269;</span>
            <h2>Sponsor Database</h2>
            <p>Browse organizations that have partnered with faculty, then request one for your course.</p>
            <span class="btn btn-primary">Browse sponsors</span>
          </a>
          <a class="choice" href="#/submit">
            <span class="choice-icon" aria-hidden="true">&#43;</span>
            <h2>Submit a Sponsor</h2>
            <p>Know an organization that would make a great partner? Suggest it for the database.</p>
            <span class="btn btn-ghost">Submit a sponsor</span>
          </a>
        </div>
        <p class="muted center"><a href="#/requests">View my requests &amp; submissions &rarr;</a></p>
      </div>`,
  };
}
