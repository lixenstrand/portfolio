import { cvFiles } from './cv';

// The same professional title throughout the site.
const jobTitle = 'AI-utvecklare';

// Every text on the site in Swedish, so the markup holds nothing that needs translating.
export const sv = {
	locale: 'sv_SE',
	// The language's name in itself, for the language switcher
	language: 'Svenska',
	jobTitle,
	skipLink: 'Hoppa till huvudinnehåll',
	portraitAlt: 'Magnus Lixenstrand',
	seeErp: 'Se affärssystemet',
	preview: {
		image: 'https://magnuslixenstrand.com/images/og-magnus-lixenstrand-sv.jpg?v=2',
		alt: `Magnus Lixenstrand, ${jobTitle} i Jönköping`
	},
	cv: {
		href: cvFiles.sv,
		nav: 'CV (PDF)',
		navLabel: 'CV (PDF), öppnas i ny flik',
		link: 'CV (PDF)',
		linkLabel: 'CV (PDF), öppnas i ny flik',
		open: 'Öppna CV (PDF)',
		openLabel: 'Öppna CV (PDF) i ny flik'
	},
	// The CV in the other language; its links carry that language's lang
	cvOther: {
		href: cvFiles.en,
		lang: 'en',
		link: 'English CV (PDF)',
		label: 'English CV (PDF), opens in a new tab'
	},

	nav: {
		label: 'Huvudnavigation',
		location: 'Jönköping, Sverige',
		projects: 'Projekt',
		about: 'Om mig',
		contact: 'Kontakt',
		open: 'Öppna meny',
		close: 'Stäng meny'
	},

	contact: {
		title: 'Kontakt',
		linkedinLabel: 'LinkedIn, öppnas i ny flik'
	},

	footer: {
		truck: '3D-lastbil av',
		edited: 'bearbetad'
	},

	error: {
		notFound: { title: 'Sidan finns inte', text: 'Länken kan vara gammal eller felstavad.' },
		failed: { title: 'Något gick fel', text: 'Försök igen om en stund.' },
		home: 'Till startsidan'
	},

	home: {
		title: `Magnus Lixenstrand, ${jobTitle} i Jönköping`,
		description: `Magnus Lixenstrand är ${jobTitle} i Jönköping. Han byggde Nordic Metal Trades affärssystem och kortade tiden för en offert från 30 till 5 minuter.`,
		knowsAbout: ['LLM-applikationer', 'AI-agenter', 'Model Context Protocol (MCP)', 'Retrieval-augmented generation (RAG)', 'Utvärdering av språkmodeller'],
		hero: {
			lede: 'När jag sålde stål på Nordic Metal Trade skrev jag ofta in samma uppgifter flera gånger. Jag byggde företagets affärssystem för att slippa dubbelarbetet.',
			to: 'till',
			quote: 'per offert',
			time: 'Över 20 timmar',
			saved: 'sparar teamet i veckan',
			seeQuote: 'Se en offert'
		},
		quote: {
			title: 'En offert på fem minuter',
			intro: 'Säljarna gör 20–30 offerter i veckan. Jag byggde Jarvis, AI-assistenten i affärssystemet, för att skriva ett utkast utifrån kundens förfrågan. När säljaren har granskat och godkänt förslaget skapar Jarvis offerten.',
			detail: 'Varje rad visar inköpspris, försäljningspris och marginal i procent.',
			alt: 'Två offertrader med inköpspris, försäljningspris och täckningsgrad',
			caption: 'Exempel med påhittade uppgifter',
			full: 'Visa hela offerten',
			open: 'Visa hela offerten i ny flik'
		},
		erp: {
			title: 'Affärssystemet på Nordic Metal Trade',
			intro: 'Ett tiotal personer använder systemet varje dag. När en kund ringer kan säljaren se vilket pris kunden fått, om materialet är beställt och när det ska levereras.',
			showLabel: 'Bilder från affärssystemet',
			flowLabel: 'Välj ett steg för att se hur det fungerar',
			flow: [
				{ step: 'Kunder', shot: 'erp-kunder', alt: 'Kundlistan med ansvarig säljare, senaste kontakt och öppna offerter', caption: 'Här ser jag vilka offerter en kund har fått och när vi senast hade kontakt.' },
				{ step: 'Material', shot: 'erp-materialforfragan', alt: 'Tre materialrader med mått, stålkvalitet och vikt bredvid en lista med leverantörer', caption: 'I tidigare order och offerter hittar jag leverantörer som har sålt samma material till oss. Här kan jag be dem om ett nytt pris.' },
				{ step: 'Offert', shot: 'erp-offert', alt: 'Offert med två rader och fraktpris från Unifaun', caption: 'Systemet hämtar priset från transportören och lägger till frakten på offerten.' },
				{ step: 'Order och inköp', shot: 'erp-order', alt: 'Ordertavla med kolumner för inköp och produktion', caption: 'På tavlan ser vi vilka order som riskerar att bli sena.' },
				{ step: 'Lager och certifikat', shot: 'erp-lager', alt: 'Ett smältnummer som hör till en inleverans och fem kundorder', caption: 'Med hjälp av stålets smältnummer kan vi se vilka kunder som fått material ur samma smälta och skicka rätt certifikat.' },
				{ step: 'Transport', shot: 'erp-transport', alt: 'En fraktbokning med datum, vikt, transportör och kostnad', caption: 'För varje del av resan ser vi vem som kör, var godset ska hämtas och vad transporten kostar.' },
				{ step: 'Bokföring', row: 'integrationer' }
			],
			shotLink: (step: string) => `Skärmbild av ${step.toLowerCase()}, öppnas i full storlek i ny flik`,
			dot: (n: number, total: number, step: string) => `Bild ${n} av ${total}: ${step}`,
			play: 'Starta bildspelet',
			pause: 'Pausa bildspelet',
			note: 'Bilder från testmiljön. Välj en bild för att förstora den.',
			story: [
				{ label: 'Mitt ansvar', text: 'Som produktägare och ensam utvecklare samlade jag in kraven, ledde systembytet och lärde kollegorna att använda det nya systemet.' },
				{ label: 'Bokföring', id: 'integrationer', text: 'Jag kopplade systemet till Fortnox. Nu slipper vi registrera order, inköp och lagerändringar en gång till.' },
				{ label: 'Frakt', text: 'Vi bokar frakten direkt i ordern. Jag byggde kopplingarna till Shiplink och Unifaun (nShift).' },
				{ label: 'Teknik', text: 'Jag skrev gränssnittet i SvelteKit och TypeScript och byggde API:et i Python med FastAPI. Vi använder MySQL och Docker.' }
			]
		},
		agents: {
			title: 'Så arbetar jag med kodagenter',
			text: [
				'Jag beskriver ändringen i ett ärende på GitHub. En AI-agent planerar arbetet, skriver koden och kör testerna. En annan agent granskar både planen och koden.',
				'Om samma test fortfarande misslyckas efter tre försök tar jag över. Jag bestämmer vilka ändringar som kommer med i nästa version.'
			],
			count: 'Över 3 200',
			context: 'av affärssystemets drygt 10 000 kodändringar har jag gjort med hjälp av kodagenter.'
		},
		side: {
			title: 'Egna projekt',
			projects: [
				{ name: 'Hushållsekonomi', text: 'Min app hämtar transaktioner från Toshl och stämmer av dem varje natt. Jag byggde en MCP-server så att jag kan fråga en AI-assistent om ett köp ryms i månadens budget eller be den rätta en felaktig kategori.' },
				{ name: 'Majo', text: 'Jag vidareutvecklar Majo, en Android TV-app för film och serier från Plex, Jellyfin och Emby. Jag har gjort om tv-gränssnittet. En språkmodell översätter undertexterna medan filmen spelas.' }
			],
			hemma: {
				title: 'Hemma',
				text: [
					'Jag byggde en app som familjen använder på mobilen och surfplattan. Vi kan se om disken är klar, dimra lamporna i vardagsrummet och följa temperaturen i huset.',
					'Om vi ber AI-assistenten släcka en lampa letar appen upp den i Home Assistant. Vi ser vilken lampa det gäller och släcker den med ett tryck.'
				],
				pause: 'Pausa film',
				play: 'Spela film',
				views: [
					{ name: 'Hem', shot: 'hemma-hem', alt: 'Startsidan i Hemma på en surfplatta: torken och disken är klara, inne- och utetemperatur och scener som Morgon, Film och Godnatt' },
					{ name: 'Rum', shot: 'hemma-rum', alt: 'Rummen i Hemma: vardagsrummet öppnas, en lampa släcks och en annan dimmas från 36 till 10 procent' },
					{ name: 'Klimat', shot: 'hemma-klimat', alt: 'Klimatet i Hemma: inne- och utetemperatur, luftfuktighet, värmepumpen och varmvatten med kurvor' }
				],
				link: (view: string) => `Skärmbild av Hemma, ${view.toLowerCase()}, öppnas i full storlek i ny flik`,
				caption: 'Hemma körs lokalt. Vi har 232 enheter och 161 automationer i Home Assistant.'
			}
		}
	},

	about: {
		title: `Om Magnus Lixenstrand, ${jobTitle}`,
		description: `Magnus Lixenstrand är ${jobTitle} i Jönköping. Efter tolv år i försäljning blev han utvecklare på heltid. Från mars 2027 är han verksamhetsutvecklare på JSC IT Partners.`,
		hero: {
			title: 'Jag började som säljare',
			lede: 'Jag heter Magnus Lixenstrand och är AI-utvecklare i Jönköping. Jag jobbade med försäljning i tolv år innan jag började utveckla system på heltid.',
			role: 'Från mars 2027 arbetar jag som verksamhetsutvecklare på JSC IT Partners.',
			experience: 'Erfarenhet'
		},
		why: {
			title: 'När jag sålde stål',
			text: [
				'På Nordic Metal Trade ägnade jag ungefär en femtedel av arbetstiden åt att utveckla verktyg. Resten av tiden sålde jag stål och använde själv det jag byggde.',
				'Först automatiserade jag offerterna i Excel med VBA. Sedan byggde jag en webbapp och kopplade den till Fortnox. I augusti 2025 blev det mitt heltidsjobb att utveckla och sköta affärssystemet.'
			]
		},
		path: {
			title: 'Erfarenhet',
			dev: 'Utveckling',
			sales: 'Försäljning',
			career: [
				{
					period: 'Från mars 2027',
					org: 'JSC IT Partners',
					track: 'dev',
					titles: ['Verksamhetsutvecklare']
				},
				{
					period: 'jul 2019–feb 2027',
					org: 'Nordic Metal Trade AB',
					track: 'both',
					titles: ['Systemutvecklare och systemansvarig, aug\u00A02025–feb\u00A02027', 'B2B-säljare med utvecklingsansvar, jul\u00A02019–jul\u00A02025 (80\u00A0% försäljning, 20\u00A0% utveckling)'],
					text: 'Jag sålde stål och metall till industrikunder i Europa. År 2021 stod jag för ungefär hälften av företagets försäljning. Senare ledde jag bytet till det affärssystem jag hade byggt.'
				},
				{
					period: 'okt 2017–aug 2019',
					org: 'AD infinitum recycling',
					track: 'sales',
					titles: ['Affärsutvecklare, avfallshantering'],
					text: 'Jag kartlade hur företagen tog hand om sitt avfall och föreslog billigare sätt att hantera det.'
				},
				{ period: 'jan–sep 2017', org: '3 Sverige', track: 'sales', titles: ['Försäljningsspecialist B2B, baserad på Cypern'] },
				{ period: 'okt 2015–dec 2016', org: 'Resor i Asien och Australien', track: 'pause', titles: ['Tillfälliga jobb i besöksnäringen'] },
				{
					period: 'jan 2013–okt 2015',
					org: 'Eniro',
					track: 'both',
					titles: ['Senior försäljningsledare och systemambassadör'],
					text: 'Jag fick tre befordringar på knappt tre år och vikarierade för teamchefen. När vi bytte affärssystem ansvarade jag för att utbilda kollegorna på kontoret.'
				},
				{ period: 'feb 2009–jun 2011', org: 'Sveacom AB', track: 'sales', titles: ['Telefonförsäljare'] }
			]
		},
		skills: {
			title: 'Kompetenser',
			items: [
				{ area: 'Utveckling', items: 'Python, FastAPI, Flask, SvelteKit, TypeScript, MySQL, REST-API:er, VBA' },
				{ area: 'Drift och integration', items: 'Docker, Linux, Google Cloud, GitHub Actions, Fortnox, Microsoft 365, n8n' },
				{ area: 'AI', items: 'Språkmodeller, kodagenter, MCP, RAG, utvärdering av AI-svar, Claude Code, Codex' },
				{ area: 'Verksamhet', items: 'Kravanalys, processkartläggning, projektledning, systeminförande, användarstöd' },
				{ area: 'Affär', items: 'B2B-försäljning, förhandling, upphandling, budget' },
				{ area: 'Språk', items: 'Svenska (modersmål), engelska (flytande)' }
			]
		},
		spare: {
			title: 'Utanför jobbet',
			text: 'Jag springer för att hålla huvudet klart och reser gärna med min sambo.'
		}
	}
};
