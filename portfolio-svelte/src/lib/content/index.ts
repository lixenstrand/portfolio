import { page } from '$app/state';
import { en } from './en';
import { sv } from './sv';

// Swedish is served at the root paths; another language gets its own prefix, like /en
const languages = { sv, en };
type Lang = keyof typeof languages;

const site = 'https://magnuslixenstrand.com';

// Every page, at its path in each language
const pages = {
	home: { sv: '/', en: '/en' },
	about: { sv: '/about', en: '/en/about' }
};
type Page = keyof typeof pages;

// The language a page is served in, read from its path
export function langOf(pathname: string): Lang {
	const prefix = pathname.split('/')[1];
	return Object.hasOwn(languages, prefix) ? (prefix as Lang) : 'sv';
}

// Every text on the site, in the language of the page being shown; read it in $derived to follow navigation
export function texts() {
	return languages[shownLang()];
}

// A page's path in the language being shown
export function pathTo(name: Page) {
	return pages[name][shownLang()];
}

// The page being shown at its full address, its own and in each language
export function versions() {
	const paths = pages[shownPage()];
	return { own: site + paths[shownLang()], sv: site + paths.sv, en: site + paths.en };
}

// The page being shown in the other language
export function switcher() {
	const lang: Lang = shownLang() === 'sv' ? 'en' : 'sv';
	// The translated page has the same section IDs. Keep the reader at the same section.
	const hash = page.error ? '' : page.url.hash;
	return { lang, name: languages[lang].language, href: pages[shownPage()][lang] + hash };
}

// The language of the page being shown
function shownLang() {
	return langOf(page.url.pathname);
}

// The page being shown; an error page counts as the home page
function shownPage(): Page {
	const lang = shownLang();
	return (Object.keys(pages) as Page[]).find((name) => pages[name][lang] === page.url.pathname) ?? 'home';
}
