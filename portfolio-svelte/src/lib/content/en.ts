import { cvFiles } from './cv';
import type { sv } from './sv';

const jobTitle = 'AI Engineer';

// Every text on the site in English, the same keys as the Swedish module.
export const en: typeof sv = {
	locale: 'en_US',
	language: 'English',
	jobTitle,
	skipLink: 'Skip to main content',
	portraitAlt: 'Magnus Lixenstrand',
	seeErp: 'See the ERP system',
	preview: {
		image: 'https://magnuslixenstrand.com/images/og-magnus-lixenstrand-en.jpg?v=2',
		alt: `Magnus Lixenstrand, ${jobTitle} in Jönköping`
	},
	cv: {
		href: cvFiles.en,
		nav: 'CV (PDF)',
		navLabel: 'CV (PDF), opens in a new tab',
		link: 'CV (PDF)',
		linkLabel: 'CV (PDF), opens in a new tab',
		open: 'Open CV (PDF)',
		openLabel: 'Open CV (PDF) in a new tab'
	},
	cvOther: {
		href: cvFiles.sv,
		lang: 'sv',
		link: 'Svenskt CV (PDF)',
		label: 'Svenskt CV (PDF), öppnas i ny flik'
	},

	nav: {
		label: 'Main navigation',
		location: 'Jönköping, Sweden',
		projects: 'Projects',
		about: 'About',
		contact: 'Contact',
		open: 'Open menu',
		close: 'Close menu'
	},

	contact: {
		title: 'Contact',
		linkedinLabel: 'LinkedIn, opens in a new tab'
	},

	footer: {
		truck: '3D truck by',
		edited: 'adapted'
	},

	error: {
		notFound: { title: 'Page not found', text: 'The link may be old or misspelled.' },
		failed: { title: 'Something went wrong', text: 'Please try again in a moment.' },
		home: 'Go to the home page'
	},

	home: {
		title: `Magnus Lixenstrand, ${jobTitle} in Jönköping`,
		description: `Magnus Lixenstrand is an ${jobTitle} in Jönköping, Sweden. He built Nordic Metal Trade’s ERP system and cut the time to prepare a quote from 30 minutes to 5.`,
		knowsAbout: ['LLM applications', 'AI agents', 'Model Context Protocol (MCP)', 'Retrieval-augmented generation (RAG)', 'LLM evals'],
		hero: {
			lede: 'When I sold steel at Nordic Metal Trade, I kept typing the same details into different systems. I built the company’s ERP system so we’d only have to enter them once.',
			to: 'to',
			quote: 'per quote',
			time: 'Over 20 hours',
			saved: 'saved by the team each week',
			seeQuote: 'See a quote'
		},
		quote: {
			title: 'A quote in five minutes',
			intro: 'Our sales team prepares 20–30 quotes a week. I built Jarvis, the AI assistant in the ERP system, to turn a customer’s enquiry into a draft for the sales rep to review and approve.',
			detail: 'Each line shows the cost, selling price and margin as a percentage.',
			alt: 'Two line items showing cost, selling price and margin as a percentage',
			caption: 'Example with fictional data',
			full: 'View full quote',
			open: 'View the full quote in a new tab'
		},
		erp: {
			title: 'Nordic Metal Trade’s ERP system',
			intro: 'About ten people use the system every day. When a customer calls, the sales rep can check the price they quoted, whether the material is on order and when it’s due.',
			showLabel: 'ERP screenshots',
			flowLabel: 'Choose a step to see how it works',
			flow: [
				{ step: 'Customers', shot: 'erp-kunder', alt: 'Customers listed with their sales rep, most recent contact and open quotes', caption: 'I can see the quotes we’ve sent a customer and when we last spoke.' },
				{ step: 'Materials', shot: 'erp-materialforfragan', alt: 'Three line items showing dimensions, steel grade and weight beside a list of suppliers', caption: 'I search past orders and quotes to find suppliers we’ve bought the same material from. Then I can ask them for a price.' },
				{ step: 'Quote', shot: 'erp-offert', alt: 'Two line items and a freight rate from Unifaun', caption: 'The system gets a rate from the carrier and adds freight to the quote.' },
				{ step: 'Orders and purchasing', shot: 'erp-order', alt: 'Orders grouped by purchasing and production stage', caption: 'The board flags orders that might miss their delivery date.' },
				{ step: 'Stock and certificates', shot: 'erp-lager', alt: 'One heat number linked to an incoming shipment and five customer orders', caption: 'The heat number identifies a batch of steel. It tells us which customers received steel from the same batch and which certificate to send.' },
				{ step: 'Transport', shot: 'erp-transport', alt: 'A freight booking showing date, weight, carrier and cost', caption: 'For each leg of the journey, we can see the carrier, pickup point and cost.' },
				{ step: 'Accounting', row: 'integrationer' }
			],
			shotLink: (step: string) => `${step} screenshot, opens full size in a new tab`,
			dot: (n: number, total: number, step: string) => `Image ${n} of ${total}: ${step}`,
			play: 'Start the slideshow',
			pause: 'Pause the slideshow',
			note: 'The screenshots use test data. Open any image for a closer look.',
			story: [
				{ label: 'My role', text: 'As the product owner and sole developer, I gathered requirements, led the switch and taught my colleagues how to use the new system.' },
				{ label: 'Accounting', id: 'integrationer', text: 'I connected the system to Fortnox so we only have to record orders, purchases and stock changes once.' },
				{ label: 'Freight', text: 'I integrated Shiplink and Unifaun (nShift) so we can book freight directly from an order.' },
				{ label: 'Technology', text: 'I built the interface in SvelteKit and TypeScript and wrote the API in Python with FastAPI. We use MySQL and Docker.' }
			]
		},
		agents: {
			title: 'How I work with coding agents',
			text: [
				'I describe a change in a GitHub issue. One AI agent plans the work, writes the code and runs the tests. A second agent reviews the plan and the code.',
				'If the same test still fails after three attempts, I take over. I decide which changes go into the next release.'
			],
			count: 'Over 3,200',
			context: 'of the 10,000-plus commits in the ERP system involved coding agents.'
		},
		side: {
			title: 'Personal projects',
			projects: [
				{ name: 'Household finances', text: 'My app imports transactions from Toshl and reconciles them every night. I built an MCP server so I can ask an AI assistant whether a purchase fits our monthly budget or have it move an expense to the right category.' },
				{ name: 'Majo', text: 'I’m continuing to develop Majo, an Android TV app for streaming films and shows from Plex, Jellyfin and Emby. I redesigned the TV interface. A language model translates the subtitles as the film plays.' }
			],
			hemma: {
				title: 'Hemma',
				text: [
					'I built a phone and tablet app that my family uses to check whether the dishwasher has finished, dim the living room lights and see how warm the house is.',
					'If we ask the AI assistant to turn off a light, the app checks that the light exists in Home Assistant. It then shows a button. The light stays on until we tap it.'
				],
				pause: 'Pause video',
				play: 'Play video',
				views: [
					{ name: 'Home', shot: 'hemma-hem', alt: 'The Hemma home screen on a tablet: the dryer and the dishwasher are done, indoor and outdoor temperature, and scenes such as Morning, Movie and Good night' },
					{ name: 'Rooms', shot: 'hemma-rum', alt: 'Rooms in Hemma: the living room opens, one lamp is switched off and another is dimmed from 36 to 10 percent' },
					{ name: 'Climate', shot: 'hemma-klimat', alt: 'Climate in Hemma: indoor and outdoor temperature, humidity, the heat pump and hot water, with graphs' }
				],
				link: (view: string) => `Hemma screenshot, ${view.toLowerCase()}, opens full size in a new tab`,
				caption: 'Hemma runs locally. We have 232 devices and 161 automations in Home Assistant.'
			}
		}
	},

	about: {
		title: `About Magnus Lixenstrand, ${jobTitle}`,
		description: `Magnus Lixenstrand is an ${jobTitle} in Jönköping, Sweden. He spent twelve years in sales before moving into software development. He joins JSC IT Partners in March 2027.`,
		hero: {
			title: 'I started out in sales',
			lede: 'I’m Magnus Lixenstrand, an AI engineer based in Jönköping, Sweden. I spent twelve years in sales before I started writing software full time.',
			role: 'In March 2027 I join JSC IT Partners as a Business Process Developer.',
			experience: 'Experience'
		},
		why: {
			title: 'Selling steel',
			text: [
				'At Nordic Metal Trade, I spent about a fifth of my time writing software. The rest of the time I sold steel using the tools I’d built.',
				'I started by automating quotes in Excel with VBA. Later I wrote a web app that connected to Fortnox. In August 2025 I switched to building and running the company’s ERP system full time.'
			]
		},
		path: {
			title: 'Experience',
			dev: 'Development',
			sales: 'Sales',
			career: [
				{
					period: 'From March 2027',
					org: 'JSC IT Partners',
					track: 'dev',
					titles: ['Business Process Developer']
				},
				{
					period: 'Jul 2019–Feb 2027',
					org: 'Nordic Metal Trade AB',
					track: 'both',
					titles: ['Systems Developer and System Owner, Aug 2025–Feb 2027', 'B2B Sales Representative, also responsible for development, Jul 2019–Jul 2025 (80% sales, 20% development)'],
					text: 'I sold steel and other metals to industrial customers across Europe. In 2021 I accounted for about half of the company’s sales. I later led the switch to the ERP system I’d built.'
				},
				{
					period: 'Oct 2017–Aug 2019',
					org: 'AD infinitum recycling',
					track: 'sales',
					titles: ['Business Developer, waste management'],
					text: 'I reviewed how businesses handled their waste and helped them cut disposal costs.'
				},
				{ period: 'Jan–Sep 2017', org: '3 Sverige', track: 'sales', titles: ['B2B Sales Specialist, based in Cyprus'] },
				{ period: 'Oct 2015–Dec 2016', org: 'Travel in Asia and Australia', track: 'pause', titles: ['Temporary work in hospitality'] },
				{
					period: 'Jan 2013–Oct 2015',
					org: 'Eniro',
					track: 'both',
					titles: ['Senior Sales Lead and System Ambassador'],
					text: 'I was promoted three times in just under three years and stood in for the team manager. I trained colleagues in our office when we switched to a new business system.'
				},
				{ period: 'Feb 2009–Jun 2011', org: 'Sveacom AB', track: 'sales', titles: ['Telesales Representative'] }
			]
		},
		skills: {
			title: 'Skills',
			items: [
				{ area: 'Development', items: 'Python, FastAPI, Flask, SvelteKit, TypeScript, MySQL, REST APIs, VBA' },
				{ area: 'Operations and integration', items: 'Docker, Linux, Google Cloud, GitHub Actions, Fortnox, Microsoft 365, n8n' },
				{ area: 'AI', items: 'Language models, coding agents, MCP, RAG, model evaluation, Claude Code, Codex' },
				{ area: 'Business processes', items: 'Requirements analysis, process mapping, project management, system rollout, user support' },
				{ area: 'Sales', items: 'B2B sales, negotiation, procurement, budgeting' },
				{ area: 'Languages', items: 'Swedish (native), English (fluent)' }
			]
		},
		spare: {
			title: 'Outside work',
			text: 'I run to clear my head and like travelling with my partner.'
		}
	}
};
