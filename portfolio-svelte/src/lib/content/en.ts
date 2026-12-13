import { cvFiles } from './cv';
import type { sv } from './sv';

const jobTitle = 'AI Engineer';
const subtitle = 'LLMs in real business workflows';

// Every text on the site in English, the same keys as the Swedish module.
export const en: typeof sv = {
	locale: 'en_US',
	language: 'English',
	jobTitle,
	subtitle,
	skipLink: 'Skip to main content',
	portraitAlt: 'Magnus Lixenstrand',
	seeErp: 'See the ERP system',
	preview: {
		image: 'https://magnuslixenstrand.com/images/og-magnus-lixenstrand-en.jpg',
		alt: `Magnus Lixenstrand, ${jobTitle} – ${subtitle}`
	},
	cv: {
		href: cvFiles.en,
		nav: 'CV (PDF)',
		navLabel: 'CV, PDF in a new tab',
		link: 'CV (PDF)',
		linkLabel: 'CV (PDF), opens in a new tab',
		open: 'Open CV (PDF)',
		openLabel: 'Open CV (PDF) in a new tab'
	},
	cvOther: {
		href: cvFiles.sv,
		lang: 'sv',
		link: 'CV på svenska (PDF)',
		short: 'CV på svenska',
		label: 'CV på svenska (PDF), öppnas i ny flik'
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
		text: 'I’m happy to answer questions about my projects.',
		linkedinLabel: 'LinkedIn, opens in a new tab'
	},

	footer: {
		role: `${jobTitle} – ${subtitle}`,
		linksLabel: 'Contact and profiles',
		truck: '3D truck',
		edited: 'modified'
	},

	error: {
		notFound: { title: 'Page not found', text: 'The link may be old or misspelled.' },
		failed: { title: 'Something went wrong', text: 'Please try again in a moment.' },
		home: 'Go to the home page'
	},

	home: {
		title: `Magnus Lixenstrand, ${jobTitle} – ${subtitle}`,
		description: `Magnus Lixenstrand is an ${jobTitle} in Jönköping, Sweden, building LLMs into real business workflows. He planned and built Nordic Metal Trade’s ERP system, which saves the team more than 20 hours a week.`,
		knowsAbout: ['LLM applications', 'AI agents', 'Model Context Protocol (MCP)', 'Retrieval-augmented generation (RAG)', 'LLM evals'],
		hero: {
			lede: 'When I sold steel, I often had to enter the same information several times. I built Nordic Metal Trade’s ERP system to cut out that duplicate work.',
			to: 'to',
			quote: 'per quote',
			time: 'Over 20 hours',
			saved: 'saved by the team each week',
			seeQuote: 'See the quote flow'
		},
		quote: {
			title: 'From enquiry to finished quote',
			intro: 'Jarvis, the AI assistant in the ERP system, can turn an enquiry into a quote. The salesperson approves the suggestion first.',
			detail: 'The salesperson sees the contribution margin for each line. The system retrieves the freight rate from the carrier and adds it to the same view.',
			alt: 'Quote showing cost, selling price and contribution margin per line',
			caption: 'A sample quote with fictional data from the test environment.',
			open: 'Open the full quote in a new tab'
		},
		erp: {
			title: 'An in-house ERP system for the whole workflow',
			intro: 'Nordic Metal Trade sells steel and metals to industrial customers in Europe. About ten people use the system every day, from first contact with a customer through to accounting.',
			showLabel: 'The workflow in screenshots',
			flowLabel: 'The workflow in the ERP system',
			flow: [
				{ step: 'Customer and CRM', shot: 'erp-kunder', alt: 'The customer register in the ERP system: customers with country, sales rep, latest activity, revenue, contribution margin and active quotes', caption: 'The customer register shows revenue, contribution margin and active quotes for each customer.' },
				{ step: 'Material enquiry', shot: 'erp-materialforfragan', alt: 'A material enquiry: search hits among suppliers and past orders on the left, three material lines with dimensions, steel grade and weight in the middle, and the chosen supplier on the right', caption: 'One search goes through suppliers, past orders, quotes and products at the same time. The enquiry to the chosen suppliers is created in the same view.' },
				{ step: 'Quote', shot: 'erp-offert', alt: 'A quote with cost price, sales price and contribution margin on each line, and a freight shipment priced by Unifaun', caption: 'The quote calculates the contribution margin for each line and adds freight as a separate shipment at the carrier’s price.' },
				{ step: 'Orders and purchasing', shot: 'erp-order', alt: 'The order overview as a board with columns from purchasing to production, where each order shows its purchasing status, freight and comments', caption: 'The order overview follows every order from purchasing to delivery and flags anything that is about to run late.' },
				{ step: 'Stock and certificates', shot: 'erp-lager', alt: 'Traceability for one heat number: received from the supplier and picked for five orders', caption: 'Traceability follows a heat number from goods receipt to every order the material was picked for. That decides which certificate the customer gets.' },
				{ step: 'Transport', shot: 'erp-transport', alt: 'A booked transport in freight planning: delivery date, weight and order value at the top, customer, supplier and freight legs with carrier, pickup, unloading and cost, plus goods receipts, items and comments', caption: 'A booked transport keeps customer, supplier, freight legs, goods receipts and comments in one place, with the list of all bookings next to it.' },
				{ step: 'Accounting', row: 'integrationer' }
			],
			shotLink: (step: string) => `${step} screenshot, opens full size in a new tab`,
			dot: (n: number, total: number, step: string) => `Image ${n} of ${total}: ${step}`,
			play: 'Start the slideshow',
			pause: 'Pause the slideshow',
			note: 'The screenshots come from the test environment, and all data in them is made up. The system can only be reached through the company VPN, so you see screenshots here instead of a demo.',
			story: [
				{ label: 'Starting point', text: 'Quotes were made in Excel, and the same details were typed in several times. There was no single place to see where a case stood.' },
				{ label: 'The start', text: 'As a salesperson, I first automated quoting, moving it from Excel and VBA to a web flow connected to Fortnox. Today’s system grew out of it.' },
				{ label: 'My role', text: 'Product owner, sole developer and project lead for the rollout: requirements, data model, development, testing, training and the switch from the old system.' },
				{ label: 'Integrations', id: 'integrationer', text: 'Fortnox, Shiplink, Unifaun/nShift and Microsoft 365. Orders, stock and purchasing flow into Fortnox without double entry, and freight is booked straight from the order.' },
				{ label: 'AI assistant', text: 'Answers colleagues’ questions about orders, stock, materials and routines. Once the user confirms, it can also create customers and turn enquiries into quotes.' },
				{ label: 'Technology', text: 'SvelteKit, TypeScript, FastAPI, Python, MySQL and Docker.' }
			]
		},
		agents: {
			title: 'The agent workflow',
			text: [
				'I use AI coding agents to take an issue all the way to a reviewed and merged pull request. I have the final say. More than 3,200 of the system’s 10,000-plus commits were made with agents.',
				'If the tests fail, the agent fixes the problem itself, and I only take over if the same failure remains after three attempts. Another agent reviews the plan and the code, and the agents are spread across three computers based on how much quota and capacity is left.'
			]
		},
		side: {
			title: 'Personal projects',
			projects: [
				{ name: 'Smart home', text: 'Home Assistant with 232 devices, 161 automations and 16 rooms, over Zigbee, Matter/Thread and MQTT. The automations connect lighting, heat pumps and Nord Pool electricity prices.' },
				{ name: 'Hemma', text: 'A custom dashboard in SvelteKit and FastAPI that the family uses to run the home from phone and tablet, with push notifications and roles for family and guests. Its AI assistant proposes actions as buttons, and the app only carries out the one someone taps. Every proposal is checked against the house’s own lights, switches, scenes and scripts.' },
				{ name: 'Household finances', text: 'A web app in SvelteKit, FastAPI and SQLite that pulls transactions from Toshl and tracks budget, savings goals and loans. It runs on a home server with a nightly reconciliation. Its own MCP server with 24 tools lets an AI assistant read the finances, check whether a purchase fits and recategorize purchases.' },
				{ name: 'Majo', text: 'I’m continuing to develop Majo, an Android\u00A0TV app that plays movies and shows from the user’s own Plex, Jellyfin and Emby servers. An LLM translates the subtitles while the movie plays. I’ve made a new TV interface with tactile focus. Agents build and publish new versions when I ask, and the app then offers them on the TV.' }
			],
			hemma: {
				pause: 'Pause video',
				play: 'Play video',
				views: [
					{ name: 'Home', shot: 'hemma-hem', alt: 'The Hemma home screen on a tablet: the dryer and the dishwasher are done, indoor and outdoor temperature, and scenes such as Morning, Movie and Good night' },
					{ name: 'Rooms', shot: 'hemma-rum', alt: 'Rooms in Hemma: the living room opens, one lamp is switched off and another is dimmed from 36 to 10 percent' },
					{ name: 'Climate', shot: 'hemma-klimat', alt: 'Climate in Hemma: indoor and outdoor temperature, humidity, the heat pump and hot water, with graphs' }
				],
				link: (view: string) => `Hemma screenshot, ${view.toLowerCase()}, opens full size in a new tab`,
				caption: 'Hemma on a tablet. It runs locally and is connected to Home Assistant.'
			}
		}
	},

	about: {
		title: `About Magnus Lixenstrand, ${jobTitle} – from sales to AI`,
		description: `Magnus Lixenstrand is an ${jobTitle}. He built Nordic Metal Trade’s ERP system. His role at JSC IT Partners as a Business Process Developer starts in March 2027.`,
		hero: {
			title: `Twelve years in sales, now an ${jobTitle}`,
			lede: 'I went from selling steel to building Nordic Metal Trade’s ERP system and its AI assistant. From March 2027, my role is Business Process Developer at JSC IT Partners.'
		},
		why: {
			title: 'Why I started building systems',
			text: ['As a salesperson, I lost a lot of time to duplicate work in systems that didn’t talk to each other. Eventually I started building the tools I was missing myself.']
		},
		erp: {
			title: 'The ERP system',
			text: [
				'At Nordic Metal Trade, I started by automating the quote flow. That was the beginning of the company’s ERP system, which I then planned and built. The system covers CRM, material enquiries, quotes, orders, purchasing, stock, certificates and transport, and is connected to Fortnox, Shiplink, Unifaun/nShift and Microsoft 365.',
				'As product owner and sole developer, I led the rollout, from testing and training to the switch from the old system.'
			],
			result: { before: 'The system has ', strong: 'about ten users and saves the team more than 20 hours a week', after: '.' }
		},
		ai: {
			title: 'From systems to AI',
			text: [
				'I integrated LLMs into the ERP system. Jarvis, the AI assistant in the ERP system, answers questions about orders, stock, materials and routines. It can also create customers and turn enquiries into quotes, but only once the user confirms.',
				'I develop with AI coding agents that take an issue all the way to a reviewed and merged PR, and I’m the final check.'
			]
		},
		path: {
			title: 'How I got here',
			dev: 'Development and automation',
			sales: 'Sales and business',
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
					text: 'Planned and built the company’s ERP system as product owner and sole developer. As a salesperson, I accounted for roughly half of the company’s sales in 2021.'
				},
				{
					period: 'Oct 2017–Aug 2019',
					org: 'AD infinitum recycling',
					track: 'sales',
					titles: ['Business Developer, waste management'],
					text: 'Mapped companies’ waste flows and sold solutions that lowered their costs, from first call to contract.'
				},
				{ period: 'Jan–Sep 2017', org: '3 Sverige', track: 'sales', titles: ['B2B Sales Specialist, based in Cyprus'] },
				{ period: 'Oct 2015–Dec 2016', org: 'Travel in Asia and Australia', track: 'pause', titles: ['Career break with temporary work in hospitality'] },
				{
					period: 'Jan 2013–Oct 2015',
					org: 'Eniro',
					track: 'both',
					titles: ['Senior Sales Lead and System Ambassador'],
					text: 'Three promotions in under three years. Led the team whenever the manager was away. Led the local rollout of a new Google-based business system and trained colleagues to work with it.'
				},
				{ period: 'Feb 2009–Jun 2011', org: 'Sveacom AB', track: 'sales', titles: ['Telesales Representative'] }
			]
		},
		skills: {
			title: 'Skills',
			items: [
				{ area: 'Development', items: 'Python, FastAPI, Flask, SvelteKit, TypeScript, MySQL, REST APIs, VBA' },
				{ area: 'Operations and integration', items: 'Docker, Linux, Google Cloud, GitHub Actions, Fortnox, Microsoft 365, n8n' },
				{ area: 'AI', items: 'LLM applications, AI agents, MCP, RAG, evals, Claude Code, Codex' },
				{ area: 'Business process', items: 'Requirements analysis, process mapping, project management, system rollout, user support' },
				{ area: 'Commercial', items: 'B2B sales, negotiation, procurement, budgeting' },
				{ area: 'Languages', items: 'Swedish (native), English (fluent)' }
			]
		},
		spare: {
			title: 'Outside work',
			text: [
				'At home I run Home Assistant with 232 devices and 161 automations that connect lighting, heat pumps and electricity prices, among other things. The family controls it from a custom dashboard.',
				'I live in Jönköping, like to travel with my partner and run to keep my head clear.'
			]
		}
	}
};
