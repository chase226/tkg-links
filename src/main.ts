import "./style.css";
import { loadAnalytics } from "./analytics";
import {
  CONTACT,
  EXPLORE,
  FILTERS,
  FOOTER_LOCKUP,
  HERO_PHOTO_URL,
  PROFILE,
  SOCIALS,
  URLS,
  isLiveHttpUrl,
  teslaReferralUrl,
  type FilterId,
} from "./config/links";
import { ICONS } from "./icons";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function isExternal(url: string): boolean {
  return url.startsWith("http://") || url.startsWith("https://");
}

function linkAttrs(url: string): string {
  const href = escapeHtml(url);
  if (!isExternal(url)) return `href="${href}"`;
  return `href="${href}" target="_blank" rel="noopener noreferrer"`;
}

function starsMarkup(): string {
  return `<span class="stars" aria-label="5 stars">${ICONS.star.repeat(5)}</span>`;
}

function render(): void {
  const root = document.querySelector<HTMLDivElement>("#app");
  if (!root) return;

  const teslaLive = isLiveHttpUrl(teslaReferralUrl.trim());

  root.innerHTML = `
    <div class="page">
      <main class="phone">
        <header class="hero">
          <img
            class="hero-photo"
            src="${escapeHtml(HERO_PHOTO_URL)}"
            alt="${escapeHtml(PROFILE.name)}"
            width="900"
            height="1126"
          />
          <div class="hero-top-fade" aria-hidden="true"></div>
          <div class="hero-fade">
            <h1 class="name">${escapeHtml(PROFILE.name)}</h1>
            <p class="role">${escapeHtml(PROFILE.subtitle)}</p>
            <p class="headline">${escapeHtml(PROFILE.headlineLead)} <em>${escapeHtml(PROFILE.headlineAccent)}</em></p>
            <nav class="socials" aria-label="Social profiles">
              ${SOCIALS.map(
                (social) => `
                  <a class="social" ${linkAttrs(social.url)} aria-label="${escapeHtml(social.label)}">
                    ${ICONS[social.id]}
                  </a>
                `,
              ).join("")}
            </nav>
            <nav class="quick" aria-label="Contact Chase">
              <a class="quick-btn" href="${CONTACT.sms}">
                ${ICONS.text}<span>Text</span>
              </a>
              <a class="quick-btn" href="${CONTACT.tel}">
                ${ICONS.call}<span>Call</span>
              </a>
              <a class="quick-btn" href="${CONTACT.email}">
                ${ICONS.email}<span>Email</span>
              </a>
            </nav>
          </div>
        </header>

        <div class="body">
          <div class="filters" role="tablist" aria-label="Categories">
            ${FILTERS.map(
              (filter, index) => `
                <button
                  class="filter${index === 0 ? " is-active" : ""}"
                  type="button"
                  role="tab"
                  aria-selected="${index === 0 ? "true" : "false"}"
                  data-filter="${filter.id}"
                >${escapeHtml(filter.label)}</button>
              `,
            ).join("")}
          </div>

          <section class="block" data-cats="buy" aria-labelledby="explore-heading">
            <div class="block-head">
              <p class="eyebrow" id="explore-heading">Explore</p>
              <p class="hint">Swipe for listings, guides, and value</p>
            </div>
            <div class="carousel" tabindex="0">
              ${EXPLORE.map(
                (card) => `
                  <a class="explore-card" ${linkAttrs(card.url)} data-link-id="${escapeHtml(card.id)}">
                    <img src="${escapeHtml(card.image)}" alt="" width="320" height="220" />
                    <span class="explore-title">${escapeHtml(card.title)}</span>
                  </a>
                `,
              ).join("")}
            </div>
          </section>

          <section class="stack">
            <a class="pill pill-primary" data-cats="buy invest agents" ${linkAttrs(URLS.consult)} data-link-id="consult">
              Book a 1-on-1 Consultation
            </a>

            <a class="book-call" href="${escapeHtml(CONTACT.book)}" data-link-id="book-call">
              Book a call
            </a>

            <button
              class="pill pill-disabled"
              type="button"
              disabled
              aria-disabled="true"
              data-cats="buy invest"
              data-link-id="cash-offer"
            >
              <span>Get a Cash Offer</span>
              <span class="badge">Coming soon</span>
            </button>

            <a class="feature reviews" data-cats="buy" ${linkAttrs(URLS.reviews)} data-link-id="reviews">
              <img class="feature-photo feature-photo-reviews" src="${import.meta.env.BASE_URL}media/reviews.jpg" alt="" width="800" height="800" />
              <span class="feature-copy">
                <span class="google-row">
                  <span class="google-g">${ICONS.google}</span>
                  <span class="google-label">Google Reviews</span>
                </span>
                ${starsMarkup()}
                <span class="feature-title">Client Reviews</span>
                <span class="feature-sub">See what Maryland buyers & sellers say</span>
              </span>
            </a>

            <a class="feature" data-cats="invest" ${linkAttrs(URLS.contact)} data-link-id="invest">
              <img class="feature-photo feature-photo-invest" src="${import.meta.env.BASE_URL}media/invest.jpg" alt="" width="800" height="800" />
              <span class="feature-copy">
                <span class="kicker">Invest</span>
                <span class="feature-title">Investment Opportunities</span>
                <span class="feature-sub">Off-market deals, flips, and JV partnerships</span>
              </span>
            </a>

            <a class="feature" data-cats="agents" ${linkAttrs(URLS.contact)} data-link-id="hiring">
              <span class="feature-logo feature-logo-tkg">
                <img src="${import.meta.env.BASE_URL}media/k-navy.svg" alt="" width="1838" height="1168" />
              </span>
              <span class="feature-copy">
                <span class="kicker">We're hiring</span>
                <span class="feature-title">Join The Kincer Group</span>
                <span class="feature-sub">Maryland agents looking to join the team</span>
              </span>
            </a>

            <a class="feature" data-cats="agents" ${linkAttrs(URLS.consult)} data-link-id="coaching">
              <img class="feature-photo feature-photo-coaching" src="${import.meta.env.BASE_URL}media/coaching.jpg" alt="" width="800" height="1000" />
              <span class="feature-copy">
                <span class="kicker">Coaching</span>
                <span class="feature-title">1-on-1 Coaching</span>
                <span class="feature-sub">Real estate & AI coaching with Chase</span>
              </span>
            </a>

            <a class="feature feature-aires" data-cats="agents" ${linkAttrs(URLS.aires)} data-link-id="join-aires">
              <span class="aires-mark">${ICONS.aires}</span>
              <span class="feature-copy">
                <span class="kicker">For agents</span>
                <span class="feature-title">Join AIRES — AI for Real Estate Agents</span>
                <span class="feature-sub">Free Skool community · workflows, prompts & systems that actually close</span>
              </span>
              <span class="card-arrow">${ICONS.arrow}</span>
            </a>
          </section>

          <section class="stack perks" data-cats="perks" aria-labelledby="perks-heading">
            <p class="eyebrow" id="perks-heading">Perks & referrals</p>
            ${
              teslaLive
                ? `<a class="pill pill-secondary pill-perk" ${linkAttrs(teslaReferralUrl.trim())} data-link-id="tesla">
                    <span class="pill-icon">${ICONS.tesla}</span>
                    <span class="pill-copy">
                      <span class="pill-title">Tesla Referral</span>
                      <span class="pill-sub">Get a free month of Full Self-Driving (Supervised)</span>
                    </span>
                  </a>`
                : `<button class="pill pill-disabled pill-perk" type="button" disabled aria-disabled="true" data-link-id="tesla">
                    <span class="pill-icon">${ICONS.tesla}</span>
                    <span class="pill-copy">
                      <span class="pill-title">Tesla Referral</span>
                      <span class="pill-sub">Get a free month of Full Self-Driving (Supervised)</span>
                    </span>
                    <span class="badge">Coming soon</span>
                  </button>`
            }
            <a class="pill pill-secondary pill-perk" ${linkAttrs(URLS.superhuman)} data-link-id="superhuman">
              <span class="pill-icon pill-icon-superhuman">${ICONS.superhuman}</span>
              <span class="pill-copy">
                <span class="pill-title">Superhuman Mail</span>
              </span>
            </a>
            <a class="pill pill-secondary pill-perk" ${linkAttrs(URLS.wisprFlow)} data-link-id="wispr">
              <span class="pill-icon">${ICONS.wispr}</span>
              <span class="pill-copy">
                <span class="pill-title">Wispr Flow</span>
                <span class="pill-sub">Voice-to-text I use every day</span>
              </span>
            </a>
          </section>

          <footer class="footer">
            <p class="lockup">${escapeHtml(FOOTER_LOCKUP)}</p>
          </footer>
        </div>
      </main>
    </div>
  `;

  bindFilters(root);
}

function bindFilters(root: HTMLElement): void {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>(".filter")];
  const apply = (id: FilterId) => {
    for (const button of buttons) {
      const active = button.dataset.filter === id;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    }
    for (const node of root.querySelectorAll<HTMLElement>("[data-cats]")) {
      const cats = (node.dataset.cats ?? "").split(/\s+/);
      node.hidden = id !== "all" && !cats.includes(id);
    }
  };

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const id = button.dataset.filter as FilterId | undefined;
      if (id) apply(id);
    });
  }
}

loadAnalytics();
render();
