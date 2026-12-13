// @ts-nocheck -- a plain Node script, and the repo has no Node types (no new dependencies)
// Checks the built site as it is served: only what a visitor, a screen reader or a search engine gets.
// `npm test` builds first. Set BASE_URL to check a server that is already running instead.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';

const site = 'https://magnuslixenstrand.com';

// Every page in both languages: Swedish at the root paths, English under /en
const versions = [
	{ sv: '/', en: '/en' },
	{ sv: '/about', en: '/en/about' }
];
const pages = versions.flatMap((page) => ['sv', 'en'].map((lang) => ({ path: page[lang], lang, ...page })));
const homePages = pages.filter((page) => page.sv === '/');
const otherByLang = { sv: 'en', en: 'sv' };

const localeByLang = { sv: 'sv_SE', en: 'en_US' };

// On the public domain Cloudflare replaces mailto links until its script runs.
// The fragment holds the protected address, not a section ID on the website.
const cloudflareEmail = /^\/cdn-cgi\/l\/email-protection#(?:[a-f0-9]{2})+$/i;

// The Yrkestitel, the title Magnus is presented with everywhere (CONTEXT.md)
const jobTitleByLang = { sv: 'AI-utvecklare', en: 'AI Engineer' };
const jobSearch = /jag söker (?:roller|jobb|nya utmaningar)|I(?:[’']m| am) looking for [^.]*\b(?:roles|jobs|opportunities)\b/i;

// Majo is an app Magnus develops further, never one he built (CONTEXT.md)
const majoByLang = { sv: 'Jag vidareutvecklar Majo, en Android TV-app', en: 'I’m continuing to develop Majo, an Android TV app' };

const previewByLang = {
	sv: '/images/og-magnus-lixenstrand-sv.jpg?v=2',
	en: '/images/og-magnus-lixenstrand-en.jpg?v=2'
};

const cvByLang = {
	sv: '/cv/magnus_lixenstrand_cv_2026.pdf',
	en: '/cv/magnus_lixenstrand_cv_2026_en.pdf'
};

// Tailscale's address space: 100.64.0.0/10, fd7a:115c:a1e0::/48 and tailnet names under ts.net
const tailscale = /\b100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}\b|\bfd7a:115c:a1e0:|\.ts\.net\b/i;

// Internal names that must never reach the site: one per line, case-insensitive, kept out of Git
const blocklistFile = new URL('../../.private/spärrord.txt', import.meta.url);
const blocklist = existsSync(blocklistFile)
	? readFileSync(blocklistFile, 'utf8').split('\n').map((line) => line.trim().toLowerCase()).filter(Boolean)
	: null;

let base = process.env.BASE_URL;
let server;

before(async () => {
	if (base) return;
	const port = await freePort();
	server = spawn(process.execPath, ['build'], {
		cwd: new URL('..', import.meta.url),
		env: { ...process.env, PORT: String(port), HOST: '127.0.0.1' },
		stdio: 'inherit'
	});
	base = `http://127.0.0.1:${port}`;
	await waitForServer(base);
});

after(() => server?.kill());

for (const { path, lang, sv, en } of pages) {
	test(`${path} is served in ${lang}`, async () => {
		const html = await get(path);
		assert.equal(html.match(/<html\b[^>]*\blang="([^"]*)"/)?.[1], lang);
	});

	// Search engines show the version in the searcher's language; Swedish is the default
	test(`${path} names its own URL and the page in each language`, async () => {
		const head = tags(await get(path), 'link');
		const alternates = Object.fromEntries(head.filter((l) => l.rel === 'alternate').map((l) => [l.hreflang, l.href]));
		assert.deepEqual(alternates, { sv: site + sv, en: site + en, 'x-default': site + sv });
		assert.equal(head.find((l) => l.rel === 'canonical')?.href, site + path);
	});

	test(`${path} is shared as ${localeByLang[lang]}`, async () => {
		const meta = tags(await get(path), 'meta');
		assert.equal(meta.find((m) => m.property === 'og:locale')?.content, localeByLang[lang]);
		assert.equal(meta.find((m) => m.property === 'og:url')?.content, site + path);
	});

	test(`${path} is shared with the preview image in ${lang}`, async () => {
		const meta = tags(await get(path), 'meta');
		for (const key of ['og:image', 'twitter:image']) {
			assert.equal(meta.find((m) => m.property === key || m.name === key)?.content, site + previewByLang[lang], key);
		}
		const res = await fetch(base + previewByLang[lang]);
		assert.equal(res.status, 200, `${previewByLang[lang]} answers ${res.status}`);
		assert.equal(res.headers.get('content-type'), 'image/jpeg');
	});

	test(`${path} switches to the same page in ${otherByLang[lang]}`, async () => {
		const switches = links(await get(path)).filter((a) => a.hreflang);
		const to = otherByLang[lang];
		assert.deepEqual(switches.map((a) => ({ href: a.href, hreflang: a.hreflang, lang: a.lang })), [{ href: { sv, en }[to], hreflang: to, lang: to }]);
	});

	// Only the language switcher leaves the page's language
	test(`${path} links to the site's pages in ${lang}`, async () => {
		const sitePages = versions.flatMap((page) => [page.sv, page.en]);
		const pageLinks = links(await get(path)).filter((a) => !a.hreflang && sitePages.includes(a.href?.split('#')[0]));
		assert.ok(pageLinks.length, 'no links to the site\'s pages');
		for (const a of pageLinks) assert.ok(versions.some((page) => page[lang] === a.href.split('#')[0]), `"${a.href}" is not in ${lang}`);
	});

	// A CV link opens the CV in the language the link is written in: the page's, unless the link says otherwise
	test(`${path} links to the CV in each link's language`, async () => {
		const cvLinks = links(await get(path)).filter((a) => a.href?.startsWith('/cv/'));
		assert.ok(cvLinks.some((a) => !a.lang), `no CV link in ${lang}`);
		for (const a of cvLinks) {
			const linkLang = a.lang ?? lang;
			assert.equal(new URL(a.href, base).pathname, cvByLang[linkLang], `CV link "${a.href}" (${linkLang})`);
			const res = await fetch(base + a.href);
			assert.equal(res.status, 200, `${a.href} answers ${res.status}`);
			assert.equal(res.headers.get('content-type'), 'application/pdf');
		}
	});

	test(`${path} has one contact area with both CVs, email and LinkedIn`, async () => {
		const html = await get(path);
		const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
		assert.ok(footer?.includes('id="kontakt"'));
		assert.equal((html.match(/ id="kontakt"/g) ?? []).length, 1);
		const email = links(html).filter((a) => a.href?.startsWith('mailto:') || cloudflareEmail.test(a.href));
		const linkedIn = links(html).filter((a) => a.href?.startsWith('https://www.linkedin.com/'));
		assert.equal(email.length, 1);
		assert.equal(linkedIn.length, 1);
		assert.ok(footer.includes(email[0].href) && footer.includes(linkedIn[0].href));
		if (cloudflareEmail.test(email[0].href)) {
			assert.match(footer, /data-cfemail="[a-f0-9]+"/i);
			assert.match(html, /<script\b[^>]*src="\/cdn-cgi\/scripts\/[^"]*\/email-decode\.min\.js"/);
		} else {
			assert.equal(email[0].href, 'mailto:mlixenstrand@gmail.com');
		}
		const cvPaths = links(footer).filter((a) => a.href?.startsWith('/cv/')).map((a) => new URL(a.href, base).pathname);
		assert.deepEqual(cvPaths, [cvByLang[lang], cvByLang[otherByLang[lang]]]);
	});

	test(`${path} has a target for every section link`, async () => {
		const html = await get(path);
		const destinations = new Map([[path, html]]);
		for (const { href } of links(html)) {
			if (!href?.includes('#') || cloudflareEmail.test(href)) continue;
			const url = new URL(href, base + path);
			if (url.origin !== new URL(base).origin || !url.hash) continue;
			if (!destinations.has(url.pathname)) destinations.set(url.pathname, await get(url.pathname));
			assert.ok(destinations.get(url.pathname).includes(` id="${url.hash.slice(1)}"`), href);
		}
	});

	// What a search hit or a shared link shows
	test(`${path} is titled with the name and the Yrkestitel in ${lang}`, async () => {
		const html = await get(path);
		const meta = tags(html, 'meta');
		const content = (key) => meta.find((m) => m.name === key || m.property === key)?.content;
		const snippets = {
			title: text(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
			...Object.fromEntries(['description', 'og:title', 'og:description', 'twitter:title', 'twitter:description'].map((key) => [key, content(key)]))
		};
		for (const [key, value] of Object.entries(snippets)) {
			assert.ok(value?.includes('Magnus Lixenstrand'), `${key} "${value}" lacks the name`);
			assert.ok(value.includes(jobTitleByLang[lang]), `${key} "${value}" lacks "${jobTitleByLang[lang]}"`);
		}
	});

	test(`${path} does not advertise a job search`, async () => {
		assert.doesNotMatch(text(await get(path)), jobSearch);
	});

	test(`${path} shows no Tailscale address`, async () => {
		assert.equal((await served(path)).match(tailscale)?.[0], undefined);
	});

	test(`${path} contains no word from the local blocklist`, { skip: !blocklist && 'no .private/spärrord.txt' }, async () => {
		const text = (await served(path)).toLowerCase();
		assert.deepEqual(blocklist.filter((word) => text.includes(word)), []);
	});
}

for (const { path, lang } of homePages) {
	test(`${path} is headed by Magnus' name`, async () => {
		const headings = [...(await get(path)).matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map(([, inner]) => text(inner));
		assert.deepEqual(headings, ['Magnus Lixenstrand']);
	});

	test(`${path} links the featured quote to the full ERP workflow`, async () => {
		const html = await get(path);
		const quote = html.match(/<article id="offert"[^>]*>([\s\S]*?)<\/article>/)?.[1];
		assert.ok(quote);
		assert.ok(links(html).some((a) => a.href === '#offert'));
		assert.ok(links(quote).some((a) => a.href === '#affarssystemet'));
		assert.match(html, /id="affarssystemet"/);
		const shot = links(quote).find((a) => a.href?.startsWith('/images/erp-offert.'));
		assert.ok(shot);
		assert.equal((await fetch(base + shot.href)).status, 200);
	});

	test(`${path} gives search engines the Yrkestitel in ${lang}`, async () => {
		const data = [...(await get(path)).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
		const person = data.find((item) => item['@type'] === 'Person');
		assert.equal(person?.name, 'Magnus Lixenstrand');
		assert.equal(person.jobTitle, jobTitleByLang[lang]);
		const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Stockholm' });
		assert.equal(person.worksFor.name, today < '2027-03-01' ? 'Nordic Metal Trade AB' : 'JSC IT Partners');
	});

	// The order the spec gives: Affärssystemet, Agentflödet, then the personal projects
	test(`${path} shows Agentflödet between Affärssystemet and the personal projects`, async () => {
		const html = await get(path);
		const positions = ['erp-rubrik', 'agent-rubrik', 'egna-rubrik'].map((id) => html.indexOf(`id="${id}"`));
		assert.ok(positions.every((i) => i >= 0), `missing a heading: ${positions}`);
		assert.deepEqual([...positions].sort((a, b) => a - b), positions);
	});

	test(`${path} presents Majo as an app Magnus develops further, in ${lang}`, async () => {
		assert.ok(text(await get(path)).includes(majoByLang[lang]), `no "${majoByLang[lang]}"`);
	});
}

test('the sitemap lists every page with its version in each language', async () => {
	const urls = [...(await get('/sitemap.xml')).matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, url]) => ({
		loc: url.match(/<loc>([^<]*)<\/loc>/)?.[1],
		alternates: Object.fromEntries(tags(url, 'xhtml:link').map((l) => [l.hreflang, l.href]))
	}));
	assert.deepEqual(urls.map((url) => url.loc).sort(), pages.map((page) => site + page.path).sort());
	for (const { path, sv, en } of pages) {
		const url = urls.find((url) => url.loc === site + path);
		assert.deepEqual(url.alternates, { sv: site + sv, en: site + en, 'x-default': site + sv }, path);
	}
});

// The truck's frames, the road and the fonts are only named in the stylesheets
test('every file the stylesheets use is served', async () => {
	const sheets = tags(await get('/'), 'link').filter((l) => l.rel === 'stylesheet').map((l) => l.href);
	const files = new Set();
	for (const sheet of sheets) {
		for (const [, url] of (await get(sheet)).matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
			const file = new URL(url, base + sheet);
			if (file.protocol !== 'data:') files.add(file.pathname + file.search);
		}
	}
	assert.ok(files.size, 'no files in the stylesheets');
	for (const file of files) {
		const res = await fetch(base + file);
		assert.equal(res.status, 200, `${file} answers ${res.status}`);
	}
});

for (const { path, lang } of pages.filter((page) => page.sv === '/about')) {
	test(`${path} and its CV agree on the move to JSC IT Partners`, async () => {
		const html = await get(path);
		const cv = links(html).find((link) => !link.lang && link.href?.startsWith('/cv/'));
		const res = await fetch(base + cv.href);
		assert.equal(res.status, 200);
		const pdf = execFileSync('pdftotext', ['-layout', '-', '-'], {
			input: Buffer.from(await res.arrayBuffer()), encoding: 'utf8'
		});
		assert.ok(pdf.includes(jobTitleByLang[lang]));
		assert.doesNotMatch(pdf.replace(/\s+/g, ' '), jobSearch);
		assert.doesNotMatch(pdf, tailscale);
		if (blocklist) assert.deepEqual(blocklist.filter((word) => pdf.toLowerCase().includes(word)), []);

		const career = html.match(/<ol class="career">([\s\S]*?)<\/ol>/)?.[1];
		assert.ok(career);
		const entries = lang === 'sv'
			? ['Från mars 2027', 'JSC IT Partners', 'Verksamhetsutvecklare', 'jul 2019–feb 2027', 'Nordic Metal Trade AB', 'aug 2025–feb 2027']
			: ['From March 2027', 'JSC IT Partners', 'Business Process Developer', 'Jul 2019–Feb 2027', 'Nordic Metal Trade AB', 'Aug 2025–Feb 2027'];
		for (const content of [career.replace(/<[^>]*>/g, ' '), pdf].map((s) => s.replace(/\s+/g, ' '))) {
			let offset = 0;
			for (const entry of entries) {
				const found = content.indexOf(entry, offset);
				assert.ok(found >= 0, `missing or out of order: ${entry}`);
				offset = found + entry.length;
			}
		}
	});
}

test('the old CV address leads to the Swedish CV', async () => {
	const res = await fetch(base + '/cv/magnus_lixenstrand_cv.pdf', { redirect: 'manual' });
	assert.equal(res.status, 301);
	assert.equal(new URL(res.headers.get('location'), base).pathname, cvByLang.sv);
});

// The attributes of every link on the page
function links(html) {
	return tags(html, 'a');
}

// The attributes of every tag with this name
function tags(html, name) {
	return [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, 'g'))].map(([, attrs]) =>
		Object.fromEntries([...attrs.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]))
	);
}

// The text in a piece of HTML, as a reader gets it
function text(html) {
	return html.replace(/<!--[\s\S]*?-->|<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

// What a visitor downloads for the page: the HTML and the scripts it loads, where the texts not yet shown live
async function served(path) {
	const html = await get(path);
	const scripts = [...new Set(html.match(/\/_app\/immutable\/[\w./-]+\.js/g))];
	return [html, ...(await Promise.all(scripts.map(get)))].join('\n');
}

async function get(path) {
	const res = await fetch(base + path);
	assert.equal(res.status, 200, `${path} answers ${res.status}`);
	return res.text();
}

function freePort() {
	return new Promise((resolve, reject) => {
		const probe = createServer().listen(0, '127.0.0.1', () => {
			const { port } = probe.address();
			probe.close(() => resolve(port));
		});
		probe.on('error', reject);
	});
}

async function waitForServer(url) {
	for (let tries = 0; tries < 100; tries++) {
		if (server.exitCode !== null) throw new Error(`the server exited with ${server.exitCode}`);
		try {
			await fetch(url);
			return;
		} catch {
			await new Promise((resolve) => setTimeout(resolve, 100));
		}
	}
	throw new Error(`no answer from ${url} after 10 s`);
}
