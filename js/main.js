/**
 * Main JavaScript for Tomohito N. Yamazaki's website
 *
 * Renders the header navigation, hero, and every page section from
 * `siteContent` (js/content.js). All content is shown inline on one page,
 * so there are no modal dialogs and no click handlers on content blocks.
 */

document.addEventListener('DOMContentLoaded', () => {
    const site = new SiteApp();
    site.init();
});

// Must match the breakpoint where `.nav-toggle` disappears in css/main.css
const DESKTOP_NAV_QUERY = '(min-width: 1280px)';

class SiteApp {
    constructor() {
        this.lang = document.documentElement.lang === 'en' ? 'en' : 'ja';
        this.content = siteContent[this.lang];
        this.header = document.querySelector('.site-header');
        this.menuToggle = document.querySelector('.nav-toggle');
    }

    init() {
        document.body.classList.add(this.lang);
        this.updateMeta();
        this.renderLanguageSwitcher();
        this.renderNav();
        this.renderHero();
        this.renderSections();
        this.renderFooter();
        this.openExternalLinksInNewTab();
        this.initMenu();
    }

    updateMeta() {
        document.title = this.content.meta.title;
        const description = document.querySelector('meta[name="description"]');
        if (description) {
            description.setAttribute('content', this.content.meta.description);
        }
    }

    renderLanguageSwitcher() {
        const container = document.querySelector('.language-switcher');
        if (!container) return;

        const labels = this.content.languageSwitcher;
        const links = [
            { key: 'ja', href: 'index.html', lang: 'ja' },
            { key: 'en', href: 'index.en.html', lang: 'en' },
            { key: 'ai', href: 'index.ai.html', lang: 'ja' }
        ];

        container.innerHTML = links.map(({ key, href, lang }) => {
            const current = key === this.lang ? ' aria-current="page"' : '';
            return `<a href="${href}" lang="${lang}" hreflang="${lang}"${current}>${labels[key]}</a>`;
        }).join('');
    }

    renderNav() {
        const list = document.querySelector('.site-nav__list');
        if (!list) return;

        list.innerHTML = this.content.sections
            .map((section) => `<li><a href="#${section.id}">${section.nav}</a></li>`)
            .join('');
    }

    renderHero() {
        const { profile } = this.content;
        this.setText('.site-title', profile.name);
        this.setText('.hero__name', profile.name);
        this.setText('.hero__reading', profile.reading);

        this.renderList('.hero__affiliations', profile.affiliations);
        this.renderList('.hero__sub-affiliations', profile.subAffiliations);
    }

    /**
     * @param {string} selector - The <ul> to fill
     * @param {string[]} items - HTML strings, one per <li>
     */
    renderList(selector, items) {
        const list = document.querySelector(selector);
        if (list && items) {
            list.innerHTML = items.map((item) => `<li>${item}</li>`).join('');
        }
    }

    renderSections() {
        const container = document.getElementById('sections');
        if (!container) return;

        container.innerHTML = this.content.sections
            .map((section) => this.sectionTemplate(section))
            .join('');
    }

    /**
     * @param {Object} section - One entry of siteContent[lang].sections
     * @returns {string} HTML for the section
     */
    sectionTemplate(section) {
        const subtitle = section.subtitle
            ? `<p class="section__subtitle" lang="en">${section.subtitle}</p>`
            : '';
        const lead = section.lead ? `<p class="section__lead">${section.lead}</p>` : '';
        const body = section.id === 'contact' ? this.contactTemplate(section) : section.content;

        return `
            <section class="section section--${section.id}" id="${section.id}" aria-labelledby="${section.id}-title">
                <header class="section__header">
                    <div class="section__inner">
                        <h2 class="section__title" id="${section.id}-title">${section.title}</h2>
                        ${subtitle}
                    </div>
                </header>
                <div class="section__body">
                    <div class="section__inner">
                        ${lead}
                        ${body}
                    </div>
                </div>
            </section>
        `;
    }

    /**
     * Contact rows are plain links: nothing around them listens for clicks,
     * so following a link never opens anything else.
     * @param {Object} section - The contact section ({ email })
     * @returns {string} HTML for the contact list
     */
    contactTemplate(section) {
        const rows = [
            { label: 'Email', icon: 'fas fa-envelope', href: `mailto:${section.email}`, text: section.email },
            ...siteContent.social
        ];

        const items = rows.map((row) => `
            <li>
                <span class="kv-list__key"><i class="${row.icon}" aria-hidden="true"></i>${row.label}</span>
                <span class="kv-list__value"><a href="${row.href}">${row.text}</a></span>
            </li>
        `).join('');

        return `<ul class="kv-list contact-list">${items}</ul>`;
    }

    renderFooter() {
        this.setText('.site-footer', this.content.footer.copyright);
    }

    /**
     * Every link to another site opens in a new tab, safely.
     * Applied centrally so content.js entries only need a plain href.
     */
    openExternalLinksInNewTab() {
        document.querySelectorAll('a[href^="http"]').forEach((link) => {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        });
    }

    initMenu() {
        if (!this.header || !this.menuToggle) return;

        this.menuToggle.addEventListener('click', () => {
            this.setMenuOpen(!this.isMenuOpen());
        });

        // Close after choosing a destination in the menu
        this.header.querySelector('.site-menu').addEventListener('click', (event) => {
            if (event.target.closest('a')) {
                this.setMenuOpen(false);
            }
        });

        document.addEventListener('click', (event) => {
            if (this.isMenuOpen() && !this.header.contains(event.target)) {
                this.setMenuOpen(false);
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && this.isMenuOpen()) {
                this.setMenuOpen(false);
                this.menuToggle.focus();
            }
        });

        // Reset the mobile menu state when the viewport grows to desktop width
        window.matchMedia(DESKTOP_NAV_QUERY).addEventListener('change', (event) => {
            if (event.matches) {
                this.setMenuOpen(false);
            }
        });

        this.setMenuOpen(false);
    }

    isMenuOpen() {
        return this.header.classList.contains('is-open');
    }

    setMenuOpen(open) {
        this.header.classList.toggle('is-open', open);
        this.menuToggle.setAttribute('aria-expanded', String(open));

        const label = this.menuToggle.querySelector('.nav-toggle__label');
        if (label) {
            label.textContent = open ? this.content.ui.menuClose : this.content.ui.menuOpen;
        }
        const icon = this.menuToggle.querySelector('i');
        if (icon) {
            icon.className = open ? 'fas fa-xmark' : 'fas fa-bars';
        }
    }

    setText(selector, text) {
        const element = document.querySelector(selector);
        if (element && text) {
            element.textContent = text;
        }
    }
}
